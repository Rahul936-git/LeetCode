const user = require("../models_Schema/users");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

const middleWare = require('../MiddleWare/middleWare');
const redisClient = require("../config/redis");


const register = async (req,res)=>{
    try{
        validate(req.body);                 // first validate the user

        const { firstName, lastName, emailId, password } = req.body;

        req.body.password = await bcrypt.hash(password,10);

        req.body.role = 'user';   // add this one line so nobody can regiser himself as admin

        const USER = await user.create(req.body);   // this already check if it is already exists or not so no need to do this " const ans = user.exists({emailId})"
                                       // user.create will register user

        const token = jwt.sign({_id:USER._id,role:'user',emailId:emailId},process.env.JWT_KEY,{expiresIn : 60*60});  // payload , token ,expire    // role:user.role and remove req.body.role = 'user'; in above // to avoid hardcore value 

        res.cookie('token',token,{maxAge: 60*60*1000})  // milisecond  // here maxAge is same as expiry

        res.send("User Registered Successfully");

    }
    catch(err){
        res.status(400).send("Error: "+err);       // Bad request
    }
}

const login = async (req,res) =>{

    try{
        const {emailId,password} = req.body;

        if(!emailId)
            throw new Error('plese fill correct email');

        if(!password)
            throw new Error('Invalid password');

        const User = await user.findOne({emailId});

        const match = await bcrypt.compare(password,User.password);

        if(!match)
            throw new Error("Invalid password");

        const token = jwt.sign({_id:User._id,emailId:emailId, role:User.role},process.env.JWT_KEY,{expiresIn : 60*60});  // payload , token ,expire
        res.cookie('token',token,{maxAge: 60*60*1000})  // milisecond  // here maxAge is same as expiry
        res.status(200).send("user login Successfully");
    }
    catch(err){
        res.status(401).send("Error : "+err.message);
    }


}

const logout = async (req,res) =>{
    try{
        // validate the token
        
        const token = req.cookies.token;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`,payload.exp);

        // Add token in redis blocklist
        // clear the cookies

        res.cookie("token",null,{expires: new Date(Date.now())});
        res.send("Logged out Successfully");
    }
    catch(err){
        res.status(503).send('Error : '+err);
    }
}

const adminRegister = async (req,res) =>{
    try{
        validate(req.body);                 // first validate the user

        if(req.result.role != 'admin')
            throw new Error('Invalid admin');

        const { firstName, lastName, emailId, password } = req.body;

        req.body.password = await bcrypt.hash(password,10);

        req.body.role = 'admin';   // here admin role define

        const USER = await user.create(req.body);   // this already check if it is already exists or not so no need to do this " const ans = user.exists({emailId})"
                                       // user.create will register user

        const token = jwt.sign({_id:USER._id,role:'admin',emailId:emailId},process.env.JWT_KEY,{expiresIn : 60*60});  // payload , token ,expire

        res.cookie('token',token,{maxAge: 60*60*1000})  // milisecond  // here maxAge is same as expiry

        res.send("admin Registered Successfully");

    }
    catch(err){
        res.status(400).send("Error: "+err);       // Bad request
    }
}

const getprofile = async (req,res)=>{
}


module.exports = {register,login,logout,getprofile,adminRegister};