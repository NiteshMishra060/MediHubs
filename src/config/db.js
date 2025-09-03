    // Import Mongoose
    const mongoose = require('mongoose');
    // const logger=require('../utils/logger')

    // Connect MongoDB
    // logger.info("stablishing database connection")
    mongoose.connect(process.env.MONGODB_URI, {
        dbName: "manmeddb"
    }).then(() => {
        console.log("** Manmed Database Connected **");
        // logger.info("** Manmed Database Connected **")
    }).catch((err) => {
        console.log(`Error while connecting the Database \n${err}`);
        // logger.error(`Error while connecting the Database \n${err}`)

    })