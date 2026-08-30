# CODSOFT_TASKSNO-1-Rule-based-Chat-bot
🤖 Rule-Based Chatbot

A simple and elegant rule-based chatbot built using Python, Flask, HTML, CSS, and JavaScript. The chatbot uses predefined keywords and patterns to identify user intent and return an appropriate response.

Note: This project does not use an AI API or machine-learning model. It demonstrates the basic concepts of Natural Language Processing (NLP), pattern matching, intent detection, and conversational flow.

✨ Features
💬 Interactive chatbot interface
🎨 Clean, modern, Claude-inspired UI
🧠 Rule-based response system
🔎 Keyword and phrase matching
🏷️ Basic intent detection
⌨️ Press Enter to send messages
📝 Shift + Enter for a new line
⏳ Typing indicator
💡 Suggested questions
🆕 New Chat button
📱 Responsive design
⚡ Flask REST API
🚫 No external AI API required


🛠️ Tech Stack
Frontend
HTML5
CSS3
JavaScript
Backend
Python
Flask
NLP Concepts
Text normalization
Keyword matching
Pattern matching
Intent detection
Predefined responses
Fallback responses



📂 Project Structure
rule-based-chatbot/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js

    
🔄 How It Works
The chatbot follows this flow:
User enters a message
        ↓
Frontend (JavaScript)
        ↓
POST request to Flask
        ↓
Text normalization
        ↓
Pattern matching
        ↓
Intent detection
        ↓
Predefined response selected
        ↓
JSON response returned
        ↓
Response displayed in chatbot


🧠 Example
If the user enters:
Hello
The chatbot converts the message to lowercase:
hello
It then checks the predefined rules:
Does "hello" match a greeting pattern?
        ↓
       YES
        ↓
Greeting intent detected
        ↓
"Hello! How can I help you today?"
