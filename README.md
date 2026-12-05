# VITARA - AI Topic-Based Chatbot

An AI-powered chatbot where users choose a topic (Health & Fitness, Programming or Personal Finance)
and the bot answers only questions from that topic. Built as an internship project.

**Live demo:** https://chatbot-app-delta-rust.vercel.app/chat

## Features
- User signup and login (JWT authentication)
- Topic selection after login: Health & Fitness, Programming, Personal Finance
- Each chat is locked to its topic; off-topic questions are politely refused
- Topic switcher always visible at the top of the chat page
- Real-time chat using Socket.io
- AI-generated responses (Gemini model)
- Chat types: casual, professional and creative tone
- Chat history with search, topic icons and delete
- Star rating and feedback on responses
- Dark and Light theme, customizable chatbot name
- Admin dashboard with usage statistics
- Automatic retry (and optional fallback model) when the AI service is busy

## Tech Stack
- Frontend: Next.js, React, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Real-time: Socket.io
- Authentication: JWT
- AI: Gemini (via the OpenAI SDK)
- Deployment: Vercel (frontend), Render (backend), MongoDB Atlas (database)

## Project Structure
chatbot-app/
- frontend/ (pages, components, styles, utils, services)
- backend/ (routes, models, controllers, middleware, services, config)

## How Topics Work
- Topics are defined in one place: `backend/config/topics.js` (and `frontend/utils/topics.js` for the UI).
- Each topic has its own field, allowed subjects and safety rules.
- The topic is saved with the conversation and cannot be changed after the first message.
- To talk about another topic, the user starts a new chat in that topic.
- Older chats without a topic are treated as Health & Fitness.

## Getting Started
1. Clone the repository:
   git clone https://github.com/ankitas38/chatbot-app.git
2. Start the backend:
   cd backend
   npm install
   npm run dev
3. Start the frontend (in a new terminal):
   cd frontend
   npm install
   npm run dev
4. Open http://localhost:3000 in your browser.

## Environment Variables

Create `backend/.env`:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
OPENAI_API_KEY=your_api_key
AI_BASE_URL=your_ai_provider_base_url
AI_MODEL=your_model_name
AI_FALLBACK_MODEL=optional_backup_model_name
CLIENT_URL=http://localhost:3000

Create `frontend/.env.local`:

NEXT_PUBLIC_API_URL=http://localhost:5000

## API Routes
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create a new account |
| POST | /api/auth/login | Log in |
| GET | /api/auth/me | Get current user profile |
| GET | /api/chat/topics | List available topics |
| POST | /api/chat | Send a message (optional: conversationId, category, topic) |
| PATCH | /api/chat/messages/:id/rate | Rate an AI response |
| GET | /api/conversations | List all chats |
| GET | /api/conversations/:id | Get messages of one chat |
| DELETE | /api/conversations/:id | Delete a chat |
| PUT | /api/users/settings | Update chatbot name and theme |
| GET | /api/admin/stats | Admin statistics |

## Screenshots
![Login](screenshots/login.png)
![Chat](screenshots/chat.png)
![Settings](screenshots/settings.png)
![Admin](screenshots/admin.png)
![Topics](screenshots/topics.png)

## Future Enhancements
- Multilingual support
- Voice input and output
- Image and PDF upload
- More topics
- Google Calendar integration

## Author
ANKITA SINGH