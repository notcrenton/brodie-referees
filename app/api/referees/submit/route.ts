import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, city, experience } = data;
    if (!name || !email || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    console.log("=== REFEREE APPLICATION ===");
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`City: ${city}`);
    console.log(`Experience: ${experience}`);
    console.log("===========================");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
