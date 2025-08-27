const cron = require("node-cron")

const task = () =>{
    console.log(`Running a scheduled task at : ${new Date().toTimeString()}`)
}


cron.schedule("* * * * *",task)``