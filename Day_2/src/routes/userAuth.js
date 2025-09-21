const express = required('express');
const authRouter = express.Router();

const {register,login,logout,getprofile} = require('../controllers/userAuthentication');

authRouter.post('/register',register);
authRouter.post('login',login);
authRouter.post('logout',logout);
authRouter.get('getprofile',getprofile);