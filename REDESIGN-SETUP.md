# הפעלת תצוגת העיצוב החדש

## מבנה

- האתר הציבורי נטען מ-redesign/index.html דרך Cloudflare Worker.
- ממשק הניהול נמצא ב-/admin/ ומשתמש באותו Worker ובאותו מאגר נתונים.
- המוצרים וההמלצות נטענים מ-D1 דרך /api/products ו-/api/testimonials.
- בקשות הזמנה מועברות ל-Google Apps Script דרך /api/orders, רק כאשר ORDERS_SCRIPT_URL מוגדר בסביבת ה-Preview.
- תמונות שמועלות דרך הטפסים או ממשק הניהול נשמרות ב-R2, רק כאשר UPLOAD_SIGNING_SECRET מוגדר בסביבת ה-Preview.

## משאבי Cloudflare

הגדרות Wrangler כוללות את משאבי סביבת הבדיקה:
- D1: wanderwood-staging
- R2: wanderwood-staging-assets
- Worker: wanderwood
- קובצי האתר: התיקייה redesign/

ענף visual-redesign משתמש ב-Workers Preview עם הפקודה npx wrangler preview. קובצי האתר מוגשים מתיקיית redesign/.
בלוק previews ב-wrangler.jsonc מגדיר במפורש את חיבורי D1 ו-R2 של ה-Preview. הם מצביעים על משאבי staging, ולא על מאגר הייצור.

## סודות והרשאות

חשוב: Workers Previews אינם יורשים אוטומטית את הסודות של סביבת הייצור. יש להגדיר סודות בנפרד ב-Preview Base או ב-Preview המסוים.

סודות נדרשים:
- UPLOAD_SIGNING_SECRET — מפתח חתימה לקישורי תמונות פרטיים.
- ADMIN_PASSWORD — סיסמת מנהל בת 8 תווים בדיוק, בהתאם לבדיקת האימות הקיימת בקוד.
- ORDERS_SCRIPT_URL — כתובת שירות ההזמנות. אין לחבר את כתובת הייצור ל-Preview ציבורי לפני שמחליטים במפורש לאפשר שליחת הזמנות אמיתיות ממנו.

נכון לעדכון האחרון, סביבת ה-Preview של visual-redesign אינה מכילה משתני סביבה או סודות. לכן טעינת מוצרים והמלצות יכולה לפעול, אך העלאת תמונות, כניסת מנהל ושליחת הזמנות עדיין דורשות הגדרת סודות מתאימים.

יש להגדיר סודות דרך Cloudflare Dashboard או פקודות Wrangler המתאימות ל-Preview Base. אין לשמור סיסמאות או מפתחות בקובצי המאגר.

## בדיקות קבלה

1. לפתוח את כתובת ה-Preview ולוודא שהמוצרים וההמלצות נטענים.
2. להגדיר ADMIN_PASSWORD בסביבת ה-Preview, להיכנס ל-/admin/ ולבדוק פעולות ניהול.
3. להגדיר UPLOAD_SIGNING_SECRET ולבדוק העלאת תמונה.
4. להגדיר נקודת קצה ייעודית לבדיקה להזמנות, או לאשר במפורש חיבור לשירות ההזמנות החי. אין לבצע בדיקת הזמנה מול שירות חי ללא אישור.
5. לבדוק מחשב וטלפון.

כתובת Preview: https://visual-redesign-wanderwood.wonderwoodprops.workers.dev/
כתובת ניהול: https://visual-redesign-wanderwood.wonderwoodprops.workers.dev/admin/

כתובות Preview ציבוריות כברירת מחדל. יש להפעיל Cloudflare Access אם נדרשת הגבלת גישה.