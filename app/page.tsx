"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handlePhoneInput(e: React.ChangeEvent<HTMLInputElement>) {
    e.target.value = e.target.value.replace(/[^\d+\-\s()]/g, "");
  }

  function handleEmailInput(e: React.ChangeEvent<HTMLInputElement>) {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9@._%+-]/g, "");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const phone = (formData.get("phone") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const message = (formData.get("message") as string)?.trim() ?? "";

    if (!name || !phone || !email) {
      setStatus("error");
      setErrorMessage("נא למלא את כל השדות.");
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("נא להזין כתובת אימייל תקינה.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
      setStatus("error");
      setErrorMessage("נא להזין מספר טלפון תקין (9–15 ספרות).");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message }),
      });
      let data: { error?: string } = {};
      try {
        data = await res.json();
      } catch {
        setStatus("error");
        setErrorMessage(!res.ok ? "שליחת המייל נכשלה. נא לבדוק את הגדרות השרת." : "אירעה שגיאה בעיבוד התשובה.");
        return;
      }

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "שליחת המייל נכשלה.");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("אירעה שגיאה ברשת. נא לבדוק את החיבור ולנסות שוב.");
    }
  }

  return (
    <main>
      <section className="hero">
        <div className="container">
          <h1>אוטומציות ו-AI לעסק שלך</h1>
          <p className="subtitle">
            חוסכים לך זמן וכסף עם פתרונות אוטומציה ובינה מלאכותית מותאמים לצרכים העסקיים שלך.
          </p>
        </div>
      </section>

      <section className="benefits">
        <div className="container">
          <div className="benefit-card">
            <div className="benefit-icon" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <h3>חיסכון בזמן</h3>
            <p>אוטומציה של משימות חוזרות משחררת אותך להתמקד במה שחשוב.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 17l6-6 4 4 8-10" />
                <path d="M20 7v5h-5" />
              </svg>
            </div>
            <h3>הגדלת רווחיות</h3>
            <p>שימוש ב-AI לקבלת החלטות חכמות יותר ולשיפור הביצועים.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </div>
            <h3>שירות מותאם אישית</h3>
            <p>פתרונות שנבנים בהתאם לצרכים הייחודיים של העסק שלך.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="cta-heading">יצירת קשר</h2>
        </div>
      </section>

      <section id="contact-form" className="form-section">
        <div className="container">
          <div className="form-box">
            <h2>השאירו פרטים ונחזור אליכם</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">שם</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="השם המלא"
                  required
                  disabled={status === "sending"}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">טלפון</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="מספר הטלפון"
                  required
                  disabled={status === "sending"}
                  dir="rtl"
                  className="input-rtl"
                  onInput={handlePhoneInput}
                  inputMode="tel"
                  pattern="[\d\s+\-()]{9,}"
                  title="ספרות, רווחים, מקף או סוגריים בלבד"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">אימייל</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="כתובת האימייל"
                  required
                  disabled={status === "sending"}
                  onInput={handleEmailInput}
                  pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                  title="נא להזין כתובת אימייל תקינה"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">הודעה</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="כתבו את הודעתכם..."
                  rows={4}
                  disabled={status === "sending"}
                />
              </div>
              <button type="submit" className="btn" disabled={status === "sending"}>
                {status === "sending" ? "שולח..." : "שליחה"}
              </button>
            </form>
            {status === "success" && (
              <div className="message success">הפרטים נשלחו בהצלחה. נחזור אליכם בהקדם.</div>
            )}
            {status === "error" && errorMessage && (
              <div className="message error">{errorMessage}</div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
