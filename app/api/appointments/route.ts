import { NextResponse } from "next/server";
import { dispatchAppointmentNotification } from "@/lib/appointment-mailer";
import { validateAppointment } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        message: "Invalid request payload.",
        errors: {},
      },
      { status: 400 }
    );
  }

  const result = validateAppointment(body);
  if (!result.valid || !result.data) {
    return NextResponse.json(
      {
        message: "Please check the highlighted fields and try again.",
        errors: result.errors,
      },
      { status: 400 }
    );
  }

  const dispatch = await dispatchAppointmentNotification(result.data);

  return NextResponse.json({
    ok: true,
    channel: dispatch.channel,
    referenceId: dispatch.referenceId,
    whatsappUrl: dispatch.whatsappUrl,
  });
}
