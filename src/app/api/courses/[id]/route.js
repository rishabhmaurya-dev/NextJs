import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Course from "@/app/models/Course.model";

export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const { title, description } = await request.json();
    const course = await Course.findByIdAndUpdate(
      id,
      { title, description },
      { new: true },
    );
    if (!course) {
      return NextResponse.json({ success: false, message: "Course not found" });
    }
    return NextResponse.json({ success: true, course });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const course = await Course.findByIdAndDelete(id);
    if (!course) {
      return NextResponse.json({ success: false, message: "Course not found" });
    }
    return NextResponse.json(
      {
        success: true,
        message: "Course deleted successfully",
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
