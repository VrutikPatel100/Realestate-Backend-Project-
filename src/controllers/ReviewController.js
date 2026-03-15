const reviewSchema = require("../models/ReviewModel")

const getReview = async(req,res)=>{
    try{
        const review = await reviewSchema.find()
        res.status(200).json({
            message:"review fetched successfully",
            data:review
        })
    }catch(err){
        res.status(500).json({
            message:"error while fetched review"
        })
    }
}

const addReview = async(req,res)=>{
    try{
        const save = await reviewSchema.create(req.body)
        res.status(200).json({
            message:"review add sucessfully",
            data:save
        })
    }catch(err){
        res.status(500).json({
            message:"error while fetched add review",
            err:err
        })
    }
}

const updateReview = async(req,res)=>{
    try{
        const update = await reviewSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        res.status(200).json({
            message:"update sucessfully",
            data:update
        })
    }catch(err){
        res.status(500).json({
            message:"error while fetched update",
            err:err
        })
    }
}


const deleteReview = async(req,res)=>{
    try{
        const deletereview = await reviewSchema.findByIdAndDelete(req.params.id)
        res.status(200).json({
            message:"delete sucessfully",
            data:deletereview
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched delete",
            err:err
        })
    }
}

module.exports={
    getReview,
    addReview,
    updateReview,
    deleteReview
}
