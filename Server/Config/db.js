import mongoose from 'mongoose';

export const ConnectDB = async () => {
    const mongodbUri = process.env.MONGODB_URL;

    if (!mongodbUri) {
        console.error("MONGODB_URL is not defined in environment variables");
        process.exit(1);
    }

    // Register listeners before connecting
    mongoose.connection.on('connected', () => console.log("MongoDB connected"));
    mongoose.connection.on('error', (err) => console.error("MongoDB error:", err.message));
    mongoose.connection.on('disconnected', () => console.warn("MongoDB disconnected"));

    try {
        await mongoose.connect(mongodbUri);
    } catch (error) {
        console.error("Failed to connect to MongoDB:", error?.message || error);
        process.exit(1);
    }
};