# SMART AI BANGLA — নতুন পরিষ্কার Starter ফাইল

এই ZIP-এ Android ফোনে Acode দিয়ে সম্পাদনার জন্য ওয়েব অ্যাপের ফাইল আছে। এটি বাংলা, হিন্দি ও ইংরেজিতে AI chat, লেখা, YouTube script, business help, translation এবং caption-এর prototype।

## ফোল্ডারের ফাইল
- `public/index.html` — অ্যাপের স্ক্রিন ও ব্যবহার
- `server.js` — AI সার্ভার API
- `package.json` — প্রয়োজনীয় প্যাকেজ
- `.env.example` — API key বসানোর নমুনা
- `public/manifest.json`, `public/sw.js` — PWA সেটিংস

## জরুরি কথা
শুধু ZIP extract করে `index.html` খুললে AI উত্তর আসবে না। AI চালাতে `server.js`-সহ Node.js সার্ভার চালু করতে হবে এবং সার্ভারের `.env` ফাইলে নিজের Gemini API key দিতে হবে। API key কখনো `index.html` বা `worker.js`-এ লিখবেন না।

## কম্পিউটারে চালানোর ধাপ
1. Node.js 22+ ইনস্টল করুন।
2. এই ফোল্ডারে terminal খুলে `npm install` চালান।
3. `.env.example`-এর কপি `.env` নামে রাখুন।
4. `.env` ফাইলে `GEMINI_API_KEY=আপনার_নিজস্ব_key` বসান।
5. `npm start` চালান।
6. `http://localhost:3000` খুলুন।
7. সার্ভার ঠিক আছে কি না দেখতে `http://localhost:3000/api/health` খুলুন। `{"ok":true,...}` এলে সার্ভার চলছে।

## Android ফোনে
Acode দিয়ে ফাইল দেখা/সম্পাদনা করা যায়, কিন্তু Acode একা Node.js backend চালায় না। ফোনে AI চালাতে হলে Node.js সমর্থিত hosting-এ `server.js` deploy করতে হবে; তারপর hosting-এর environment variables-এ `GEMINI_API_KEY` বসাতে হবে।

## নিরাপত্তা ও সীমাবদ্ধতা
- API key ব্যক্তিগত রাখুন; কাউকে পাঠাবেন না।
- API ব্যবহারে provider-এর quota/খরচ হতে পারে।
- এটি starter prototype; login, database, payment, admin panel ও public-launch security এখনো নেই।
- এটি নিজে থেকে AI ছবি তৈরি বা ছবি edit করে না; বর্তমান সংস্করণে text-based AI tools রয়েছে।
