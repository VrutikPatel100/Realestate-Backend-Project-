const router = require("express").Router()
const inquiryController = require("../controllers/InquiryController")

router.get("/inquiries",inquiryController.getInquiry)
router.post("/save",inquiryController.addInquiry)
router.put("/update/:id",inquiryController.updateInquiry)
router.delete("/delete/:id",inquiryController.deleteInquiry)

module.exports = router