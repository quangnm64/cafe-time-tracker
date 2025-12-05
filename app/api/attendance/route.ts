import { NextResponse } from 'next/server';

// Mock database
let attendanceRecords: any[] = [];

export async function POST(request: Request) {
    const body = await request.json();
    const { employeeId, type, timestamp, location } = body;

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newRecord = {
        id: Date.now().toString(),
        employeeId,
        type, // 'CHECK_IN' | 'CHECK_OUT'
        timestamp,
        location,
        status: 'OnTime', // Mock status logic
    };

    attendanceRecords.push(newRecord);

    return NextResponse.json({ success: true, data: newRecord });
}

export async function GET(request: Request) {
    // Simulate fetching records
    await new Promise((resolve) => setTimeout(resolve, 500));

    // In a real app, filter by user/date
    return NextResponse.json({ success: true, data: attendanceRecords });
}
