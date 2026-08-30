# Rule-Based Chatbot

A beginner-friendly full-stack chatbot that uses predefined patterns and rules instead of an AI API.

## Tech stack

- Python
- Flask
- HTML
- CSS
- JavaScript
- Basic NLP/text normalization
- Keyword and phrase matching

## Project flow

Browser UI
→ JavaScript `fetch()`
→ Flask `/api/chat`
→ text normalization
→ rule matching
→ intent detection
→ predefined response
→ JSON response
→ chatbot UI

## Run on macOS

### 1. Open the project in VS Code

Open the `rule-based-chatbot` folder.

### 2. Open VS Code Terminal

Use **Terminal → New Terminal**.

### 3. Check Python

```bash
python3 --version
```

### 4. Create a virtual environment

```bash
python3 -m venv venv
```

### 5. Activate it

```bash
source venv/bin/activate
```

Your terminal should now show `(venv)`.

### 6. Install dependencies

```bash
pip install -r requirements.txt
```

### 7. Start Flask

```bash
python3 app.py
```

You should see:

```text
Running on http://127.0.0.1:5000
```

### 8. Open the website

Open this exact address in your browser:

http://127.0.0.1:5000

## IMPORTANT

Do **not** use VS Code Live Server for this project.

Live Server can display the HTML/CSS/JavaScript, but it does not run the Python Flask backend. Therefore `/api/chat` will not work when the page is opened through Live Server.

Always start Flask with:

```bash
python3 app.py
```

and open:

```text
http://127.0.0.1:5000
```

## If port 5000 is busy

Stop the old Flask process with `Ctrl + C`.

Then run:

```bash
lsof -i :5000
```

If another process is using it, close that process or change the port in `app.py`.

## Stop the server

In the VS Code terminal press:

```text
Ctrl + C
```

## Add new rules

Open `app.py` and add another intent inside `RULES`.

Example:

```python
"college": {
    "patterns": ["college", "university", "campus"],
    "responses": [
        "I can answer basic predefined questions about a college."
    ]
}
```
