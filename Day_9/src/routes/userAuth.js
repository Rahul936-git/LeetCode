const express = require('express');

const authRouter =  express.Router();
const {register, login,logout, adminRegister,deleteProfile} = require('../controllers/userAuthent')
const userMiddleware = require("../middleware/userMiddleware");
const adminMiddleware = require('../middleware/adminMiddleware');
const User = require('../models/user');

// Register
authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', userMiddleware, logout);
authRouter.post('/admin/register', adminMiddleware ,adminRegister);
authRouter.post('/deleteProfile',userMiddleware,deleteProfile);
// authRouter.get('/getProfile',getProfile);
authRouter.post('/check', userMiddleware, (req, res) => {
          const reply = {
                    firstName: req.result.firstName,
                    emailId: req.result.emailId,
                    _id: req.result._id
          }

          res.status(200).json({
                    User: reply,
                    message: "valid user"
          });
})



module.exports = authRouter;

// login
// logout
// GetProfile

