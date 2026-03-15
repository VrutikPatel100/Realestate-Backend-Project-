const router = require("express").Router()
const propertyVisitController = require("../controllers/PropertyVisitController")

router.get("/propertyVisits",propertyVisitController.getpropertyVisit)
router.post("/save",propertyVisitController.addPropertyVisit)
router.put("/update/:id",propertyVisitController.updatePropertyVisit)
router.delete("/delete/:id",propertyVisitController.deletePropertyVisit)

module.exports = router