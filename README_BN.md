# CareerBridge AI

এই Project-এ চারটি Feature আছে। আগের Frontend Design এবং UI রাখা হয়েছে।

## Final Implementation

| Feature | Frontend | Backend / REST API | MySQL |
|---|---|---|---|
| Career Discovery | Yes | Yes | Yes |
| Career Recommendation | Yes | Yes | Yes |
| Skill Assessment | Yes | No | Table + Sample Data |
| Skill Gap Analysis | Yes | No | Table + Sample Data |

## Backend ফাইল

- `server.js` - মূল server file।
- `backend/careerDiscovery.js` - Career Discovery-এর API এবং score calculation।
- `backend/careerRecommendation.js` - Career Recommendation-এর API এবং rule-based matching।

দুইটি Feature-এর code আলাদা রাখা হয়েছে, যাতে group member-রা আলাদা অংশ দেখাতে পারে।

## Database

`database/schema.sql` একবার phpMyAdmin থেকে Import করুন। এটি `careerbd` database তৈরি করবে এবং নিচের table রাখবে:

1. `students`
2. `career_discovery`
3. `career_recommendations`
4. `skill_assessments`
5. `skill_gap_analyses`

Skill Assessment এবং Skill Gap Analysis table-এ sample row আছে। এই দুই Feature-এর জন্য কোনো backend route বা API connection নেই।

## Run Project

1. XAMPP-এ Apache এবং MySQL চালু করুন।
2. `database/schema.sql` phpMyAdmin থেকে Import করুন।
3. `.env.example` Copy করে `.env` নামে রাখুন এবং MySQL settings দিন।
4. Project folder-এ Terminal খুলুন।
5. `npm install` চালান।
6. `npm start` চালান।
7. Browser-এ `http://localhost:3000` খুলুন।

## Simple Check

সব JavaScript file-এর syntax check করতে চালান:

`npm run check`

## Academic Fields

- Engineering & Technology
- Medical & Healthcare
- Science
- Business Administration (BBA)
