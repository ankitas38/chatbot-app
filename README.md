# VITARA - AI Health Chatbot

An AI-powered chatbot that answers questions about Health, Fitness and Diet.
Built as an internship project.

**Live demo:** https://chatbot-app-delta-rust.vercel.app/chat

## Features
- User signup and login (JWT authentication)
- Real-time chat using Socket.io
- AI-generated responses (Gemini model)
- Chat history with search and delete
- Star rating and feedback on responses
- Dark and Light theme, customizable chatbot name
- Admin dashboard with usage statistics
- The bot answers only Health, Fitness and Diet questions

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
CLIENT_URL=http://localhost:3000
BOT_FIELD=Health, Fitness, Gym and Diet
BOT_REFUSAL=This is outside my field. Please ask a Health, Fitness or Diet related question.

Create `frontend/.env.local`:

NEXT_PUBLIC_API_URL=http://localhost:5000

## API Routes
| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create a new account |
| POST | /api/auth/login | Log in |
| GET | /api/auth/me | Get current user profile |
| POST | /api/chat | Send a message to the AI |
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

## Future Enhancements
- Multilingual support
- Voice input and output
- Image and PDF upload
- Google Calendar integration

## Author
ANKITA SINGH