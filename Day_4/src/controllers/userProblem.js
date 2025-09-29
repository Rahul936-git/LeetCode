const {getLanguageById,submitResult} = require("../utils/problemUtility");

const createProblem = async (req,res)=>{
    
    const{
        title,description,difficulty,topic,TestCase,
        hiddenTestCase,startCode,referenceSolution,problemCreator
    }=req.body;

    try{
        for(const {language,completeCode} of referenceSolution){   // const element of referenceSolution
            // source code
            // langauage_id
            const language_id = getLanguageById(language);
            // stdin:
            // expectedOutput
            const submissions = TestCase.map((input,output)=>({
                source_code : completeCode,
                language_id : language_id,
                stdin : input,
                stdout : output
            }));
            
            const submitResult = await submitBatch(submissions);
        }
    }
    catch(err){

    }
}

const updateProblem = async (req,res)=>{

}

const deleteProblem = async (req,res)=>{

}

const getProblemById = async (req,res)=>{

}

const getAllProblem = async (req,res)=>{

}

const solvedAllProblemByUser = async (req,res)=>{

}

module.exports = {createProblem,updateProblem,deleteProblem,getProblemById,getAllProblem,solvedAllProblemByUser};
