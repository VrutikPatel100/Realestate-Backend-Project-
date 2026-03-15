const express = require("express")
const app = express()
const cors = require("cors")
//load env file.. using process
require("dotenv").config()
app.use(express.json())
app.use(cors()) //allow all requests

const DBConnection = require("./src/utils/DBConnection")
DBConnection()

const userRoutes = require("./src/routes/UserRoutes")
app.use("/user",userRoutes)

const propertyRoutes = require("./src/routes/PropertyRoutes")
app.use("/property",propertyRoutes)

const propertyLocationRoutes = require("./src/routes/PropertyLocationRoutes")
app.use("/location",propertyLocationRoutes)

const inquiryRoutes = require("./src/routes/InquiryRoutes")
app.use("/inquiry",inquiryRoutes)

const propertyVisitRoutes = require("./src/routes/PropertyVisitRoutes")
app.use("/propertyvisit",propertyVisitRoutes)

const favoritePropertiesRoutes = require("./src/routes/FavoritePropertiesRoutes")
app.use("/favoriteproperty",favoritePropertiesRoutes)

const reviewRoutes = require("./src/routes/ReviewRoutes")
app.use("/review",reviewRoutes)

const paymentRoutes = require("./src/routes/PaymentRoutes")
app.use("/payment",paymentRoutes)


const PORT = process.env.PORT
app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`)
})
//server creation
