\*\*Layout Agent



A small full-stack layout editing app. The user can chat with the app and request layout changes like resizing the artboard, moving the headline, centering the product, or adjusting offer badges.



\*\*Tech Stack



\- React

\- Vite

\- Node.js

\- Express

\- Gemini API service layer

\- JSON-based layout state



\*\*Features



\- Chat-based layout editing

\- Live JSON layout preview

\- Wireframe preview

\- Artboard resize support

\- Rule-based layout transforms for common edits

\- LLM service layer for future open-ended layout instructions



\*\*Project Structure



layout-agent/

├── client/

│   ├── src/

│   │   ├── components/

│   │   ├── data/

│   │   ├── hooks/

│   │   ├── utils/

│   │   ├── App.jsx

│   │   └── main.jsx

│   ├── package.json

│   └── vite.config.js

│

├── server/

│   ├── routes/

│   ├── services/

│   ├── prompts/

│   ├── utils/

│   ├── .env

│   ├── index.js

│   └── package.json

│

├── README.md

├── APPROACH.md

└── .gitignore

