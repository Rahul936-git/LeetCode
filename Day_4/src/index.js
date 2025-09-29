const express = require('express');
const app = express();

require('dotenv').config({ path: '../.env' });        // dotenv is only necessay here only not anywhere else

const cookiesPraser = require('cookie-parser');

const main = require('./config/db');
const authRouter = require('./routes/userAuth');
const redisClient = require('./config/redis');

app.use(express.json());
app.use(cookiesPraser());

app.use('/user',authRouter);


const InitializeConnection = async()=>{
    try{

        await Promise.all([main(),redisClient.connect()]);
        console.log('DB connected');

        app.listen(process.env.PORT,()=>{
            console.log("server listening at this port Number :"+ process.env.PORT);
        })
    }
    catch(err){
        res.send("Error : "+err);
    }
}


InitializeConnection();

// main()
// .then(async ()=>{
//     app.listen(process.env.PORT, ()=>{
//          console.log("Server listening at port Number : "+process.env.PORT);
//     })
// })
// .catch(err=> console.log("Error Occured: "+err));



