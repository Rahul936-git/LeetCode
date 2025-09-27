const jwt = require('jsonwebtoken');
const user = require('../models_Schema/users');
const redisClient = require('../config/redis');

const middleWare = async (req,res,next)=>{

    try{
        const {token} = req.cookies;

        if(!token)
            throw new Error("Token is not Present");

        const payload = jwt.verify(token,process.env.JWT_KEY);

        const {_id} = payload;

        if(!_id)
            throw new Error("Invalid token");

        const result = await user.findById(_id);

        if(!result)
            throw new Error("user doen't exists")

        // check if it is present in redis blocklist

        const isBlocked = await redisClient.exists(`token:${token}`);

        if(isBlocked)
            throw new Error("Invalid user");

        req.result = result;

        next();
    }
    catch(err){
        res.status(401).send("Error : "+err);
    }
}

const adminMiddleWare = async (req,res,next)=>{
    
    try{
        const {token} = req.cookies;

        if(!token)
            throw new Error("Token is not Present");

        const payload = jwt.verify(token,process.env.JWT_KEY);

        const {_id} = payload;

        if(!_id)
            throw new Error("Invalid token");

        const result = await user.findById(_id);

        if(payload.role != 'admin')
            throw new Error("Invalid admin");

        if(!result)
            throw new Error("user doen't exists")

        // check if it is present in redis blocklist

        const isBlocked = await redisClient.exists(`token:${token}`);

        if(isBlocked)
            throw new Error("Invalid user");

        req.result = result;

        next();
    }
    catch(err){
        res.status(401).send("Error : "+err);
    }
}

module.exports = {middleWare,adminMiddleWare};