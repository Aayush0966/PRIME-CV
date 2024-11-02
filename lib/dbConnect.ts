import User from "@/models/userModel";
import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Return existing connection if already established
        if (mongoose.connections[0].readyState) {
            return mongoose.connections[0];
        }

        const connection = await mongoose.connect(process.env.MONGO_URI as string);
        console.log(`MongoDB connected: ${connection.connection.host}`);
        
        // Handle connection errors after initial connection
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        return connection;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
}

const getUserFromDb = async (email: string) => {
    await connectDB();
    const user = await User.findOne({ email });
    return user;
}

const createUserInDb = async (user: typeof User) => {
    await connectDB();
    const newUser = await User.create(user);
    return newUser;
}

export { connectDB, getUserFromDb, createUserInDb };