const favoritePropertySchema = require("../models/FavoritePropertiesModel")

// GET all favorite properties
const getFavoriteProperties = async (req,res)=>{
    try{

        const favorites = await favoritePropertySchema.find()

        res.status(200).json({
            message:"favorite properties fetched successfully",
            data:favorites
        })

    }catch(err){
        res.status(500).json({
            message:"error while fetching favorite properties",
            err:err
        })
    }
}


// ADD favorite property
const addFavoriteProperty = async (req,res)=>{
    try{

        const saveFavorite = await favoritePropertySchema.create(req.body)

        res.status(200).json({
            message:"favorite property added successfully",
            data:saveFavorite
        })

    }catch(err){
        res.status(500).json({
            message:"error while adding favorite property",
            err:err
        })
    }
}


// UPDATE favorite property
const updateFavoriteProperty = async (req,res)=>{
    try{

        const update = await favoritePropertySchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        if(!update){
            return res.status(404).json({
                message:"Favorite property not found"
            })
        }

        res.status(200).json({
            message:"favorite property updated successfully",
            data:update
        })

    }catch(err){
        res.status(500).json({
            message:"error while updating favorite property",
            err:err
        })
    }
}


// DELETE favorite property
const deleteFavoriteProperty = async (req,res)=>{
    try{

        const deleteFavorite = await favoritePropertySchema.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message:"favorite property deleted successfully",
            data:deleteFavorite
        })

    }catch(err){
        res.status(500).json({
            message:"error while deleting favorite property",
            err:err
        })
    }
}


module.exports = {
    getFavoriteProperties,
    addFavoriteProperty,
    updateFavoriteProperty,
    deleteFavoriteProperty
}
