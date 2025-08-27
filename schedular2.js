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

        fs
        
    }catch(err) {
        console.log(`Error : ${err}`)
    }


    // console.log("====>>",path.join(__dirname,"data","invoices.json"))
    // console.log("Paid Invoices ==> ",paidInvoices)
    // console.log("Invoices ==> ",invoices)
}

archiveInvoicesTask(``)
// cron.schedule("* * * * * *",archiveInvoicesTask)