import mongoose from "mongoose";

const CvDataSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    data: { type: Object, required: true },
  });

export default mongoose.models.CvData || mongoose.model('CvData', CvDataSchema);