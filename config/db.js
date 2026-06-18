const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://dsvarma1110_db_user:UosWSbrnrZg6yHlT@cluster0.9giurqa.mongodb.net/?appName=Cluster0");
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    }
};

module.exports = connectDb;