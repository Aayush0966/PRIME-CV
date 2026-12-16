import mongoose from "mongoose";

export interface IUser extends Omit<mongoose.Document, '_id'> {
    _id: string;
    name: string;
    email: string;
    password?: string;  
    image?: string;
    provider?: string;  
    providerId?: string; 
    resetToken?: string;
    resetTokenExpiry?: Date;
    feedback?: string;
    rating?: number;
}

const userSchema: mongoose.Schema<IUser> = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false }, 
    image: { type: String, required: false },
    provider: { type: String, required: false }, 
    providerId: { type: String, required: false }, 
    resetToken: { type: String, required: false },
    resetTokenExpiry: { type: Date, required: false },
    feedback: { type: String, required: false },
    rating: { type: Number, required: false },
});

const User = (mongoose.models?.User as mongoose.Model<IUser>) || mongoose.model<IUser>("User", userSchema);

export default User;
