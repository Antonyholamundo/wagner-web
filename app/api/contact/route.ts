import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, projectType, message } = body;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben estar completos" },
        { status: 400 }
      );
    }

    console.log("Nuevo contacto:", { fullName, email, projectType, message });

    return NextResponse.json(
      { success: true, message: "Propuesta recibida correctamente" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 500 }
    );
  }
}
