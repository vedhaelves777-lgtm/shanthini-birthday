// PASSWORD SYSTEM
const correctPassword = "beach";

const hints = [
    "Hint 1 🌊: We love going here during summer...",
    "Hint 2 🏖️: Sand, waves, sunshine...",
    "Hint 3 🌅: Where the sea meets the shore...",
    "Last Hint 💙: 5 letters. Starts with 'b'..."
];

let attempt = 0;

function checkPassword() {
    const password = document.getElementById("password").value;

    if (password.toLowerCase() === correctPassword) {

        // Hide password screen
        document.getElementById("password-screen").style.display = "none";

        // Show main content
        document.getElementById("main-content").style.display = "block";

        // Start music automatically
        document.getElementById("music").play();

        // Start typewriter
        typeWriter();

        // Launch confetti
        launchConfetti();

    } else {
        if (attempt < hints.length) {
            alert("Wrong password 😜\n\n" + hints[attempt]);
            attempt++;
        } else {
            alert("Okay okay 😭 It’s BEACH. You deserve it 💖");
        }
    }
}


// TYPEWRITER EFFECT
const message = "Shanthini 💕 You are sunshine in human form. Thank you for being my strongest support, my laughter partner, and my forever best friend. May this year bring you love, success, and unlimited happiness ✨";

let i = 0;

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typewriter").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}


// SLIDESHOW
const images = ["photo1.jpg", "photo2.jpg", "photo3.jpg"];
let index = 0;

setInterval(() => {
    index = (index + 1) % images.length;
    document.getElementById("slide").src = images[index];
}, 3000);


// CONFETTI
function launchConfetti() {
    const duration = 4 * 1000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 6,
            spread: 70,
            origin: { y: 0.6 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
