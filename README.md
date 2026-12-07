# GAMING HUB – שלב 1

## מצב הבדיקות
- נבדק: ה-SQL וה-RLS מול PostgreSQL 16 מקומי עם חיקוי של Supabase, ולוגיקת האימות והתרגום.
- נבדק ב-GitHub Actions (‏7.12.2026): ‏`npm install`, ‏`npm test`, ‏`npm run typecheck`, ‏`npm run build`.
- **לא נבדק:** הרצה בדפדפן וחיבור לפרויקט Supabase אמיתי.

## 1. Supabase
1. יוצרים פרויקט חדש.
2. ב-SQL Editor מריצים את `supabase/migrations/0001_phase1.sql` (לא את `supabase/tests/`).
3. Authentication → Providers → Email: משאירים "Confirm email" דלוק.
4. Authentication → URL Configuration: ‏Site URL = כתובת האתר. ב-Redirect URLs מוסיפים `http://localhost:3000/**` ו-`https://YOUR-DOMAIN/**`.
5. מומלץ, כדי שקישור האימות יעבוד גם ממכשיר אחר, לעדכן את תבניות המייל:
   - Confirm signup: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email`
   - Reset password: `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery`
6. לפני השקה מגדירים SMTP משלכם. שירות המייל המובנה מוגבל מאוד.

## 2. משתני סביבה
| משתנה | תיאור |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | כתובת הפרויקט |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | מפתח anon או publishable |
| `NEXT_PUBLIC_SITE_URL` | כתובת האתר, לקישורים במייל |
| `SUPABASE_SERVICE_ROLE_KEY` | לא בשימוש בשלב 1. סודי, בצד השרת בלבד |

## 3. הרצה מקומית (Node 20.9 ומעלה)
    cp .env.example .env.local
    npm install
    npm test
    npm run typecheck
    npm run build
    npm run dev

אחרי ההתקנה הראשונה שומרים ב-Git את `package-lock.json`.

## 4. GitHub ו-Vercel
1. מעלים את התיקייה לריפו חדש. `.env.local` מוחרג אוטומטית.
2. ב-Vercel: ‏New Project → בוחרים את הריפו.
3. מוסיפים את משתני הסביבה ועושים Deploy.

## 5. מנהל ראשון (ב-SQL Editor בלבד)
    update public.user_roles set role = 'admin'
    where user_id = (select id from auth.users where email = 'YOU@example.com');

## פתוח לפני השקה
- הגבלת קצב: כרגע רק זו המובנית של Supabase Auth.
- מדיניות פרטיות, תנאי שימוש והנחיות קהילה (כולל טיפול בקטינים) דורשים בדיקה משפטית.
- Next.js פרסמה שעדכון אבטחה יוצא ב-15.12.2026. אחריו מעדכנים: `npm install next@latest`.
