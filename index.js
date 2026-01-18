const express=require('express');
const app=express();
const port=3000;
app.get('/',(req,res)=>{
    res.send('Hello World!');
});
app.get('/about',(req,res)=>{
    res.send('This is about page');
});
app.listen(process.env.PORT,()=>{
    console.log(`app listening on port ${PORT}`);
}); 


// to run this file use command "npm run start" in terminal
// make sure to install express by using command "npm install express"