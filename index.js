const express=require('express');
const app=express()
const PORT = process.env.PORT?? 8080
app.get('/',(req,res)=>{
    return res.json({msg:"Hello from server on local machine"})
})

app.listen(PORT,()=>{
    console.log(`Server is up and running on PORT 8080`)
})