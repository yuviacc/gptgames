# GPTGames 

An interactive, game-based AI chatbot web application built for fast, engaging text adventures and conversational gameplay.

 **Live Demo:** [gptgames.vercel.app](https://vercel.app)

---

##  Features
* **Game-Based AI Conversations:** Interactive storytelling, trivia, and prompt-driven mini-games powered by AI.
* **Lightweight Frontend:** Fast, responsive single-page interface built with clean HTML, CSS, and JavaScript.
* **Serverless API Backend:** Uses serverless functions inside `/api` to securely handle AI requests without exposing API keys on the client side.
* **Instant Deployment:** Configured for seamless hosting on Vercel.

---

##  Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (`index.html`)
* **Backend:** Serverless Functions (`/api`)
* **Hosting:** Vercel

---

##  Getting Started

### Prerequisites
* A modern web browser
* [Node.js](https://nodejs.org) and the [Vercel CLI](https://vercel.com) (for local serverless API testing)
* An AI provider API key (configured via environment variables)

### Run Locally
1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd gptgames
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory and add your API key (matching the variable name used inside your `/api` handler):
   ```env
   API_KEY=your_api_key_here
   ```

3. **Start the local development server:**
   ```bash
   vercel dev
   ```
   Open the local URL shown in your terminal to test the chatbot.

---

##  Contributing
Contributions, bug reports, and new game-mode ideas are welcome! Feel free to fork this repository and submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/new-game-mode`)
3. Commit your changes (`git commit -m "Add new game mode"`)
4. Push to the branch (`git push origin feature/new-game-mode`)
5. Open a Pull Request

---

## 📄 License
This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
