const paymentSchema = require("../models/PaymentModel")

// Get All Payments
const getPayments = async (req, res) => {
    try {

        const payments = await paymentSchema.find()

        res.status(200).json({
            message: "Payments fetched successfully",
            data: payments
        })

    } catch (err) {
        res.status(500).json({
            message: "Error while fetching payments",
            err: err
        })
    }
}


// Add Payment
const addPayment = async (req, res) => {
    try {

        const savePayment = await paymentSchema.create(req.body)

        res.status(200).json({
            message: "Payment added successfully",
            data: savePayment
        })

    } catch (err) {
        res.status(500).json({
            message: "Error while creating payment",
            err: err
        })
    }
}


// Update Payment
const updatePayment = async (req, res) => {
    try {

        const update = await paymentSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}          
        )
        res.status(200).json({
         message:"payment update sucessfully",
            data:update
    })
        // if (!update) {
        //     return res.status(404).json({
        //         message: "Payment not found"
        //     })
        // }

        // res.status(200).json({
        //     message: "Payment updated successfully",
        //     data: update
        // })

    } catch (err) {
        res.status(500).json({
            message: "Error while updating payment",
            err: err
        })
    }
}


// Delete Payment
const deletePayment = async (req, res) => {
    try {

        const deletePayment = await paymentSchema.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message: "Payment deleted successfully",
            data: deletePayment
        })

    } catch (err) {
        res.status(500).json({
            message: "Error while deleting payment",
            err: err
        })
    }
}


module.exports = {
    getPayments,
    addPayment,
    updatePayment,
    deletePayment
}
