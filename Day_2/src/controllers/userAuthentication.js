const user = require("../models_Schema/users");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

require('dotenv').config({path: '../env'});  


const register = async (req,res)=>{
    try{
        validate(req.body);                 // first validate the user

        const {firstName,lastName,emailId} = req.body;

        req.body.password = await bcrypt.hash(password,10);

        const USER = await user.create(req.body);   // this already check if it is already exists or not so no need to do this " const ans = user.exists({emailId})"
                                       // user.create will register user

        const token = jwt.sign({_id:USER._id,emailId:emailId},process.env.JWT_KEY,{expiresIn : 60*60});  // payload , token ,expire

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

        const match = bcrypt.compare(password,User.password);

        if(!match)
            throw new Error("Invalid password");

        const token = jwt.sign({_id:USER._id,emailId:emailId},process.env.JWT_KEY,{expiresIn : 60*60});  // payload , token ,expire
        res.cookie('token',token,{maxAge: 60*60*1000})  // milisecond  // here maxAge is same as expiry
        res.status(200).send("user Registered Successfully");
    }
    catch(err){
        res.status(401).send("Error : "+err.message);
    }


}

const logout = async (req,res) =>{
    
}

const getprofile = async (req,res)=>{

}

module.exports = {register,login,logout,getprofile};