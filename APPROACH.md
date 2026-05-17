\*\* Approach



I built the project as a full-stack layout editing tool with a React frontend and an Express backend. The layout is stored as JSON, and every chat command updates that JSON state. The updated JSON is then shown in the UI along with a simple wireframe preview.



The frontend is divided into small components such as the chat window, message bubble, chat input, JSON viewer, and wireframe preview. The main state logic is kept inside a custom hook so the UI remains simple.



On the backend, I separated the API route, layout transformation logic, validation, prompt, and LLM service. Common layout edits like resizing the artboard, moving the headline, centering the product, and adjusting the badge are handled with deterministic functions. This makes the app reliable for repeated demo commands.



The LLM service layer is kept separate so the app can support more open-ended natural language instructions using Gemini or another model. If the model quota is unavailable, the rule-based transforms still allow the main assignment flow to work.



This hybrid approach keeps the project practical: fixed layout operations are handled safely with code, while the LLM layer can be used for flexible instructions later.

