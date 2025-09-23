const mongoose = require('mongoose');

async function main(){
   await mongoose.connect(process.env.db_connection_String);
}

module.exports = main;