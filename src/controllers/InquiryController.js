const inquirySchema = require("../models/InquiryModel")

const getInquiry = async(req,res)=>{
    try{
        const inquiry = await inquirySchema.find()
        res.status(200).json({
            message:"inquiry fetched sucessfully",
            data:inquiry
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched inquiry",
            err:err
        })

    }
}


const addInquiry = async(req,res)=>{
    try{
        const saveInquiry = await inquirySchema.create(req.body)
        res.status(200).json({
            message:"save Inquiry fetched sucessfully",
            data:saveInquiry
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched save inquiry",
            err:err
        })   
    }
}


const updateInquiry = async(req,res)=>{
    try{
        const update = await inquirySchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        res.status(200).json({
            message:"update Inquiry fetched sucessfully",
            data:update
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched update Inquiry",
            err:err
        })

    }
}


const deleteInquiry = async(req,res)=>{
    try{
        const deleteinquiry = await inquirySchema.findByIdAndDelete(req.params.id )
        res.status(200).json({
            message:"delete Inquiry fetched sucessfully",
            data:deleteinquiry
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched delete Inquiry",
            err:err
        })

    }
}



module.exports={
    getInquiry,
    addInquiry,
    updateInquiry,
    deleteInquiry
}

