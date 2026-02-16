# אוטומציה ו AI– עמוד נחיתה

עמוד נחיתה פשוט לעסק אוטומציות ו-AI, עם טופס יצירת קשר ושליחת מייל אוטומטית דרך Resend.

## מה כולל העמוד

- **כותרת ראשית** ותת-כותרת
- **שלושה יתרונות** על השירות
- **כפתור יצירת קשר** (גלילה לטופס)
- **טופס** עם שדות: שם, טלפון, אימייל
- **שליחת מייל אוטומטית** לכתובת שלך לאחר שליחת הטופס (דרך Resend)

## הרצה מקומית

```bash
npm install
cp .env.example .env
# ערוך .env והוסף RESEND_API_KEY, CONTACT_EMAIL ו-RESEND_FROM
npm run dev
```

פתח [http://localhost:3000](http://localhost:3000).

## הגדרת Resend

1. היכנס ל-[resend.com](https://resend.com) וצור חשבון.
2. ב-[API Keys](https://resend.com/api-keys) צור מפתח API.
3. להרצה מקומית: הוסף ל-`.env`:
   - `RESEND_API_KEY=re_xxxx` (המפתח שיצרת)
   - `CONTACT_EMAIL=your@email.com` (לאן לשלוח את הפניות)
   - `RESEND_FROM=onboarding@resend.dev` (לבדיקות אפשר להשאיר כך)
4. לשליחה מכתובת מותאמת – הוסף וודא דומיין ב-[Domains](https://resend.com/domains) והשתמש בו ב-`RESEND_FROM`.

## העלאה ל-GitHub

1. צור ריפו חדש ב-GitHub (ללא README).
2. בתיקיית הפרויקט:

```bash
git init
git add .
git commit -m "Initial commit: landing page + Resend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/project.git
git push -u origin main
```

(החלף `YOUR_USERNAME` ו-`project` בשם המשתמש והריפו שלך.)

## פריסה ב-Vercel

1. היכנס ל-[vercel.com](https://vercel.com) והתחבר עם חשבון GitHub.
2. **Add New** → **Project** ובחר את הריפו של הפרויקט.
3. השאר את ההגדרות ברירת המחדל (Framework: Next.js) ולחץ **Deploy**.
4. אחרי הפריסה: **Settings** → **Environment Variables** והוסף:
   - `RESEND_API_KEY` – המפתח מ-Resend
   - `CONTACT_EMAIL` – המייל לקבלת פניות
   - `RESEND_FROM` – כתובת השולח (למשל `onboarding@resend.dev` או הכתובת מהדומיין שאימתת)
5. בצע **Redeploy** כדי שהמשתנים ייטענו.

אחרי זה האתר יהיה באוויר בכתובת ש-Vercel מספקת (ואפשר לחבר דומיין מותאם בהגדרות).

## אם שליחת המייל נכשלה

- **"שירות המייל לא מוגדר"** – הוסף `RESEND_API_KEY` ב-Vercel (Settings → Environment Variables) או בקובץ `.env` בהרצה מקומית. אחרי שינוי ב-Vercel חובה **Redeploy**.
- **"כתובת לקבלת פניות לא מוגדרת"** – הוסף `CONTACT_EMAIL` באותה צורה.
- **שגיאה על "from" או "recipient" / שליחה נכשלת עם Resend** – כשמשתמשים ב-`RESEND_FROM=onboarding@resend.dev` (מצב בדיקה), Resend מאפשר לשלוח **רק לכתובת המייל של חשבון Resend שלך**. הגדר `CONTACT_EMAIL` לכתובת האימייל שבה נרשמת ל-Resend. לשליחה לכתובות אחרות יש לאמת דומיין ב-Resend ולהשתמש ב-`RESEND_FROM` מהדומיין שאימתת.
- **ב-Resend המפתח מראה "No activity"** – לרוב המפתח לא מוזן באפליקציה. וודא שהמפתח הנכון (העתק את הערך המלא מ-Resend) מופיע ב-`RESEND_API_KEY` ושבצעת Redeploy אחרי הוספת המשתנים.
- **הרצה מקומית** – וודא שקובץ `.env` קיים (העתק מ-`.env.example`) ושהשרת רץ עם `npm run dev`.

## טכנולוגיות

- **Next.js 14** (App Router)
- **React 18**
- **Resend** – שליחת מיילים
- **TypeScript**
