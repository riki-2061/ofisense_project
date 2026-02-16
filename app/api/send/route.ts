import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "בקשה לא תקינה. נא לשלוח JSON עם שדות: name, phone, email." },
        { status: 400 }
      );
    }

    const { name: rawName, phone: rawPhone, email: rawEmail, message: rawMessage } = body as Record<string, unknown>;
    const name = typeof rawName === "string" ? rawName.trim() : "";
    const phone = typeof rawPhone === "string" ? rawPhone.trim() : String(rawPhone ?? "").trim();
    const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
    const message = typeof rawMessage === "string" ? rawMessage.trim() : String(rawMessage ?? "").trim();

    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: "חסרים שדות חובה: שם, טלפון, אימייל." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_EMAIL?.trim();
    const fromEmail = (process.env.RESEND_FROM || "onboarding@resend.dev").trim();

    if (!apiKey) {
      return NextResponse.json(
        { error: "שירות המייל לא מוגדר. הוסף RESEND_API_KEY במשתני הסביבה (Vercel או .env)." },
        { status: 500 }
      );
    }

    if (!toEmail) {
      return NextResponse.json(
        { error: "כתובת לקבלת פניות לא מוגדרת. הוסף CONTACT_EMAIL במשתני הסביבה." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `פנייה חדשה מאתר Auto_Logic - ${escapeHtml(name)}`,
      html: `
        <h2>פנייה חדשה מטופס האתר</h2>
        <p><strong>שם:</strong> ${escapeHtml(name)}</p>
        <p><strong>טלפון:</strong> ${escapeHtml(phone)}</p>
        <p><strong>אימייל:</strong> ${escapeHtml(email)}</p>
        ${message ? `<p><strong>הודעה:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>` : ""}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      const message =
        typeof (error as { message?: string }).message === "string"
          ? (error as { message: string }).message
          : "שליחת המייל נכשלה.";
      return NextResponse.json(
        { error: message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id ?? null });
  } catch (err) {
    console.error("API send error:", err);
    const message =
      err instanceof Error ? err.message : "אירעה שגיאה בעיבוד הבקשה.";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
}
