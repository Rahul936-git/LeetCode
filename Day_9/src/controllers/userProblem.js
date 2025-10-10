const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtility");
const Problem = require("../models/problem");
const User = require("../models/user");
const submission = require("../models/submission");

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

      const newProblem = await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true,new:true});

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

    // const getProblem = await Problem.findById(id);
    const getProblem = await Problem.findById(id).select('_id title description difficulty tags visibleTestCases startCode referenceSolution');  // -referenceSolution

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
   
    const getAllProblem = await Problem.find({}).select('_id title difficulty tags');

    if(getAllProblem.length == 0) 
      return res.status(404).send("Problem is Missing");

    res.status(200).send(getAllProblem);
  }
  catch(err){
    res.status(500).send("Error: "+err);
  }
}

const solvedAllProblembyUser = async (req,res)=>{
  try{
    // const count = req.result.problemSolved.length;
    // // res.status(200).send(count);                             // this only return count

    // res.status(200).send(req.result.problemSolved)              // ["68e44794d3b69a323dcdadf8"]

    const userID = req.result._id;

    const user = await User.findById(userID).populate({  // userSchema  // populate fetch the information which he refer
      path:'problemSolved',
      select:'_id title difficulty tags'
    });

    res.status(200).send(user.problemSolved);
  }
  catch(err){
    res.status(500).send("Error: "+err);
  }
}

const allSubmitProblem = async (req,res)=>{

  try{
    const userId = req.result._id;
    const problemId = req.params.pid;

    const ans = await submission.find({userId,problemID});

    if(ans.length == 0)
      res.status(200).send("No Submission is present");

    res.status(200).send(ans);
  }
  catch(err){
    res.status(500).send("Error: "+err);
  }
}

module.exports = {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblems,solvedAllProblembyUser,allSubmitProblem};




//       console.log(testResult);


// [
//   {
//     source_code: '#include <iostream>\n' +
//       'using namespace std;\n' +
//       'int main() {\n' +
//       '  int a, b; cin >> a >> b;\n' +
//       '  cout << (a > b ? a : b);\n' +
//       '  return 0;\n' +
//       '}',
//     language_id: 54,
//     stdin: '7 10',
//     expected_output: '10',
//     stdout: '10',
//     status_id: 3,
//     created_at: '2025-10-06T22:49:50.908Z',
//     finished_at: '2025-10-06T22:49:51.512Z',
//     time: '0.003',
//     memory: 1348,
//     stderr: null,
//     token: '6777b8dc-3f5b-401e-9937-c0540235106a',
//     number_of_runs: 1,
//     cpu_time_limit: '5.0',
//     cpu_extra_time: '1.0',
//     wall_time_limit: '10.0',
//     memory_limit: 256000,
//     stack_limit: 64000,
//     max_processes_and_or_threads: 128,
//     enable_per_process_and_thread_time_limit: false,
//     enable_per_process_and_thread_memory_limit: false,
//     max_file_size: 5120,
//     compile_output: null,
//     exit_code: 0,
//     exit_signal: null,
//     message: null,
//     wall_time: '0.015',
//     compiler_options: null,
//     command_line_arguments: null,
//     redirect_stderr_to_stdout: false,
//     callback_url: null,
//     additional_files: null,
//     enable_network: true,
// status: { id: 3, description: 'Accepted' },
//     language: { id: 54, name: 'C++ (GCC 9.2.0)' }
//   }
// ]