
document.addEventListener('DOMContentLoaded', function() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('span');
        heartsContainer.appendChild(heart);
    }
    document.body.prepend(heartsContainer);
});
// This function runs when the page is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // --- THIS IS YOUR EXISTING CODE FOR THE HEARTS ---
    // Create the main container for the hearts
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';

    // Create 10 heart elements and add them
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('span');
        heartsContainer.appendChild(heart);
    }
    document.body.prepend(heartsContainer);
    // --- END OF EXISTING CODE ---


    // --- ADD THIS NEW CODE FOR THE CONFETTI ---
    // Check if we are on the final page by looking for the ID 'finalPage'
    const finalPage = document.getElementById('finalPage');
    if (finalPage) {
        // If we are, create the confetti container
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';

        // Create 25 pieces of confetti
        for (let i = 0; i < 25; i++) {
            const confettiPiece = document.createElement('div');
            confettiPiece.className = 'confetti-piece';
            confettiContainer.appendChild(confettiPiece);
        }

        // Add the confetti to the final page container
        finalPage.prepend(confettiContainer);
    }
    // --- END OF NEW CODE ---
});
// --- THIS IS YOUR EXISTING CODE ---
document.addEventListener('DOMContentLoaded', function() {
    // ... your code for floating hearts and confetti ...
    // --- KEEP ALL OF THAT ---


    // --- ADD THIS NEW CODE FOR PAGE TRANSITIONS ---
    // Find all links that are meant to have a transition
    const transitionLinks = document.querySelectorAll('.nav-link');

    // Add a click listener to each link
    transitionLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Prevent the browser from navigating immediately
            event.preventDefault(); 
            
            const destination = this.href; // Get the URL from the link

            // Add the fade-out class to the body
            document.body.classList.add('page-fade-out');

            // Wait for the animation to finish, then navigate
            setTimeout(() => {
                window.location.href = destination;
            }, 500); // 500ms = 0.5s, matching our CSS animation
        });
    });
    // --- END OF NEW CODE ---
});