import { getCustomerById } from "@/lib/mock-data";
import { NextResponse } from "next/server";

// GET /api/customers/:id - Get customer by ID
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const customer = getCustomerById(id);

  if (!customer) {
    return NextResponse.json(
      { success: false, error: "Customer not found" },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: customer });
}

// PATCH /api/customers/:id - Update customer
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const customer = getCustomerById(id);

  if (!customer) {
    return NextResponse.json(
      { success: false, error: "Customer not found" },
      { status: 404 },
    );
  }

  try {
    const body = await request.json();
    // In production: update in Aurora PostgreSQL
    const updatedCustomer = { ...customer, ...body };

    return NextResponse.json({ success: true, data: updatedCustomer });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body" },
      { status: 400 },
    );
  }
}
