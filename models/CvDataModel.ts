import mongoose from "mongoose";

interface ICvData {
    userId: mongoose.Schema.Types.ObjectId;
    data: object;
}

const CvDataSchema = new mongoose.Schema<ICvData>(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true, unique: true },
    data: { type: Object, required: true },
  },
  { timestamps: true },
);

const CvData = mongoose.models?.CvData || mongoose.model('CvData', CvDataSchema);

export default CvData;
