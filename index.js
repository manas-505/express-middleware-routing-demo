const express=require('express');
const app=express();

//Custom Middleware
function addUser(req,res,next){
    req.user="Guest";
    next();
}

//Route using Middleware
app.get('/welcome',addUser,(req,res)=>{
    res.send(`<h1>Welcome,${req.user}</h1>`);
})

const port=3000;
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
})