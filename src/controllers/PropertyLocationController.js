const propertyLocationSchema = require("../models/PropertyLocationModel")

const getpropertyLocation = async(req,res)=>{
    try{

        const location = await propertyLocationSchema.find()
        res.status(200).json({
            message:"Property Location Fatched Sucessfully",
            data:location
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched property location",
            err:err
        })

    }
}

const addPropertyLocation = async(req,res)=>{
    try{
        const addLocation = await propertyLocationSchema.create(req.body)
        res.status(200).json({
            message:"add Property Location Sucessfully",
            data:addLocation
        })
    }catch(err){
        res.status(500).json({
            message:"error while fetched add property location",
            err:console.error()
            
        })
    }
}

const updatePropertyLocation = async(req,res)=>{
    try{

        const updateLocation = await propertyLocationSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        res.status(200).json({
            message:"update Property Location Sucessfully",
            data:updateLocation
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched update property location",
            err:err
        })
    }
}

const deletePropertyLocation = async(req,res)=>{
    try{

        const deleteLocation = await propertyLocationSchema.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message:"delete Property Location Sucessfully",
            data:deleteLocation
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched delete property location",
            err:err
        })

    }
}

module.exports ={
    getpropertyLocation,
    addPropertyLocation,
    updatePropertyLocation,
    deletePropertyLocation
}