const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const user = {
  email: "admin@gmail.com",
  password: "123456"
};

app.post("/api/login",(req,res)=>{

  const {email,password} = req.body;

  if(email === user.email && password === user.password){
    res.json({success:true});
  } else {
    res.status(401).json({message:"Invalid email or password"});
  }

});

app.listen(5000,()=>{
  console.log("Server running on port 5000");
});