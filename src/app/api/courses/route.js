import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Course from "@/app/models/Course.model";

export async function GET() {
  try {
    await connectDB();
    const courses = await Course.find();
    if (!courses) {
      return NextResponse.json({ success: false, message: "No courses found" });
    }
    return NextResponse.json({ success: true, courses });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const { title, description } = await request.json();
    if (!title || !description) {
      return NextResponse.json({
        success: false,
        message: "title or description not found",
      });
    }
    const existingCourse = await Course.findOne({ title });
    if (existingCourse) {
      return NextResponse.json({
        success: false,
        message: "course already exists",
      });
    }

    const course = await Course.create({ title, description });
    console.log(course);
    return NextResponse.json({
      success: true,
      message: "course created successfully",
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
