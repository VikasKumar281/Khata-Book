# 🚜 Khata Book — Full Stack Website

React.js + Node.js + Express + MongoDB se bana hua daily data tracker.

## 📁 Folder Structure

```
jcb-app/
├── backend/      → Node.js + Express + MongoDB API
└── frontend/     → React.js (Vite) website
```

## ✨ Features
- Login/Register (JWT security) — sirf aap aur dost data dekh/add kar sakte hain
- Navbar: **Home, JCB Profit, JCB Investment, Labour Investment, Work Timing**
- Har section me roz Date + Amount + Note daal kar entry add kar sakte hain
- Entry edit/delete kar sakte hain
- Home page par colorful dashboard — total summary, bar chart, pie chart, recent entries

---

## 🛠️ Setup Karne Ke Steps

### Step 1: MongoDB ready karein
Do options hain:
1. **MongoDB Atlas** (free, online) — https://www.mongodb.com/cloud/atlas par account banayein, ek free cluster banayein, aur connection string (URI) copy karein.
2. **Local MongoDB** — apne computer me MongoDB install karein, default URI: `mongodb://127.0.0.1:27017/jcb_tracker`

### Step 2: Backend run karein

```bash
cd backend
npm install
cp .env.example .env
```

`.env` file kholiye aur apna MongoDB URI daaliye:
```
MONGO_URI=apna_mongodb_connection_string_yahan_daalein
JWT_SECRET=koi_bhi_random_secret_text
PORT=5000
```

Phir backend start karein:
```bash
npm run dev
```
Agar sab sahi hai to terminal me dikhega: `MongoDB se connection ho gaya ✅`

### Step 3: Frontend run karein (naya terminal kholiye)

```bash
cd frontend
npm install
npm run dev
```

Browser me kholiye: **http://localhost:3000**

### Step 4: Account banayein
1. Login page par "Naya account banayein" par click karein
2. Apna aur apne dost ke liye username/password set karein (2 alag accounts bana sakte hain)
3. Login kar ke data add karna shuru karein 🎉

---

## 🌐 Online Deploy Karna Ho To
- **Backend**: Render.com ya Railway.app (free tier available)
- **Frontend**: Vercel.com ya Netlify.com (free tier available)
- **Database**: MongoDB Atlas (free tier available)

Deploy karte waqt frontend ke `src/api.js` file me `baseURL` ko apne deployed backend URL se replace kar dein.

---

## 📦 Tech Stack
- **Frontend**: React.js, React Router, Axios, Recharts, Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT + bcrypt password hashing
