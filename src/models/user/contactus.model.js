const mongoose = require("mongoose");
// contact us collection schema creation
const ContactUsSchema = new mongoose.Schema({
    name: { type: String, required: [true, "Name is required"] },
    email: { type: String, required: [true,"email is required"] },
    mobile: { type: String, required: true,sparse:true }, // Allows null values to be stored without causing duplicate key errors
    message: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("ContactUs", ContactUsSchema);
