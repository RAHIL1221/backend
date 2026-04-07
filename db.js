require('dotenv').config();
const mongoose = require('mongoose');

const mongoURI = process.env.MONGODB_URI;

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB Atlas Successfully");
    } catch (error) {
        console.error("Failed to connect to MongoDB Atlas", error);
        process.exit(1);
    }
}

module.exports = connectToMongo;
