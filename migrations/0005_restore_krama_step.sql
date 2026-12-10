-- Restore the KRAMA-STEP item that existed in the legacy products.json
-- but was omitted from the initial D1 seed. Keep this idempotent.
INSERT OR IGNORE INTO products
  (id, slug, name, price, description, images_json, sort_order, is_active, is_available_now, availability_label)
VALUES
  ('p-4', 'krama-step-chair', 'KRAMA-STEP Chair – כיסא צילום דו-מצבי', 600,
   'הכירו את ה-KRAMA-STEP – הגרסה המודולרית ששומרת על הקו העיצובי האהוב ומעלה אותו שלב. זהו אותו "חיבוק" מוכר, עם אפשרות להגבהה ליצירת קומפוזיציות ורסטיליות יותר.
מודולריות מלאה: המערכת כוללת רגליים מגביהות ומגש נשלף. ניתן להשתמש בבסיס כדגם KRAMA הקלאסי, או להפוך אותו לכיסא אוכל גבוה ומרשים בשניות.
ניידות ללא פשרות: למרות המבנה הגבוה, הוא שומר על משקל קל במיוחד, מה שהופך אותו למושלם עבור צלמות שיוצאות לשטח וזקוקות לכלי עבודה אחד שעושה הכל.
מידות: גובה המושב 50 ס"מ | רוחב 30 ס"מ | עומק 21 ס"מ (תואם לכסא האוכל של איקאה)',
   '["https://i.ibb.co/SXYrn80x/f2bda80a-7eb2-4aa7-a234-a3cc61cb0444.png","https://i.ibb.co/JF3G6nBR/a02ce8a9-5a1b-4644-8dcd-3e2cb5405428.png"]',
   4, 1, 0, 'זמין במלאי');
