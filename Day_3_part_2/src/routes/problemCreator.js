const express = require('express');
const problemRouter = express.Router();

// create

problemRouter.post("/create",problemCreater);
problemRouter.patch("/:id",problemUpdate);
problemRouter.delete("/:id",problemDelete);

problemRouter.get("/:id",problemFetch);
problemRouter.get("/",getAllProblem);
problemRouter.get("/user",solvedProblem);

// fetch
// update
// delete