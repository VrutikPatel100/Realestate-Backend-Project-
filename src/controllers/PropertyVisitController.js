const propertyVisitSchema = require("../models/PropertyVisitModel")

// GET all property visits
const getpropertyVisit = async(req,res)=>{
    try{
        const propertyVisit = await propertyVisitSchema.find()

        res.status(200).json({
            message:"property visit fetched successfully",
            data:propertyVisit
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetching property visit",
            err:err
        })
    }
}


// ADD property visit
const addPropertyVisit = async(req,res)=>{
    try{

        const savePropertyVisit = await propertyVisitSchema.create(req.body)

        res.status(201).json({
            message:"property visit added successfully",
            data:savePropertyVisit
        })

    }catch(err){
        res.status(500).json({
            message:"error while adding property visit",
            err:err
        })
    }
}


// UPDATE property visit
const updatePropertyVisit = async(req,res)=>{
    try{

        const updateVisit = await propertyVisitSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.status(200).json({
            message:"property visit updated successfully",
            data:updateVisit
        })

    }catch(err){
        res.status(500).json({
            message:"error while updating property visit",
            err:err
        })
    }
}


// DELETE property visit
const deletePropertyVisit = async(req,res)=>{
    try{

        const deleteVisit = await propertyVisitSchema.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message:"property visit deleted successfully",
            data:deleteVisit
        })

    }catch(err){
        res.status(500).json({
            message:"error while deleting property visit",
            err:err
        })
    }
}

module.exports = {
    getpropertyVisit,
    addPropertyVisit,
    updatePropertyVisit,
    deletePropertyVisit
}
