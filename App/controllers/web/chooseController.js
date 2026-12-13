const { wchooseModelNew } = require("../../models/wchooseModel")

let Viewchoose=async(req,res)=>{

    try{
        let chooseCollection=await wchooseModelNew.
        find({
            wchooseStatusNew:true})
            .sort({chooseOrderNew:1})

            res.send({
                status:1,
                msg:"view data successfull",
                chooseCollection

            })

    }
    catch(err) {
        res.send({
            status: 0,
            msg: "wchoose data not found",
            err
        });
        
    }
    
}
module.exports={Viewchoose}

// let webWchooseView = async (req, res) => {
//     try {
//         let wchooseCollection = await wchooseModelNew
//             .find({ wchooseStatusNew: true })
//             .sort({ chooseOrderNew: 1 });

//         res.send({
//             status: 1,
//             msg: "web wchoose view",
//             wchooseCollection
//         });
//     }
//     catch (err) {
//         res.send({
//             status: 0,
//             msg: "wchoose data not found",
//             err
//         });
//     }
// }