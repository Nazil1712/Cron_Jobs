const cron = require("node-cron")
const invoices = require("./data/invoices.json")
const path = require("path")
const fs = require("fs")

// console.log("Invoices ==> ",invoices)

const archiveInvoicesTask = () =>{

    try{

        const paidInvoices = invoices.filter((invoice)=>{
            return invoice.status === "paid"
        })
        
        if(paidInvoices.length > 0) {
            paidInvoices.forEach((invoice)=>{
                invoices.splice(invoices.findIndex((e)=>e.status===invoice.status),1)
            })
        }

        fs.writeFileSync(path.join(__dirname,"data","archive.json"),
        JSON.stringify(paidInvoices),{encoding:'utf-8'})
        
    }catch(err) {
        console.log(`Error : ${err}`)
    }

    console.log(`Schedular2 running at time : ${new Date().toTimeString()}`)
    // console.log("Paid Invoices ==> ",paidInvoices)
    // console.log("Invoices ==> ",invoices)
}

cron.schedule("*/30 * * * * *",archiveInvoicesTask)