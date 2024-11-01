import mongoose from "mongoose";

interface IUser extends mongoose.Document {
    _id: string;
    fullName: string;
    email: string;
    password: string;
    image: string;

}

const userSchema: mongoose.Schema<IUser> = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: { type: String, required: false },
});



const User = (mongoose.models?.User as mongoose.Model<IUser>) || mongoose.model<IUser>("User", userSchema);

export default User; 