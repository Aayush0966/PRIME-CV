import mongoose from "mongoose";

interface IUser extends mongoose.Document {
    _id: string;
    name: string;
    email: string;
    password?: string;  
    image?: string;
    provider?: string;  
    providerId?: string; 
    resetToken?: string;
    resetTokenExpiry?: Date;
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
});

const User = (mongoose.models?.User as mongoose.Model<IUser>) || mongoose.model<IUser>("User", userSchema);

export default User;
