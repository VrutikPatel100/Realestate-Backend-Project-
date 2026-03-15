const router= require("express").Router()
const reviewController = require("../controllers/ReviewController")

router.get("/reviews",reviewController.getReview)
router.post("/save",reviewController.addReview)
router.put("/update/:id",reviewController.updateReview)
router.delete("/delete/:id",reviewController.deleteReview)

module.exports = router