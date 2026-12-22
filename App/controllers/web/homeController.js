const { default: mongoose } = require("mongoose")
const { categoryModel } = require("../../models/categoryModel")
const { productModel } = require("../../models/productModel")
const { resolve } = require("path")
const cloudinary = require("../../config/cloudinary")
const { Readable } = require("stream")

let UploadCloudinary=(filebuffer)=>{
    return new Promise((resolve,reject)=>{
        let upload_stream=cloudinary.uploader.upload_stream(
            
            {
                folder:"product",
                resource_type:"image"
            },
            (error,result)=>{
                if(error){
                    return reject(error)
                }
                resolve(result)
            }
          );
                Readable.from(filebuffer)
          .pipe(upload_stream)
    })
}
let getProductid= async(req,res)=>{


    let {catId}=req.params
    console.log("Received Category ID:", catId)
    
    let productid=await productModel.find(
        {parentCategory:catId,productStatus:true})
        .populate('parentCategory')
    // console.log("Found Products:", productid.length)
    // let productid =await productModel.find
    // ({parentCategory:new mongoose.
    // Types.ObjectId(catId),productStatus:true})
    console.log(productid)

  let resObj={
        status:1,
        productid,
        staticPath: process.env.PRODUCTIMAGEPATH,

    }
    // console.log(resObj)
    res.send(resObj)
}

// let getProductid = async (req, res) => {
//   let { catId } = req.params;
// // let UploadResult=await UploadCloudinary(req.file.buffer)
//      console.log("Received Category ID:", catId);

//   let allProducts = await productModel.find().select("productName parentCategory productStatus");

// //   console.log("All Products:", allProducts);

//     // console.log("CATEGORY DATA FROM DATABASE:", categoryData);

//   let productid = await productModel.find({
//     parentCategory: catId,
//     productStatus: true
//   }).populate('parentCategory');

//   console.log("Filtered Products:", productid);

//   let resObj = {
//     status: 1,
//     productid,
//     staticPath: process.env.PRODUCTIMAGEPATH
//   };

//   res.send(resObj);
// };
let getCategory= async(req,res)=>{


    let categoryData=await categoryModel.find({categoryStatus:true})

    let resObj={
        status:1,
        categoryData,
        staticPath: process.env.CATEGORYIMAGEPATH
    }
    res.send(resObj)
}

   let getBestsellingproduct= async(req,res)=>{
   
    let instObj={...req.body}
    //  let cloudinaryImg=await UploadCloudinary(req.file.buffer)
    // instObj.Sellingproduct=cloudinaryImg.secure_url;
    let Sellingproduct=await productModel.find({productStatus:true,isSelling:true})
    
    let resObj={
        status:1,
        Sellingproduct,
        staticPath: process.env.PRODUCTIMAGEPATH   // ✅ ADD THIS

    }
    res.send(resObj)

}


let getTopRated = async (req, res) => {
    let products = await productModel.find({ productStatus: true, topRated: true }).populate('subCategoryData')
    res.send({ status: 1, products, staticPath: process.env.PRODUCTIMAGEPATH })
}

module.exports={getProductid,getCategory,getBestsellingproduct,getTopRated}
