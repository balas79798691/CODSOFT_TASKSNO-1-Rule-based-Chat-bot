from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Predefined intents and responses
RULES = {
    "greeting": {
        "patterns": ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
        "responses": [
            "Hello! How can I help you today?",
            "Hi there! What would you like to know?",
            "Hey! I'm ready to chat."
        ]
    },
    "how_are_you": {
        "patterns": ["how are you", "how are you doing", "how is it going", "how do you feel"],
        "responses": [
            "I'm doing great! Thanks for asking.",
            "I'm ready and running smoothly. What can I help you with?"
        ]
    },
    "name": {
        "patterns": ["your name", "who are you", "what are you"],
        "responses": [
            "I'm a rule-based chatbot built with Python and Flask.",
            "I'm a simple NLP chatbot that uses predefined rules to understand messages."
        ]
    },
    "capabilities": {
        "patterns": ["what can you do", "help me", "what do you do", "your capabilities"],
        "responses": [
            "I can respond to greetings, answer basic questions, and demonstrate rule-based NLP.",
            "I match your message against predefined patterns and return an appropriate response."
        ]
    },
    "thanks": {
        "patterns": ["thank you", "thanks", "thank", "thx"],
        "responses": [
            "You're welcome!",
            "Happy to help!",
            "Anytime!"
        ]
    },
    "time": {
        "patterns": ["what time is it", "current time", "tell me the time"],
        "responses": [
            "I don't have a live clock in this demo, but you can check the time on your device."
        ]
    },
    "project": {
        "patterns": ["what is this project", "about this project", "explain this project", "how does this work"],
        "responses": [
            "This is a rule-based chatbot. It normalizes your text, checks it against predefined patterns, identifies an intent, and returns a predefined response."
        ]
    },
    "goodbye": {
        "patterns": ["bye", "goodbye", "see you", "see you later", "exit", "quit"],
        "responses": [
            "Goodbye! Have a great day!",
            "See you later!"
        ]
    }
}

def normalize(text):
    return " ".join(text.lower().strip().split())

def get_response(message):
    message = normalize(message)

    if not message:
        return {
            "response": "Please type a message and I'll do my best to help.",
            "intent": "empty"
        }

    # Exact phrase/substring matching.
    for intent, data in RULES.items():
        for pattern in data["patterns"]:
            if pattern in message:
                import random
                return {
                    "response": random.choice(data["responses"]),
                    "intent": intent
                }

    return {
        "response": "I'm not sure how to respond to that yet. Try asking about the project, saying hello, or asking what I can do.",
        "intent": "fallback"
    }

@app.route("/")
def index():
    return render_template("index.html")

@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "")

    if not isinstance(message, str):
        return jsonify({"error": "Message must be text."}), 400

    if len(message) > 500:
        return jsonify({"error": "Please keep your message under 500 characters."}), 400

    result = get_response(message)
    return jsonify(result)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
