import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  const key = process.env.RESEND_KEY;
  if (!key) {
    return NextResponse.json(
      { status: "error", message: "Contact email is temporarily unavailable" },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(key);
    const { email, subject, message, name } = await req.json();
    console.log({ email, subject, message, name });

    await resend.emails.send({
      from: "LeiraSanchez.com Contact <leira@mofongojobs.com>",
      to: "leira.sq@gmail.com",
      cc: email,
      subject,
      html: `${name} ${message}`,
    });

    return NextResponse.json({ status: "success" });
  } catch (error) {
    console.error("api/email ", error);
    return NextResponse.json(
      {
        error,
        status: "error",
        message: "whoops! Something went wrong",
      },
      { status: 500 }
    );
  }
}
