const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtility");
const Problem = require("../models/problem")

const createProblem = async (req,res)=>{

    const {title,description,difficulty,tags,
        visibleTestCases,hiddenTestCases,startCode,
        referenceSolution, problemCreator
    } = req.body;


    try{
       
      for(const {language,completeCode} of referenceSolution){
         

        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:

        const languageId = getLanguageById(language);
          
        // I am creating Batch submission
        const submissions = visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));


        const submitResult = await submitBatch(submissions);
        // console.log(submitResult);

        const resultToken = submitResult.map((value)=> value.token);

        // ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
        
       const testResult = await submitToken(resultToken);

      //  console.log(testResult);

       for(const test of testResult){
        if(test.status_id!=3){
         return res.status(400).send("Error Occured");
        }
       }

      }


      // We can store it in our DB

    const userProblem =  await Problem.create({
        ...req.body,
        problemCreator: req.result._id
      });

      res.status(201).send("Problem Saved Successfully");
    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

const updateProblem = async (req,res)=>{

  const {id} = req.params;

    const {title,description,difficulty,tags,
      visibleTestCases,hiddenTestCases,startCode,
      referenceSolution, problemCreator
    } = req.body;

    try{

      if(!id) {
        return res.status(400).send("Missing ID Field");
      }

      const dsaProblem = await Problem.findById(id);

      if(!dsaProblem){
        return res.status(404).send("ID is not present in server");
      }
       
      for(const {language,completeCode} of referenceSolution){
         
        // source_code:
        // language_id:
        // stdin: 
        // expectedOutput:

        const languageId = getLanguageById(language);
          
        // I am creating Batch submission
        const submissions = visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));


        const submitResult = await submitBatch(submissions);
        // console.log(submitResult);

        const resultToken = submitResult.map((value)=> value.token);

        // ["db54881d-bcf5-4c7b-a2e3-d33fe7e25de7","ecc52a9b-ea80-4a00-ad50-4ab6cc3bb2a1","1b35ec3b-5776-48ef-b646-d5522bdeb2cc"]
        
       const testResult = await submitToken(resultToken);

      //  console.log(testResult);

       for(const test of testResult){
        if(test.status_id!=3){
         return res.status(400).send("Error Occured");
        }
       }

      }

      const newProblem = await Problem.findByIdAndUpdate(id,{...req,body},{runValidators:true,new:true});

      res.status(200).send(newProblem);
    }
    catch(err){
      res.status(404).send("Error: "+err);
    }
   
}

const deleteProblem = async (req,res)=>{

  const {id} = req.params;

  try{
    if(!id)
      return res.status(400).send("Id is Missing");

    const deleteProblem = await Problem.findByIdAndDelete(id);

    if(!deleteProblem)
      return res.status(404).send("Problem is Missing");

    res.status(200).send("Deleted Successfully");
  }
  catch(err){
    res.status(500).send("Error: "+err); 
  }
}

const getProblemById = async (req,res)=>{

  const {id} = req.params;

  try{
    if(!id)
      return res.status(400).send("Id is Missing");

    const getProblem = await Problem.findById(id);

    if(!getProblem) 
      return res.status(404).send("Problem is Missing");

    res.status(200).send(getProblem);
  }
  catch(err){
    res.status(500).send("Error: "+err); 
  }
}

const getAllProblems = async (req,res)=>{
//  no parameter because we need to return all problem
  try{
   
    const getAllProblem = await Problem.find({});

    if(!getAllProblem.length == 0) 
      return res.status(404).send("Problem is Missing");

    res.status(200).send(getAllProblem);
  }
  catch(err){
    res.status(500).send("Error: "+err);
  }
}

const solvedAllProblembyUser = async (req,res)=>{
}

module.exports = {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblems,solvedAllProblembyUser};


