# ✨ Connect the Dots

### How well do you really know your person?

**Connect the Dots** is a real-time, two-player interactive guessing game that turns mutual understanding into a fun and immersive experience. Players answer personal questions about themselves, predict each other's answers, and unlock stars in a hidden constellation with every correct guess.

It's more than a quiz — it's about discovering how well two people know each other.

---

## 🌌 Experience the Game

Connect the Dots brings together interactive gameplay and an immersive celestial universe.

- 🌟 **Real-time Multiplayer:** Create a room and invite another player using a unique room code.
- 💭 **Personal Questions:** Both players answer the same questions about themselves simultaneously.
- 🔮 **Mutual Guessing:** Predict what the other player has answered.
- 🎯 **Live Scoring:** Earn points for every correct prediction.
- ✨ **Hidden Constellation:** Unlock stars with correct guesses and work towards revealing a hidden illustration.
- 🪐 **Immersive 3D Environment:** Explore a celestial-inspired interface with interactive 3D elements and animations.

## 🎮 How to Play

Each question follows three simple stages:

**1. Answer**

Both players receive the same question and independently answer it about themselves. Their answers remain private.

**2. Guess**

Both players simultaneously predict what the other person answered. Guesses remain hidden until both players submit.

**3. Reveal**

Both answers and guesses are revealed together. Correct predictions earn points and unlock stars in the constellation.

Repeat the process question by question and see how well you know each other!

## ⭐ The Constellation Mechanic

Every correct guess brings players one step closer to completing a hidden constellation.

- Correct guess = 1 point and an unlocked star.
- Incorrect guess = 0 points.
- The final illustration is revealed only when the required reveal condition is achieved.

The constellation transforms ordinary scoring into a visual reward, making every correct prediction meaningful.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tooling |
| Three.js | 3D graphics and environments |
| React Three Fiber | Integrating 3D scenes with React |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | UI animations and transitions |
| Supabase | Database and real-time synchronization |
| Lucide React | Interface icons |

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the project

```bash
cd YOUR_REPOSITORY
```

### 3. Install dependencies

```bash
npm install
```

If your project has separate frontend and backend directories, install dependencies in each directory.

### 4. Configure environment variables

Create a `.env` file in the appropriate project directory.

Example frontend configuration:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=your_backend_api_url
```

Configure backend environment variables separately if your project uses a separate backend.

**Important:** Never expose your Supabase service-role key or other private credentials in frontend code or commit them to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 📁 Project Structure

The project follows a modular structure to separate the interface, game logic and backend functionality.

```text
connect-the-dots/
│
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── context/
│   ├── services/
│   ├── 3d/
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

*The structure above is illustrative; adapt it to the actual repository structure.*

## 🔐 Multiplayer & Privacy

The game is designed around synchronized two-player gameplay.

- Both players participate in the same question round.
- Personal answers remain private until the reveal stage.
- Guesses are revealed only after both players submit.
- Game progress and scores are synchronized between players.

## 🎨 Design Philosophy

The visual identity of Connect the Dots is inspired by celestial maps, astronomical observatories and immersive game environments.

The experience combines:
- Deep cosmic backgrounds.
- Glowing celestial objects.
- Interactive 3D elements.
- Smooth transitions and animations.
- An atmospheric constellation-based visual system.

## ☁️ Deployment

The application can be deployed using [Vercel](https://vercel.com/).

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Set the correct build and output configuration.
5. Deploy the application.

Ensure the backend and Supabase configuration are also deployed and accessible.

## 💡 Our Vision

We wanted to build something beyond a conventional quiz application.

Connect the Dots combines technology, social interaction and visual storytelling to create an experience where every question reveals something, every correct guess builds a connection, and every completed game tells its own little story.

**Because sometimes, getting closer to someone is just about connecting the dots.**

---

### Built with ❤️ for a hackathon

If you enjoyed the concept, consider giving the repository a ⭐ on GitHub!
