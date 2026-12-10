# বাংলা টাইপিং মাস্টার

বিজয় বায়ান্ন ও ইউনিকোড সাপোর্টসহ বাংলা টাইপিং শেখার ওয়েবসাইট।

- অক্ষর পরিচিতি (অ–ঁ), কিবোর্ড ও আঙুল গাইডসহ
- Bijoy Classic + Sutonny MJ (ANSI), Bijoy-to-Unicode এবং Unicode/Avro—তিন অনুশীলন মোড
- ANSI মোডে শেখা, বেলুন গেম ও টাইপিং পরীক্ষার যাচাইয়ের জন্য Bijoy লেখা Unicode-এ রূপান্তরিত হয়
- Classic + Sutonny মোডে কীবোর্ডে ইংরেজি কী-কোডের সঙ্গে ছোট বাংলা অক্ষরও দেখায়
- 🎈 বেলুন গেম
- ⏱ সময় ও সহজ/মধ্যম/কঠিন স্তর বেছে টাইপিং পরীক্ষা
- Unicode ফন্ট সিলেক্টর এবং ANSI ফন্ট সতর্কতা
- ANSI অনুশীলনের জন্য Sutonny MJ/TonnyBanglaMJ ডিভাইসে ইনস্টল থাকা দরকার; ANSI মোড শুধু টাইপের ঘরে প্রয়োগ হয়
- ANSI যাচাইয়ের জন্য `assets/bijoy-ansi-converter.js` ফাইলটি `index.html`-এর পাশের `assets` ফোল্ডারে রাখতে হবে
- Bijoy ANSI যাচাইয়ের কনভার্টারটি Naim Howlader-এর MIT-licensed `bijoy-unicode-converter`-এর mapping থেকে অভিযোজিত; attribution ও license: `assets/BIJOY-CONVERTER-NOTICE.txt`
- স্বাগত পৃষ্ঠার পর টাইপিং জোন বা কুইজ বেছে নেওয়ার পাতা দেখায়
- কুইজ `quiz.html`-এ চলে; অফলাইন সাপোর্টের জন্য `quiz-sw.js` একই ফোল্ডারে রাখুন
- PDF কুইজ তৈরির সময় প্রতিটি প্রশ্ন বা তালিকার স্বতন্ত্র এন্ট্রি থেকে প্রশ্ন তৈরি হয়; স্টুডেন্টরা পরীক্ষার আগে প্রশ্নের সংখ্যা বেছে নিতে পারে
- কুইজ পরীক্ষায় প্রতিটি ভুল উত্তরে ০.৫ নম্বর কাটা হয়; উত্তর না দিলে কোনো নম্বর যোগ বা বিয়োগ হয় না
- অ্যাডমিন ক্যাটাগরি তৈরি করতে পারেন; স্টুডেন্টরা প্রথমে ক্যাটাগরি, এরপর সেই বিষয়ের টপিক বেছে নিয়ে পরীক্ষার প্রশ্নসংখ্যা ঠিক করতে পারে
- কুইজের admin পাসওয়ার্ড `quiz.html`-এর `ADMIN_PASSWORD`-এ প্রকাশের আগে বদলান। এটি শুধু UI gate—ক্লায়েন্ট-সাইড পাসওয়ার্ড admin access নিরাপদে সীমাবদ্ধ করে না।

## চালানোর নিয়ম
`index.html` ফাইলটি ব্রাউজারে খুললেই চলবে। কোনো ইনস্টলেশন লাগে না।

## GitHub Pages
Repository → Settings → Pages → Branch: `main` / root → Save।

## কুইজ Firebase Rules
`quiz.html`-এ কুইজের জন্য আলাদা `quiz-platform-af846` Firebase Realtime Database সংযুক্ত আছে; bKash-এর ডেটাবেস আলাদা। নতুন ডেটাবেসে Quiz publish/দেখাতে Firebase Console → Realtime Database → Rules-এ নিচের নিয়ম যোগ করতে হবে:

```json
{
  "rules": {
    "quizzes": {
      ".read": true,
      ".write": true
    }
  }
}
```

অ্যাডমিনের ক্যাটাগরিগুলো `quizzes/_categories`-এ থাকে, তাই উপরের `quizzes` permission-ই ক্যাটাগরির জন্যও প্রযোজ্য। এই উদাহরণে যে কেউ কুইজ ও ক্যাটাগরি যোগ, সম্পাদনা বা মুছতে পারে; এটি শুধু সাময়িক পরীক্ষার জন্য। পাবলিক ব্যবহারের আগে Firebase Authentication বা backend দিয়ে write access সুরক্ষিত করুন।
