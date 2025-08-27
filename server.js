const express = require("express")
const app = express()
require("dotenv").config();
const PORT = process.env.PORT || 5001;
// require("./schedular1")
require("./schedular2")


app.listen(PORT,()=>{
    console.log(`Server running on PORT : ${PORT}`)
});