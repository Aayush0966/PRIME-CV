import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import CvDataModel from "@/models/CvDataModel";
import { connectDB } from "@/lib/dbConnect";
import { parseCv } from "@/lib/cv/schema";

/** Cloud copy of the signed-in user's CV. Guests keep theirs in the browser only. */

export async function POST(request: NextRequest) {
    const session = await auth();
    if (!session?.user?._id) {
        return NextResponse.json({ error: "Sign in to save your CV to your account." }, { status: 401 });
    }

    const length = Number(request.headers.get('content-length') ?? 0);
    if (length > 1_500_000) {
        return NextResponse.json({ error: "CV is too large." }, { status: 413 });
    }

    const body = await request.json().catch(() => null);
    const parsed = parseCv(body?.cvData);
    if (!parsed.ok) {
        return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    await connectDB();
    // Upsert on the unique userId: no read-then-write race between two tabs.
    await CvDataModel.findOneAndUpdate(
        { userId: session.user._id },
        { $set: { data: parsed.data } },
        { upsert: true, new: true },
    );

    return NextResponse.json({ message: "CV saved" }, { status: 200 });
}

export async function GET() {
    const session = await auth();
    if (!session?.user?._id) {
        return NextResponse.json({ error: "Not signed in" }, { status: 401 });
    }
    await connectDB();
    const cvData = await CvDataModel.findOne({ userId: session.user._id }).lean();
    if (!cvData) {
        return NextResponse.json({ error: "CV data not found" }, { status: 404 });
    }
    return NextResponse.json({ cvData }, { status: 200 });
}
