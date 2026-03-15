const router = require("express").Router()

const favoriteController = require("../controllers/FavoritePropertiesController")

// GET all favorites
router.get("/favorites", favoriteController.getFavoriteProperties)

// ADD favorite
router.post("/save", favoriteController.addFavoriteProperty)

// UPDATE favorite
router.put("/update/:id", favoriteController.updateFavoriteProperty)

// DELETE favorite
router.delete("/delete/:id", favoriteController.deleteFavoriteProperty)

module.exports = router
