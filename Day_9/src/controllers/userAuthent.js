const redisClient = require("../config/redis");
const submission = require("../models/submission");
const User =  require("../models/user")
const validate = require('../utils/validator');
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const register = async (req,res)=>{

    try{
        // validate the data;
      validate(req.body);
      const {firstName, emailId, password }  = req.body;

      req.body.password = await bcrypt.hash(password, 10);

      req.body.role = 'user'
    //

     const user =  await User.create(req.body);
     const token =  jwt.sign({_id:user._id , emailId:emailId, role:'user'},process.env.JWT_KEY,{expiresIn: 60*60});

     const reply = {
            firstName :user.firstName,
            emailId: user.emailId,
            _id: user._id,
            role: user.role
        }

     res.cookie('token',token,{maxAge: 60*60*1000});
     res.status(201).json({
            user:reply,
            message:"Registered  Successfully"
    });
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}


const login = async (req,res)=>{

    try{
        const {emailId, password } = req.body;

        if(!emailId)
            throw new Error("Invalid Credentials");
        if(!password )
            throw new Error("Invalid Credentials");

        const user = await User.findOne({emailId});

        const match = await bcrypt.compare(password ,user.password );  // Without the await, the password  comparison will always return a Promise (which is truthy) instead of the actual boolean result, making your login authentication insecure.Without the await, the password  comparison will always return a Promise (which is truthy) instead of the actual boolean result, making your login authentication insecure.

        if(!match)
            throw new Error("Invalid Credentials");

        const reply = {
            firstName :user.firstName,
            emailId: user.emailId,
            _id: user._id,
            role: user.role
        }

        const token =  jwt.sign({_id:user._id , emailId:emailId, role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});

        res.cookie('token',token,{maxAge: 60*60*1000});

        res.status(201).json({
            user:reply,
            message:"Logged In Successfully"
        })
    }
    catch(err){
        res.status(401).send("Error: "+err);
    }
}


// logOut feature

const logout = async(req,res)=>{

    try{
        const {token} = req.cookies;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);
    //    Token add kar dung Redis ke blockList
    //    Cookies ko clear kar dena.....

    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send("Logged Out Succesfully");

    }
    catch(err){
       res.status(503).send("Error: "+err);
    }
}


const adminRegister = async(req,res)=>{
    try{
        // validate the data;
    //   if(req.result.role!='admin')
    //     throw new Error("Invalid Credentials");
      validate(req.body);
      const {firstName, emailId, password }  = req.body;

      req.body.password = await bcrypt.hash(password, 10);
    //

     const user =  await User.create(req.body);
     const token =  jwt.sign({_id:user._id , emailId:emailId, role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
     res.cookie('token',token,{maxAge: 60*60*1000});
     res.status(201).send("User Registered Successfully");
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

const deleteProfile = async(req,res)=>{

    try{
        const userID =req.result._id;

        // userSchema delete

        await User.findByIdAndDelete(userID);

        // delete its Submission also

        await submission.deleteMany({userID});

        res.status(200).send('User Deleted Succeessfully');
    }
    catch(err){
        res.status(500).send('cannot Delete : '+err);
    }
}

const submitCodeRateLimiter = async (req, res, next) => {
  const userID  = req.result._id;
  const redisKey = `submit_cooldown:${userID }`;

  try {
    // Check if user has a recent submission
    const exists = await redisClient.exists(redisKey);

    if (exists){
      return res.status(429).json({
        error: 'Please wait 5 seconds before submitting again'
      });
    }

    // Set cooldown period
    await redisClient.set(redisKey, 'cooldown_active', {
      EX: 5, // Expire after 5 seconds
      NX: true // Only set if not exists
    });

    next();
  } catch (error) {
    console.error('Rate limiter error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const checkAuth = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.json({ user: null });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_KEY);

    // fetch user with role
    const user = await User.findById(decoded._id)
      .select("firstName emailId role");

    if (!user) {
      return res.json({ user: null });
    }

    return res.json({ user });
  } catch (err) {
    return res.json({ user: null });
  }
};


module.exports = {register, login,logout,adminRegister,deleteProfile,submitCodeRateLimiter,checkAuth};