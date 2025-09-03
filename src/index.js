// Import dot-env file
require("dotenv").config({ path: ".env" });
// Connect Database
require("./config/db");

// Import express & cors
const express = require("express");
const cors = require("cors");

// Server Template
const serverApiTemplate = require("./template/Server_API/serverApiTemplate");
// NotFound Template
const notFoundTemplate = require("./template/Server_API/notFoundTemplate");

//import swagger 
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./doc/swagger");
// import user routes
const userRoutes=require("./routes/user.routes")
//import admin routes
const adminRoutes=require("./routes/admin.routes")
// product routes
const productRoutes=require("./routes/product.routes")
//cart routes
const cartRoutes=require("./routes/cart.routes")
//order routes
const orderRoutes=require("./routes/order.routes")
// // import admin routes doc
// const adminRoutesDoc=require("./routes/admin.routes.doc")
// //import user routes doc
// const userRoutesDoc=require("./utils/logger")
// Creating app from express
const app = express();

// Backend Port
const port = process.env.PORT || 8000;

// Origin is Frontend Server URL
const options = { origin: `*` };
// Attaching cors with Frontend Server URL
app.use(cors(options));

// Set up express middleware to parse JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Server Entry Point
app.get("/", (req, res) => {
  return res.status(200).send(serverApiTemplate(true));
});

// API Entry Point
app.get("/api/v1", (req, res) => {
  return res.status(200).send(serverApiTemplate(false));
});

// Middleware
app.use(express.json());

//user routes
app.use("/api/v1", userRoutes);
//admin routes
app.use("/api/v1", adminRoutes);
//product routes
app.use("/api/v1", productRoutes);
//cart routes
app.use("/api/v1", cartRoutes);
//orders routes
app.use("/api/v1", orderRoutes);
// Swagger doc
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Not Routing Pages
app.all(/(.*)/, (req, res) => {
  return res.status(404).send(notFoundTemplate());
});

// Listening Port
app.listen(port, () => {
  console.log(`Manmed Server Listening on : ${port} PORT....`);
  console.log(`Backend Server URL : ${process.env.BACKEND_SERVER}`);
});
