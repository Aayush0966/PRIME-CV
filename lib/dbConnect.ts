import CvDataModel from "@/models/CvDataModel";
import User from "@/models/userModel";
import mongoose from "mongoose";

type ConnectionObject = {
    isConnected?: number;
}

const connection: ConnectionObject = {};

const connectDB = async () => {
    
    if (connection.isConnected) {
        return;
    }
    try {
        const db = await mongoose.connect(process.env.MONGO_URI as string);
        connection.isConnected = db.connections[0].readyState;  

        console.log(`MongoDB connected: ${db.connection.host}`);
        
        // Handle connection errors after initial connection
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });

        return connection;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        
    }
}

const getUserFromDbWithPassword = async (email: string) => {
    await connectDB();
    const user = await User.findOne({ email });
    return user;
}

const getUserFromDb = async (email: string) => {
    await connectDB();
    const user = await User.findOne({ email }).select('-password');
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

const getUserWithCVData = async (id: string) => {
    await connectDB();
    const cvData = await CvDataModel.findOne({ userId: id });
    return cvData;
}


export { connectDB, getUserFromDb, getUserFromDbWithPassword, getUserWithCVData, createUserInDb, updateUserInDb };