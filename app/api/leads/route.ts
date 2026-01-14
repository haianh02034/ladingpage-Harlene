import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo (replace with database in production)
const leads: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.phone) {
      return NextResponse.json({ error: "Name and phone are required" }, { status: 400 })
    }

    // Create lead object
    const lead = {
      id: Date.now(),
      name: body.name,
      phone: body.phone,
      demand: body.demand || "",
      desiredTime: body.desiredTime || "",
      notes: body.notes || "",
      source: "website",
      createdAt: new Date().toISOString(),
    }

    // Store lead (in-memory for demo)
    leads.push(lead)

    // TODO: In production, save to MongoDB or other database
    // TODO: Send notification to admin (email, SMS, etc.)

    console.log("New lead received:", lead)

    return NextResponse.json({ message: "Lead received successfully", lead }, { status: 201 })
  } catch (error) {
    console.error("Lead submission error:", error)
    return NextResponse.json({ error: "Failed to process lead" }, { status: 500 })
  }
}

// GET endpoint to retrieve leads (for admin purposes)
export async function GET() {
  return NextResponse.json({ leads, count: leads.length }, { status: 200 })
}
