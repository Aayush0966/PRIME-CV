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
        throw new Error('Failed to connect to MongoDB');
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

const updateUserInDb = async (id: string, updates: Partial<typeof User>) => {
    await connectDB();
    const updatedUser = await User.findByIdAndUpdate(
        id, 
        { $set: updates },
        { new: true }
    );
    return updatedUser;
}

export { connectDB, getUserFromDb, createUserInDb, updateUserInDb };