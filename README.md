# AI Apps Playground

A full-stack TypeScript playground I built while following an online course on AI-powered applications. The two demos are unrelated exercises that share an interface. I built the review summarizer to practice local model inference and the support chatbot to practice multi-turn conversations with a hosted model.

| Demo | What you can try | Model |
| --- | --- | --- |
| **Reviews** | Read product reviews and star ratings, then click **Summarize** to condense up to 10 recent reviews. The server stores the summary for seven days. | TinyLlama via Ollama |
| **Support Chat** | Ask the WonderWorld theme park assistant about rides, tickets, or planning a visit. Try a follow-up like “Which of those rides are suitable for young kids?” | GPT-4o mini via OpenAI |

## What I practiced

- Using a local model for summarization and a hosted model for multi-turn chat.
- Giving the chatbot park information and instructions through a server-side prompt.
- Building a React interface with loading and error states, and using Prisma to store reviews and reuse summaries.

The [React client](packages/client) uses Vite, Tailwind CSS, and TanStack Query. The [Express server](packages/server) runs with Bun and uses Prisma with MySQL for product data.

## Run locally

You'll need Bun, a running MySQL instance, Ollama, and an OpenAI API key for chat.

1. Clone the repo and install dependencies.

   ```sh
   git clone https://github.com/GiulioG27/AI-apps.git
   cd AI-apps
   bun install
   ```

2. Create an empty local MySQL database called `ai_apps`. Copy [`packages/server/.env.example`](packages/server/.env.example) to `packages/server/.env` and set your values.

   ```dotenv
   DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/ai_apps"
   OPENAI_API_KEY="your-openai-api-key"
   ```

   If your local MySQL setup reports `ER_CANNOT_RETRIEVE_RSA_KEY`, append `?allowPublicKeyRetrieval=true` to the example database URL.

3. Apply the migrations and generate the Prisma client.

   ```sh
   cd packages/server
   bunx --bun prisma migrate deploy
   bunx --bun prisma generate
   cd ../..
   ```

4. Run this SQL once in the new database. The Reviews tab displays product ID `3`.

   ```sql
   INSERT INTO products (id, name, price)
   VALUES (3, 'Travel Mug', 24.99);

   INSERT INTO reviews (author, rating, content, productId)
   VALUES
     ('Sam', 5, 'Keeps my coffee hot all morning and fits in my cup holder.', 3),
     ('Alex', 3, 'Easy to clean, but the lid leaked when I put it in my bag.', 3);
   ```

5. With Ollama running, download TinyLlama and start the app from the repository root.

   ```sh
   ollama pull tinyllama
   bun run dev
   ```

Open [`localhost:5173`](http://localhost:5173) and choose **Reviews** or **Support Chat**. The API runs on port `3000`.
