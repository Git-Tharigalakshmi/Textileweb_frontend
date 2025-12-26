// Toggle Chat Window
function toggleChat() {
    let chatBox = document.getElementById("chatContainer");
    chatBox.style.display =
        chatBox.style.display === "none" || chatBox.style.display === ""
            ? "block"
            : "none";
}

// Send Message
function sendMessage() {
    let inputField = document.getElementById("chatInput");
    let message = inputField.value.trim();
    if (!message) return;

    let chatMessages = document.getElementById("chatMessages");
    chatMessages.innerHTML += `<div class='message user-message'><b>You:</b> ${message}</div>`;
    inputField.value = "";

    let botResponse = getBotResponse(message);
    chatMessages.innerHTML += `<div class='message bot-message'><b>FabricBot:</b><br>${botResponse}</div>`;

    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}
document.getElementById("chatInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Prevents a new line in the input field
        sendMessage(); // Calls the function to send the message
    }
});


// Fabric Details
function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.match(/\b(hi+|hello+|hey+|hii+|hlo+|hlooo+|heyyy+)\b/)) {
        const greetings = [
            "Hey there! 😊 Ready to explore some fabulous fabrics? Type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! ✨",
            "Hello, fashion enthusiast! 🎨 Need fabric details? Just type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 👗",
            "Heyyy! 👋 Looking for high-quality fabrics? Type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 🧵",
            "Hi hi! 🎉 Let’s find the perfect fabric for you! Just type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! ✂️",
            "Hellooo! 😍 Want to know more about our fabrics? Type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 👚",
            "Hii! 👗 Excited to help you choose fabric! Type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 🧶",
            "Hlooo! 🪡 Need fabric details? Just type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 💕",
            "Hey there, fabric lover! 🎀 Let’s get started! Type <br>1️⃣ for Grey Cotton, <br>2️⃣ for White Cotton, <br>3️⃣ for VSF Rayon! 🪡",
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }
    
    const commonResponses = {
        "hi": "Hey there! 👋 Ready to explore some fabulous fabrics? Type a number below! 👗<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "hello": "Hello, fashion explorer! ✨ Need fabric details? Choose a number!<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "hey": "Hey hey! 🎉 Looking for high-quality fabrics? Just type a number!<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "good morning": "Rise and shine! ☀️ Let's talk fabric! Pick a number:<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "good afternoon": "Good afternoon, trendsetter! ☕ Looking for fabric details? Type a number!<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "good evening": "Good evening, fashionista! 🌙 Need fabric details? Choose:<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric",
        "thank you": "You're most welcome! 💖 Need more details? I'm here to help!",
        "thanks": "No problem at all! ✨ Keep creating magic with fabrics!",
        "bye": "Goodbye for now! 👋 Can't wait to help you with more fabric info soon!",
        "goodbye": "See you next time! Stay stylish! 👗✨",
        "who are you": "I'm FabricBot, your fashion-friendly assistant! I’ve got all the fabric info you need! 🎨",
        "what is your name": "You can call me FabricBot! Helping you pick the perfect fabric is my superpower! 💪🧵",
        "okay": "Great! Ready to explore? Just type 1️⃣, 2️⃣, or 3️⃣!"
    };

    if (commonResponses[input]) {
        return commonResponses[input];
    }
    if (input.match(/\b(ok+|okay+|okk+|okkk+|alright+|sure+|got it+|fine+|sounds good+|cool+|yep+|yup+|roger+|affirmative+|understood+)\b/)) {
        const confirmations = [
            "Great! 🎉 Now, let's find your perfect fabric! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🧵",
            "Alright! 😊 Ready to explore? Just type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! ✂️",
            "Got it! ✔️ Now, pick your fabric! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 👚",
            "Sounds good! 👍 Let's choose a fabric! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! ✨",
            "Awesome! 🚀 Need fabric details? Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🎀",
            "Okay okay! 😁 Now, let’s get to fabric shopping! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 💕",
            "Sure thing! 😎 Let’s check out some fabrics! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🏷️",
            "Understood! ✅ Now, let’s browse fabrics! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🛍️",
            "Cool! 😃 Let’s explore fabrics! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🧶",
            "Roger that! 📡 Now, pick your fabric! Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 🎭",
            "Affirmative! 🤖 Ready for fabric shopping? Type 1️⃣ for Grey Cotton, 2️⃣ for White Cotton, 3️⃣ for VSF Rayon! 💫"
        ];
        return confirmations[Math.floor(Math.random() * confirmations.length)];
    }
    

    // Yes/No Responses
    if (input.match(/\b(yes+|yep+|yeah+|sure+|of course+|yass+)\b/)) {
        return "Awesome! 🤩 What fabric are you interested in? Type 1️⃣, 2️⃣, or 3️⃣!";
    }
    
    if (input.match(/\b(no+|nope+|nah+|not really+|never+)\b/)) {
        return "I appreciate you taking a look! 😊 If you ever have fabric questions, don't hesitate to ask. Take care!💕";
    }

    // Fabric selection prompt
    if (input.includes("fabric") || input.includes("details") || input.includes("material")) {
        return "Ooh, fabric shopping! 🛍️ Let's get started! Pick a fabric type by typing the corresponding number:<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric";
    }

    //contact us
    if (input.match(/\b(contact|phone|email|support|help|assistance|customer care|service)\b/)) {
        return "📞 Need assistance? Reach out to us! <br>📧 Email: <b>ragulpalanisamy007@gmail.com</b><br>📱 Phone: <b>+919566682835</b><br>We're happy to help! 😊";
    }
    

    // Fabric Details Mapping
    const fabricDetails = {
        "1": `<b>🩶 Grey Cotton Fabric - Classic & Versatile! 🩶</b><br>
          <b>1️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 48, Width: 38" - DOUBLE DENT<br>
          <b>2️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 38" - DOUBLE DENT<br>
          <b>3️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>4️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 60, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>5️⃣</b> Weft: 16S, Warp: 20S, EPI: 60, PPI: 56, Width: 63" - DOUBLE DENT<br>
          <b>6️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 48, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>7️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 52, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>8️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 72" - DOUBLE DENT<br>
          <b>9️⃣</b> Weft: 20S, Warp: 20S, EPI: 68, PPI: 56, Width: 112" - DOUBLE DENT<br>
          <b>🔟</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 120" - DOUBLE DENT<br>
          <b>1️⃣1️⃣</b> Weft: 25S, Warp: 30S, EPI: 68, PPI: 56, Width: 48" - DOUBLE DENT<br>
          <b>1️⃣2️⃣</b> Weft: 25S, Warp: 32S, EPI: 68, PPI: 56, Width: 48" - DOUBLE DENT<br>
          <b>1️⃣3️⃣</b> Weft: 30S, Warp: 32S, EPI: 68, PPI: 60, Width: 48" - DOUBLE DENT<br>
          <b>1️⃣4️⃣</b> Weft: 20S, Warp: 32S, EPI: 68, PPI: 56, Width: 48" - DOUBLE DENT<br><br>
          💡 Need more details? Feel free to ask! 😊`,

        "2": `<b>⚪ White Cotton Fabric - Pure Elegance! ⚪</b><br>
          <b>1️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 48, Width: 38" - DOUBLE DENT<br>
          <b>2️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 38" - DOUBLE DENT<br>
          <b>3️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>4️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 60, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>5️⃣</b> Weft: 16S, Warp: 20S, EPI: 60, PPI: 56, Width: 63" - DOUBLE DENT<br>
          <b>6️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 48, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>7️⃣</b> Weft: 20S, Warp: 20S, EPI: 52, PPI: 52, Width: 63" - DOUBLE DENT/SINGLE DENT<br>
          <b>8️⃣</b> Weft: 20S, Warp: 20S, EPI: 60, PPI: 56, Width: 72" - DOUBLE DENT<br>
          <b>9️⃣</b> Weft: 20S, Warp: 20S, EPI: 68, PPI: 56, Width: 112" - DOUBLE DENT<br><br>
          ✨ Looking for something specific? Let me know! 😊`,

        "3": `<b>🎭 VSF Rayon Fabric - Smooth & Chic! 🎭</b><br>
          <b>1️⃣</b> Weft: 30S, Warp: 30S, EPI: 68, PPI: 56, Width: 48" - DOUBLE DENT<br>
          <b>2️⃣</b> Weft: 30S, Warp: 30S, EPI: 68, PPI: 60, Width: 48" - DOUBLE DENT<br><br>
          💫 Need more details? I'm happy to help! 😊`
    };

    if (fabricDetails[input]) {
        return fabricDetails[input];
    }

    // Default response
    return `Hmmm... I'm not sure about that! 🤔 But if you need fabric details, just type a number:<br>1️⃣ Grey Cotton Fabric<br>2️⃣ White Cotton Fabric<br>3️⃣ VSF Rayon Fabric<br><br>Need expert advice? 📧 Contact us at <b>ragulpalanisamy007@gmail.com</b>!`;
}