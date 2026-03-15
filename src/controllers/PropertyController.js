const propertySchema = require("../models/PropertyModel")

const getProperties = async (req,res)=>{
    try{
        const properties = await propertySchema.find()
        res.status(200).json({
            message:"property fetched successfully..",
            data:properties
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetched properties",
            err:err            
        })
    }
}

const addProperty = async (req,res)=>{
    try{

        const saveProperty = await propertySchema.create(req.body)
        res.status(200).json({
            message:"property add successfully",
            data:saveProperty
        })

    }catch(err){
        res.status(500).json({
            message:"error while creating property",
            err:err
        })

    }
}

const updateProperty = async (req,res)=>{
    try{

        const update = await propertySchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: "after" }
        )

        if(!update){
            return res.status(404).json({
                message:"Property not found"
            })
        }

        res.status(200).json({
            message:"Property updated successfully",
            data:update
        })

    }catch(err){
        res.status(500).json({
            message:"Error while updating property",
            err:err
        })
    }
}



const deleteProperty = async (req,res)=>{
    try{
        const deleteProperty = await propertySchema.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message:"property delete sucessfully",
            data:deleteProperty
        })

    }catch(err){
        res.status(500).json({
            message:"error while delete property",
            err:err
        })

    }
}



module.exports = {
getProperties,
addProperty,
updateProperty,
deleteProperty
}

