
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const characters = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;

let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(2, 8, 23, 0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const character = characters.charAt(
            Math.floor(Math.random() * characters.length)
        );

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const brightness = Math.random();

        if (brightness > 0.85) {
            ctx.fillStyle = "#d8f7ff";
        } else if (brightness > 0.45) {
            ctx.fillStyle = "#36baff";
        } else {
            ctx.fillStyle = "#0874d1";
        }

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#008cff";

        ctx.fillText(character, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 45);

// AUTOMATIC NAME REVEAL

const nameElement = document.getElementById("name");
const finalName = "TAMARA BEAN";
const scrambleCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

let frame = 0;
const totalFrames = 65;

const nameAnimation = setInterval(() => {
    let displayedName = "";

    for (let i = 0; i < finalName.length; i++) {

        if (finalName[i] === " ") {
            displayedName += " ";
            continue;
        }

        const revealPosition = (frame / totalFrames) * finalName.length;

        if (i < revealPosition) {
            displayedName += finalName[i];
        } else {
            displayedName += scrambleCharacters[
                Math.floor(Math.random() * scrambleCharacters.length)
            ];
        }
    }

    nameElement.textContent = displayedName;

    frame++;

    if (frame > totalFrames) {
        nameElement.textContent = finalName;
        clearInterval(nameAnimation);
    }

}, 65);

