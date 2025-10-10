const Problem = require("../models/problem");
const submission = require("../models/submission");
const {getLanguageById,submitBatch,submitToken} = require("../utils/problemUtility");

const submitCode = async (req,res)=>{

    try{
        const userID = req.result._id;    // user all information stored in the req.result
                                          //  req.result == user Information
        const problemID = req.params.id;

        const {code,language} = req.body;

        if(!userID  || !problemID || !code || !language)
            return res.status(400).send("Some field Missing");

        // fetch the data from database because the code send by user require hidden test cases

        const problem = await Problem.findById(problemID);  // this give hiddentestCases for check user code check

        // now store the submission in database before submitting it to judge0 to avoid submission lost

        const submittedResult = await submission.create({
            userID,
            problemID,
            code,
            language,
            status:'pending',
            testCasesTotal:problem.hiddenTestCases.length
        })

        // now submit it to judge0

        const languageId = getLanguageById(language);

        const submissions = problem.hiddenTestCases.map((testcase)=>({
            source_code:code,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));

        const submitResult = await submitBatch(submissions);

        const resultToken = submitResult.map((value)=> value.token);

        const testResult = await submitToken(resultToken);  // it is array so use for of loop

        // now update the submit result

        let testCasesPassed = 0;
        let runtime = 0;
        let memory = 0;
        let status = 'accepted'
        let errorMessage = null;

        for(const test of testResult){

            if(test.status_id === 3){
                testCasesPassed++;
                runtime = runtime+parseFloat(test.time);  // convert from string to number
                memory = Math.max(memory,test.memory);
            }
            else{
                status = 'error';
                errorMessage = test.stderr;      
            }
        }

        // store the result into database in submission
        
        submittedResult.testCasesPassed = testCasesPassed;
        submittedResult.runtime = runtime;
        submittedResult.memory = memory;
        submittedResult.status = status;
        submittedResult.errorMessage = errorMessage;

        await submittedResult.save();

        // insert problemID into userSchema in problemSolved if it is not present in in

        if(!req.result.problemSolved.includes(problemID)){
            req.result.problemSolved.push(problemID);
            await req.result.save();    // for example :   // const user = User.findById(id);
            }                                              // user.firstName = "Rohit";
                                                           // await user.save();
        res.status(201).send(submittedResult);
    }
    catch(err){
        res.status(500).send("Internal server error : "+err);
    }
}


const runCode = async (req,res)=>{

    try{
        const userID = req.result._id;    // user all information stored in the req.result
                                          //  req.result == user Information
        const problemID = req.params.id;

        const {code,language} = req.body;

        if(!userID  || !problemID || !code || !language)
            return res.status(400).send("Some field Missing");

        // fetch the data from database because the code send by user require hidden test cases

        const problem = await Problem.findById(problemID);  // this give hiddentestCases for check user code check

        // no need to store the submission in database for runCode before submitting it to judge0 to avoid submission lost

        const languageId = getLanguageById(language);

        const submissions = problem.visibleTestCases.map((testcase)=>({  // now submit it to judge0 change hiddenTestCases to visibleTestCases

            source_code:code,
            language_id: languageId,
            stdin: testcase.input,
            expected_output: testcase.output
        }));

        const submitResult = await submitBatch(submissions);

        const resultToken = submitResult.map((value)=> value.token);

        const testResult = await submitToken(resultToken);  // now filter out the you want 

        // again, no need update the submit result

        // no need to store the result into database in submission

        // again no need to insert problemID into userSchema in problemSolved if it is not present in in

        res.status(201).send(testResult);
    }
    catch(err){
        res.status(500).send("Internal server error : "+err);
    }
}



module.exports = {submitCode,runCode};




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
//     status: { id: 3, description: 'Accepted' },
//     language: { id: 54, name: 'C++ (GCC 9.2.0)' }
//   }
// ]