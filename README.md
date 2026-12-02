# SkinSync — Smart Skincare Website

SkinSync is a responsive skincare website prototype with a soft pink-and-beige design. It helps visitors explore skincare products, learn about routines, take a skin quiz, read customer reviews, and try an AI skincare assistant.

## Features
- Responsive homepage and navigation
- Register and sign-in screens (demo UI)
- Skin quiz with a sample personalized result
- Morning and evening routine planner
- Product catalogue with SkinSync-branded product artwork
- Customer ratings and comments page
- AI assistant interface (demo UI)
- Progress tracker (demo UI)

## Tech stack
- Next.js 15, React 19
- CSS
- Supabase PostgreSQL (backend integration scaffold)
- OpenAI API (server-side integration scaffold)

## Run locally
1. Install Node.js 20 or later.
2. Extract this ZIP and open the `SkinSync` folder in VS Code.
3. In a terminal, run `npm install`.
4. Copy `.env.example` to `.env.local` and fill in your keys if you plan to connect the backend.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Important
This ZIP contains a working front-end prototype. The login, quiz result, chat, routine and progress interactions currently use demo/sample data in the browser. They are not connected to a live database or AI until the Supabase schema and server credentials are configured and the API integration is completed. Never put secret keys in browser-side code.

## Upload to GitHub
1. Extract the ZIP.
2. Open your GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload the contents inside the `SkinSync` folder (not the ZIP itself).
5. Commit the files to the `main` branch.

## Deploy
Import the GitHub repository into Vercel. Add environment variables from `.env.example` in Vercel project settings before enabling server-side integrations.