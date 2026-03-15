const router= require("express").Router()
const paymentController = require("../controllers/PaymentController")

router.get("/payments", paymentController.getPayments)

// Add Payment
router.post("/save", paymentController.addPayment)

// Update Payment
router.put("/update/:id", paymentController.updatePayment)

// Delete Payment
router.delete("/delete/:id", paymentController.deletePayment)

module.exports = router