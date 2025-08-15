// Chatbot toggle functionality
document.getElementById("chatbot-toggle").addEventListener("click", function () {
    const chatbotBox = document.getElementById("chatbot-box");
    chatbotBox.classList.toggle("hidden");
});

// Send message functionality
document.getElementById("send-button").addEventListener("click", function () {
    const userInput = document.getElementById("user-input");
    const userMessage = userInput.value.trim();

    if (userMessage) {
        displayMessage(userMessage, "user");
        getBotResponse(userMessage);
        userInput.value = "";
    }
});

// Display message in chatbox
function displayMessage(message, sender) {
    const messageContainer = document.createElement("p");
    messageContainer.classList.add(sender === "bot" ? "bot-message" : "user-message");
    messageContainer.textContent = message;
    document.getElementById("chatbot-messages").appendChild(messageContainer);
}

// Get bot response
function getBotResponse(message) {
    let response;

    // Simple responses for demo purposes
    if (message.toLowerCase().includes("temple")) {
        response = "The Meenakshi Temple is a must-visit spot known for its stunning architecture!";
    } else if (message.toLowerCase().includes("hotel")) {
        response = "For nearby hotels, we recommend Hotel Heritage or Madurai Residency.";
    } else if (message.toLowerCase().includes("shopping")) {
        response = "You can explore Madurai Mall or Handicrafts Bazaar for shopping.";
    } else {
        response = "I'm here to help! Ask me about tourist spots, hotels, shopping, or transportation.";
    }

    displayMessage(response, "bot");
}
