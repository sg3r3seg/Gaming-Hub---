# ארכיטקטורה

## שכבות
- **דפים** (`app/`): ‏Server Components. דפים מוגנים נבדקים ב-`requireUser()`, בדף עצמו או ב-layout.
- **פעולות** (`app/actions.ts`): אימות קלט בשרת. לא סומכים על מזהה או תפקיד מהדפדפן.
- **`proxy.ts`**: רענון סשן והפניית אורחים להתחברות.
- **מסד הנתונים**: ‏RLS, הרשאות עמודה ו-constraints. זו שכבת ההגנה האחרונה.
- **קבצים**: העלאה ישירה לתיקייה `{user_id}/`. ה-bucket אוכף סוג וגודל.

## מערכת עיצוב (`app/globals.css`)
| טוקן | ערך |
|---|---|
| bg / surface / raised | `#07070b` / `#111119` / `#1a1a26` |
| neon / electric | `#a855f7` / `#3b82f6` |
| פונט | Heebo (עברית ולטינית) |

רכיבים: `card`, `input`, `btn`, `btn-ghost`, `chip`, `brand`.
RTL: משתמשים רק במחלקות לוגיות (`ms-`, `start-`, `border-e`).

## שלבים
| שלב | תוכן | טבלאות |
|---|---|---|
| 1 | הרשמה, פרופילים, ניווט | profiles, user_roles |
| 2 | פיד, לייקים, תגובות, עוקבים | posts, post_likes, comments, follows, saved_posts |
| 3 | סטוריז, קליפים, קהילות | stories, story_views, clips, communities, community_members, community_posts |
| 4 | הודעות, התראות, Duo | conversations, conversation_members, messages, notifications, player_invitations, blocks, reports |
| 5 | טורנירים, XP, חדשות | tournaments, tournament_participants, achievements, user_achievements, user_xp, news |
| 6 | אדמין, אבטחה, ביצועים, השקה | moderation_logs |

כל שלב מוסיף קובץ migration משלו, עם RLS לכל טבלה ובדיקות.
חסימה ודיווח צריכים להגיע לפני פתיחת תוכן לקהל, ולכן כדאי להקדים אותם לשלב 2.
