const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");

function scrollToBottom() {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}

function addMessage(text, sender, intent = "") {
    const row = document.createElement("div");
    row.className = `message-row ${sender}`;

    const wrapper = document.createElement("div");

    const bubble = document.createElement("div");
    bubble.className = `message ${sender}`;
    bubble.textContent = text; // Safe: never injects user text as HTML.

    wrapper.appendChild(bubble);

    if (sender === "bot" && intent) {
        const meta = document.createElement("div");
        meta.className = "message-meta";
        meta.textContent = `Intent detected: ${intent}`;
        wrapper.appendChild(meta);
    }

    row.appendChild(wrapper);
    chatBox.appendChild(row);
    scrollToBottom();
}

function addTyping() {
    const row = document.createElement("div");
    row.className = "message-row bot";
    row.id = "typingIndicator";

    const bubble = document.createElement("div");
    bubble.className = "message bot";

    const typing = document.createElement("div");
    typing.className = "typing";
    typing.innerHTML = "<span></span><span></span><span></span>";

    bubble.appendChild(typing);
    row.appendChild(bubble);
    chatBox.appendChild(row);
    scrollToBottom();
}

function removeTyping() {
    document.getElementById("typingIndicator")?.remove();
}

async function sendMessage(message) {
    const trimmed = message.trim();

    if (!trimmed || sendBtn.disabled) return;

    addMessage(trimmed, "user");
    input.value = "";
    input.style.height = "auto";
    sendBtn.disabled = true;
    addTyping();

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: trimmed })
        });

        const data = await response.json();

        removeTyping();

        if (!response.ok) {
            addMessage(data.error || "Something went wrong.", "bot", "error");
            return;
        }

        addMessage(data.response, "bot", data.intent);
    } catch (error) {
        removeTyping();
        addMessage(
            "I couldn't reach the Flask server. Make sure you started the app with `python3 app.py` and opened the Flask address, not Live Server.",
            "bot",
            "connection_error"
        );
    } finally {
        sendBtn.disabled = false;
        input.focus();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
});

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
    }
});

input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 130) + "px";
});

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendMessage(button.dataset.message);
    });
});

clearBtn.addEventListener("click", () => {
    chatBox.innerHTML = `
        <div class="welcome">
            <div class="welcome-icon">✦</div>
            <h2>How can I help?</h2>
            <p>Ask me something. I'll match your message against predefined rules and respond.</p>
            <div class="suggestions">
                <button class="suggestion" data-message="Hello!">Say hello</button>
                <button class="suggestion" data-message="What can you do?">What can you do?</button>
                <button class="suggestion" data-message="Explain this project">Explain the project</button>
                <button class="suggestion" data-message="What is your name?">Who are you?</button>
            </div>
        </div>
    `;

    document.querySelectorAll(".suggestion").forEach(button => {
        button.addEventListener("click", () => {
            sendMessage(button.dataset.message);
        });
    });

    input.focus();
});
