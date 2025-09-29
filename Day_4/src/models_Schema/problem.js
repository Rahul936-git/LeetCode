const mongoose = require('mongoose');
const {schema} = mongoose;

const problemSchema = new schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    difficulty:{
        type:String,
        enum:['easy','medium','hard'],
        required:true
    },
    topic:{
        type:String,
        enum:['array','string',"Linked List","stack",'queue','tree','graph','dp'],
        required:true
    },
    TestCase:[
        {
            input:{
                type:String,
                required:true,
            },
            output:{
                type:String,
                required:true,
            },
            Explaination:{
                type:String,
                required:true,
            }
        }
    ],
    hiddenTestCase:[
        {
            input:{
                type:String,
                required:true,
            },
            output:{
                type:String,
                required:true,
            }
        }
    ],
    startCode:[
        {
            language:{
                type:String,
                required:true
            },
            boilerPlateCode:{
                type:String,
                required:true
            }
        }
    ],

    referenceSolution:[
        {
            language:{
                type:String,
                required:true,
            },
            completeCode:{
                type:String,
                required:true,
            }
        }
    ],

    problemCreator:{
        type:schema.Types.ObjectId,
        ref:'user',
        required:true
    }
})

const problemSchemaMongooseModel = mongoose.model('problem',problemSchema);  // now create mongoose model

module.exports = problemSchemaMongooseModel;