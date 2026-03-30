# 👁️ LeetVision
 
> *See your LeetCode clearly. Improve with precision.*
 
LeetVision gives you a crystal clear view of your LeetCode performance — revealing your unique coding strengths, hidden weaknesses, and the exact path to becoming a stronger problem solver.
 
---
 
## 📌 The Problem
 
Most students who grind LeetCode hit a wall — not because they aren't working hard, but because they're working blind.
 
- Solving problems randomly with no direction
- No idea which topics are actually weak
- No structured improvement plan
- No way to track real progress over time
 
**LeetVision solves this.** Enter your username. Get your full performance report in seconds.
 
---
 
## ✨ Features
 
| Feature | Description |
|---|---|
| 🔍 **Profile Analyzer** | Fetch and analyze any LeetCode username instantly |
| 📊 **Visual Dashboard** | Pie charts, bar charts, and topic breakdowns |
| 🧠 **Weakness Detection** | Pinpoints exactly where you're falling behind |
| 🤖 **AI Diagnosis** | Groq AI generates personalized insights |
| 📅 **7-Day Study Plan** | AI-generated plan tailored to your weak spots |
| 📈 **Progress Tracking** | MongoDB stores history so you see growth over time |
 
---
 
## 🏗️ System Architecture
 
```
Frontend (React + Vite)
        ↓
Backend (Node + Express)  →  POST /api/analyze
        ↓
LeetCode GraphQL API  →  Processing Engine  →  Groq AI
        ↓
MongoDB Atlas (history)
```
 
---
 
## 🚀 Getting Started
 
### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free)
- Groq API key — free at [console.groq.com](https://console.groq.com)
 
### Installation
 
```bash
# Clone the repo
git clone https://github.com/yourusername/leetvision.git
cd leetvision
 
# Setup backend
cd backend
npm install
```
 
Create `.env` in `/backend`:
```env
PORT=8001
MONGO_URI=your_mongodb_uri
GROQ_API_KEY=your_groq_key
```
 
```bash
# Run backend
npm run dev
 
# Setup frontend
cd ../frontend
npm install
npm run dev
```
 
Open `http://localhost:5173`
 
---
 
## 📡 API Reference
 
### Analyze User
```http
POST /api/analyze
```
 
**Request:**
```json
{ "username": "leetcode_username" }
```
 
**Response:**
```json
{
  "success": true,
  "stats": { "totalSolved": 142, "easy": 80, "medium": 52, "hard": 10 },
  "topics": {
    "strong": ["Arrays", "Strings"],
    "weak": ["Dynamic Programming", "Graphs"]
  },
  "insights": "You are strong in Arrays but weak in Dynamic Programming...",
  "plan": [
    { "day": 1, "topic": "DP Basics", "problems": ["Climbing Stairs", "House Robber"] }
  ]
}
```
 
---
 
## 🛠️ Tech Stack
 
| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Recharts, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **AI** | Groq API (Llama 3.3 70B) |
| **Data Source** | LeetCode GraphQL API |
| **Deployment** | Vercel + Render |
 
---
 
## 🔮 Roadmap
 
- [x] LeetCode GraphQL integration
- [x] Processing engine
- [x] Groq AI insights
- [x] Dashboard with charts
- [x] 7-day study plan
- [ ] User authentication
- [ ] Compare two profiles
- [ ] Weekly email digest
- [ ] Contest performance analysis
 
---
 
## 🧠 Interview Q&A
 
| Question | Answer |
|---|---|
| How did you map problems to topics? | LeetCode GraphQL returns topic tags per problem — I aggregate and count them |
| How do you detect weak areas? | If topic count < threshold or hard % < 10%, flag as weak |
| Why GraphQL? | LeetCode exposes a public GraphQL endpoint — more flexible than REST |
| How would you scale this? | Redis caching for lookups, rate limiting, queue for heavy analysis |
 
---
