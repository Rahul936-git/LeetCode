const express = require('express');
const problemRouter = express.Router();

const {adminMiddleWare} = require('../MiddleWare/middleWare');
const {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblem,solvedAllProblemByUser} = require('../controllers/userProblem');

// create
// problem is only created by only admin so we need admin middleWare

problemRouter.post("/create",adminMiddleWare,createProblem);    
problemRouter.patch("/:id",updateProblem);
problemRouter.delete("/:id",deleteProblem);

problemRouter.get("/:id",getProblemById);
problemRouter.get("/",getAllProblem);
problemRouter.get("/user",solvedAllProblemByUser);

// fetch
// update
// delete