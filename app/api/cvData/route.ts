import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import CvDataModel from "@/models/CvDataModel";
import { connectDB } from "@/lib/dbConnect";

export async function POST(request: NextRequest) {
    await connectDB();
    const {cvData} = await request.json();
    const session = await auth();
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const existingCvData = await CvDataModel.findOne({
        userId: session.user._id
    });

    if (existingCvData) {
        await CvDataModel.findByIdAndUpdate(existingCvData._id, {
            data: cvData
        });
    } else {
        await CvDataModel.create({
        userId: session.user._id,
            data: cvData
        });
    }

    return NextResponse.json({ message: "CV data saved successfully" }, { status: 200 });

}