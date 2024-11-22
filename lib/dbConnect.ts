import User from "@/models/userModel";
import mongoose from "mongoose";

const connectDB = async () => {
    // Check if we already have a connection
    if (mongoose.connections[0].readyState) {
        console.log("Using existing MongoDB connection");
        return;
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI as string);
        mongoose.connection.setMaxListeners(10);
        console.log(`MongoDB connected: ${db.connection.host}`);
        return;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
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

const createFeedbackInDb = async (id: string, feedback: string, rating: number) => {
    try {
        await connectDB();
        const updatedUser = await User.findOneAndUpdate(
            { uuid: id }, // Use uuid field instead of _id since id is a UUID string
            { feedback, rating },
            { new: true }
        );
        return updatedUser;
    } catch (error) {
        console.error('Error creating feedback:', error);
        throw error;
    }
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

const createResetToken = async (email: string) => {
    await connectDB();
    const token = crypto.randomUUID();
    const expiry = new Date(Date.now() + 3600000);
    await User.findOneAndUpdate({email}, {resetToken: token, resetTokenExpiry: expiry}, {new: true});
    return token;
}

const getUserByToken = async (token: string) => {
    await connectDB();
    const user = await User.findOne({ resetToken: token }).select('-password');
    if (!user) {
        return null;
    }
    return user;
}

export { connectDB, createResetToken, getUserFromDb, getUserFromDbWithPassword, createUserInDb, updateUserInDb, getUserByToken, createFeedbackInDb };