import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
    try {
        const { pdfData, fileName } = await request.json();

        if (!pdfData || !fileName) {
            return NextResponse.json({ error: 'Missing data' }, { status: 400 });
        }

        // Extract base64 data from data URI
        const base64Data = pdfData.split(',')[1];
        const buffer = Buffer.from(base64Data, 'base64');

        // Save to project's public directory
        const outputPath = path.join(process.cwd(), 'public', fileName);
        fs.writeFileSync(outputPath, buffer);

        console.log(`Debug PDF saved to: ${outputPath}`);

        return NextResponse.json({ success: true, path: outputPath });
    } catch (error) {
        console.error('Error saving debug PDF:', error);
        return NextResponse.json({ error: 'Failed to save PDF' }, { status: 500 });
    }
}
