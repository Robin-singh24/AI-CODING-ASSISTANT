🤖 AI Coding Assistant

A full-stack AI Coding Assistant built with Next.js (frontend), Express + MongoDB (backend), and Ollama (AI models).
It allows users to chat with an AI assistant, get coding help, and store conversations.

🚀 Features

💬 Real-time chat with an AI coding assistant

🌐 Full-stack setup (Next.js + Express + MongoDB)

🧠 Powered by Ollama models (CodeLlama, Mistral, etc.)

💾 Stores chat history in MongoDB

🎨 Clean UI with chat bubbles and typing effect

⚡ Hot reload for both frontend & backend

📂 Project Structure
AI-CODING-ASSISTANT/
├── backend/         # Express.js backend (API + MongoDB)
│   ├── server.js
│   ├── models/
│   └── routes/
├── frontend/        # Next.js 15 frontend
│   ├── app/
│   ├── components/
│   └── pages/
├── README.md
└── .gitignore

🛠️ Tech Stack

Frontend: Next.js 15, React, TailwindCSS

Backend: Node.js, Express.js

Database: MongoDB (MongoDB Atlas)

AI Models: Ollama (CodeLlama, Mistral, etc.)

Deployment: Vercel (frontend) + Render/Railway (backend) + MongoDB Atlas

⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/Robin-singh24/AI-CODING-ASSISTANT.git
cd AI-CODING-ASSISTANT

2️⃣ Backend Setup
cd backend
npm install


Create a .env file inside backend/ and add:

MONGO_URI=your-mongodb-uri
PORT=8001
OLLAMA_API_URL=http://localhost:11434/api/generate


Run backend:

npm run dev

3️⃣ Frontend Setup
cd frontend
npm install


Run frontend:

npm run dev


Now visit 👉 http://localhost:3000

🌍 Deployment

Frontend: Deploy on Vercel

Backend: Deploy on Render
 or Railway

Database: Use MongoDB Atlas

📸 Screenshots

(Add screenshots here once deployed)

🤝 Contributing

Pull requests are welcome! For major changes, open an issue first to discuss.

📜 License

MIT License © 2025 Robin Singh
