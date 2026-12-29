# AI-LOG

## 1. AI Tool and Model Used

- Tool: Ollama
- Model: Qwen2.5-Coder 7B
- Hugging Face: https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct
- Additional assistance: ChatGPT for guidance,
  debugging and code corrections.

## 2. Most Helpful Prompt

Your previous plan takes 10 weeks. I have limited time to complete this challenge. Please simplify the Open-Source Contribution Tracker into a small working website that a beginner can complete in one or two days. Avoid unnecessary complexity. Suggest the minimum essential features, required files and implementation steps. Explain everything in simple language. Do not generate code yet.

This prompt is the most important because it forces the AI to keep things simple so you actually finish. By setting a 1–2 day limit and asking for beginner-friendly tools with no code yet, you stop the AI from overwhelming you with complex features and instead get a clear, manageable blueprint you can easily build.

## 3. Mistakes Made by AI

Error: Cannot read properties of undefined (reading '0').
Cause: The AI-generated code tried to access commits[0] when the GitHub API response did not contain a commits array.

This is a great debugging example because it shows how to find and fix a crash in AI-generated code. By checking the browser console (Ctrl + Shift + J), you found that the AI wrongly assumed every GitHub update has a list of commits (commits[0]), and you fixed it by switching to a safer backup (event.payload.head) so your contributions could load without breaking.
## 4. Important Decision Made by Me

- Selected the GitHub Contribution Tracker from five suggested project ideas.
- Decided to keep the project simple using HTML, CSS and JavaScript.
- Chose a green-and-white colour combination instead of dark mode.
- Decided to fix the latest version rather than revert to the previous version.
- Prioritized essential functionality over additional features because of limited time.