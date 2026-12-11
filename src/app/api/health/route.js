import mongoose from "mongoose";
import { connectDB } from "@/app/lib/db";
export async function GET() {
  try {
    await connectDB();
    return Response.json({
      success: true,
      dbState: mongoose.connection.readyState, // 1 matlab connected
      dbName: mongoose.connection.name,
    });
  } catch (err) {
    return Response.json(
      { success: false, message: err.message },
      { status: 500 },
    );
  }
}
