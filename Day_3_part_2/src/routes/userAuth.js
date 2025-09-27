const express = require('express');
const authRouter = express.Router();

const {register,login,logout,getprofile,adminRegister} = require('../controllers/userAuthentication');
const {middleWare,adminMiddleWare} = require('../MiddleWare/middleWare');

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',middleWare,logout);

authRouter.post('/admin/register',adminMiddleWare,adminRegister);
// authRouter.post('/admin/register',middleWare,adminRegister);

authRouter.get('/getprofile',getprofile);

module.exports = authRouter;