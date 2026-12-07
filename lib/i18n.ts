export type Locale = "he" | "en";

const he = {
  tagline: "הבית של הגיימרים בישראל",
  home: "בית", profile: "הפרופיל שלי", editProfile: "עריכת פרופיל", settings: "הגדרות", logout: "התנתקות",
  login: "התחברות", register: "הרשמה", forgot: "שכחתי סיסמה", resetTitle: "בחירת סיסמה חדשה",
  email: "אימייל", password: "סיסמה", newPassword: "סיסמה חדשה", passwordHint: "לפחות 8 תווים, כולל אות וספרה",
  sendLink: "שלחו לי קישור", haveAccount: "כבר יש לכם חשבון?", noAccount: "עוד אין לכם חשבון?",
  onboarding: "בואו נבנה את הפרופיל", username: "שם משתמש", usernameHint: "3–20 תווים: אותיות באנגלית, ספרות וקו תחתון",
  displayName: "שם תצוגה", bio: "קצת עליי", avatar: "תמונת פרופיל", cover: "תמונת נושא",
  games: "משחקים אהובים", platforms: "פלטפורמות", country: "מדינה (לא חובה)", noCountry: "לא לציין",
  save: "שמירה", finish: "סיום הרשמה", uploading: "מעלה…", pleaseWait: "רגע…",
  welcome: "ברוכים הבאים", newGamers: "גיימרים חדשים", noGamers: "עדיין אין גיימרים נוספים.",
  language: "שפה", joined: "הצטרפות",
  notFound: "העמוד לא נמצא", somethingWrong: "משהו השתבש", retry: "נסו שוב",
  err_email: "כתובת אימייל לא תקינה", err_password: "הסיסמה חלשה מדי", err_credentials: "אימייל או סיסמה שגויים",
  err_username: "שם המשתמש לא תקין או שמור", err_taken: "שם המשתמש תפוס", err_displayName: "שם התצוגה ארוך מדי",
  err_bio: "התיאור ארוך מדי", err_choices: "בחירה לא תקינה", err_country: "מדינה לא תקינה",
  err_file: "קובץ לא תקין. JPG, PNG או WebP בלבד, בגודל המותר", err_rate: "יותר מדי ניסיונות. נסו שוב בעוד כמה דקות",
  err_generic: "הפעולה נכשלה. נסו שוב", err_link: "הקישור לא תקף או שפג תוקפו",
  ok_checkEmail: "אם הפרטים תקינים, שלחנו אליכם אימייל. בדקו את תיבת הדואר.", ok_saved: "נשמר",
};

export type Dict = typeof he;

const en: Dict = {
  tagline: "The home of gamers in Israel",
  home: "Home", profile: "My profile", editProfile: "Edit profile", settings: "Settings", logout: "Log out",
  login: "Log in", register: "Sign up", forgot: "Forgot password", resetTitle: "Choose a new password",
  email: "Email", password: "Password", newPassword: "New password", passwordHint: "At least 8 characters, with a letter and a digit",
  sendLink: "Send me a link", haveAccount: "Already have an account?", noAccount: "No account yet?",
  onboarding: "Let's build your profile", username: "Username", usernameHint: "3–20 characters: a–z, digits, underscore",
  displayName: "Display name", bio: "Bio", avatar: "Profile picture", cover: "Cover image",
  games: "Favorite games", platforms: "Platforms", country: "Country (optional)", noCountry: "Prefer not to say",
  save: "Save", finish: "Complete registration", uploading: "Uploading…", pleaseWait: "One moment…",
  welcome: "Welcome", newGamers: "New gamers", noGamers: "No other gamers yet.",
  language: "Language", joined: "Joined",
  notFound: "Page not found", somethingWrong: "Something went wrong", retry: "Try again",
  err_email: "Invalid email address", err_password: "Password is too weak", err_credentials: "Wrong email or password",
  err_username: "Username is invalid or reserved", err_taken: "Username is taken", err_displayName: "Display name is too long",
  err_bio: "Bio is too long", err_choices: "Invalid selection", err_country: "Invalid country",
  err_file: "Invalid file. JPG, PNG or WebP within the size limit", err_rate: "Too many attempts. Try again in a few minutes",
  err_generic: "That didn't work. Please try again", err_link: "The link is invalid or expired",
  ok_checkEmail: "If the details are valid, we sent you an email. Check your inbox.", ok_saved: "Saved",
};

export const dictionaries: Record<Locale, Dict> = { he, en };
export const dirOf = (locale: Locale) => (locale === "he" ? "rtl" : "ltr");
