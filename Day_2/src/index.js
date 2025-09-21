const express = require('express');
const app = express();

require('dotenv').config({ path: '../.env' });

const main = require('./config/db');
const cookiesPraser = require('cookie-parser');


app.use(express.json());
app.use(cookiesPraser());

main()
.then(async ()=>{
    app.listen(process.env.PORT, ()=>{
    console.log("Server listening at port Number : "+process.env.PORT);
    })
})
.catch(err=> console.log("Error Occured: "+err));



