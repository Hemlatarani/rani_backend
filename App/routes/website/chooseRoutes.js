let express=require("express")
const { Viewchoose } = require("../../controllers/web/chooseController")

let vchooseRoute=express.Router()

vchooseRoute.get("/chooseview",Viewchoose)


module.exports={vchooseRoute}