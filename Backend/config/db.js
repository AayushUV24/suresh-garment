const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected");

    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;