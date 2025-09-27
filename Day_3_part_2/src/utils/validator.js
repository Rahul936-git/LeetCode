const validator = require('validator');

const validate = (data)=>{

    const mandatoryField = ['firstName','lastName','password'];

    const isAllowed = mandatoryField.every((k)=>Object.keys(data).includes(k));  // here " Object.keys(data) " create an array in which only keys are present in it 

    if(!isAllowed)  
        throw new Error("Some field missing");

    if(!validator.isEmail(data.emailId))
        throw new Error("Invalid Email");

    if(!validator.isStrongPassword(data.password))
        throw new Error("weak password");
}

module.exports = validate;