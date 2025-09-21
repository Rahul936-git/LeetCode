const mongoose = require('mongoose');
const {Schema} = mongoose;

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:25
    },
    lastName:{
        type:String,
        minLength:3,
        maxLength:25
    },
    emailId:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        immutable:true,
    },
    age:{
        type:Number,
        min:3,
        max:100
    },
    role:{
        type:String,
        enum:['user','admin'],
        default:'user'
    },
    problemSolved:{
        type:[string]
    },
    password:{
        type:String,
        required:true,
    }
},{
    timestamps:true
});

const user = mongoose.model("user",userSchema);   // now create mongoose model 

module.exports = user;