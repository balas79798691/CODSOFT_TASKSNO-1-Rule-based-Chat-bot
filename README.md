# 🤖 Rule-Based Chatbot

A simple and elegant rule-based chatbot built using **Python, Flask, HTML, CSS, and JavaScript**.

The chatbot uses predefined keywords and patterns to identify the user's intent and provide an appropriate response. This project demonstrates the basic concepts of **Natural Language Processing (NLP), pattern matching, intent detection, and conversational flow**.

> **Note:** This project does not use any external AI API or machine-learning model. All responses are generated using predefined rules.

---

## ✨ Features

- 💬 Interactive chatbot interface
- 🎨 Modern and elegant Claude-inspired UI
- 🧠 Rule-based response system
- 🔎 Keyword and phrase matching
- 🏷️ Basic intent detection
- ⌨️ Enter-to-send functionality
- 💡 Suggested questions
- ⏳ Typing indicator
- 🆕 New Chat option
- 📱 Responsive design
- ⚡ Flask backend API
- 🚫 No external AI API required

---

## 🛠️ Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Python
- Flask

### NLP Concepts

- Text normalization
- Keyword matching
- Pattern matching
- Intent detection
- Predefined responses
- Fallback responses

---

## 📂 Project Structure

```text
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
    └── script.js        ↓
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
