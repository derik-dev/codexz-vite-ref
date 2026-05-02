// Codexz - Interactive Script

document.addEventListener('DOMContentLoaded', () => {

    // === Terminal Typing Effect ===
    const commandElement = document.querySelector('.command.typing-effect');
    if (commandElement) {
        const textToType = "npx connect codexz@latest --force-roi";
        commandElement.textContent = ""; // Clear initial

        let charIndex = 0;
        function typeChar() {
            if (charIndex < textToType.length) {
                commandElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(typeChar, 50 + Math.random() * 50); // Random typing speed
            } else {
                // Blink cursor after typing
                commandElement.classList.add('blink-cursor');
            }
        }

        // Start typing after a short delay
        setTimeout(typeChar, 1000);
    }
});
