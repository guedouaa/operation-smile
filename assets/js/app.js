// =====================================
// OPERATION SMILE
// Version 1.0
// =====================================

// ---------- ELEMENTS ----------

const welcomeScreen = document.getElementById("welcomeScreen");
const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");

const loadingScreen = document.getElementById("loadingScreen");
const loadingText = document.getElementById("loadingText");

const introScreen = document.getElementById("introScreen");
const acceptMission = document.getElementById("acceptMission");


const mission1 = document.getElementById("mission1");
const mission2 = document.getElementById("mission2");
const mission3 = document.getElementById("mission3");
const mission4 = document.getElementById("mission4");
const mission5 = document.getElementById("mission5");

// =====================================
// FINAL SCREENS
// =====================================

const rewardScreen = document.getElementById("rewardScreen");
const wordScreen = document.getElementById("wordScreen");
const invitationScreen = document.getElementById("invitationScreen");

const combineBtn = document.getElementById("combineBtn");
const continueBtn = document.getElementById("continueBtn");

const secretWord = document.getElementById("secretWord");
const secretMessage = document.getElementById("secretMessage");

const finalScreen = document.getElementById("finalScreen");
const acceptDate = document.getElementById("acceptDate");

// =====================================
// TYPEWRITER EFFECT
// =====================================

const welcomeText = "WELCOME.";
let index = 0;

function typeWriter() {

    if (index < welcomeText.length) {

        typing.innerHTML =
            welcomeText.substring(0, index + 1) +
            '<span class="cursor">|</span>';

        index++;

        setTimeout(typeWriter, 120);

    } else {

        startBtn.style.opacity = "1";

    }

}

typeWriter();

// =====================================
// START BUTTON
// =====================================

startBtn.addEventListener("click", () => {

  welcomeScreen.classList.remove("active");
loadingScreen.classList.add("active");

    loadingAnimation();

});


// =====================================
// LOADING ANIMATION
// =====================================

const messages = [
    "Initializing...",
    "Preparing Secret Files...",
    "Mission Found ✅"
];

function loadingAnimation() {

    let i = 0;

    function nextMessage() {

        if (i < messages.length) {

            loadingText.textContent = messages[i];

            i++;

            setTimeout(nextMessage, 1200);

        } else {

            setTimeout(showMissionScreen, 800);

        }

    }

    nextMessage();

}

// =====================================
// SHOW MISSION SCREEN
// =====================================

function showMissionScreen(){

    loadingScreen.classList.remove("active");
introScreen.classList.add("active");

}

// =====================================
// ACCEPT MISSION
// =====================================

acceptMission.addEventListener("click", ()=>{

    introScreen.classList.remove("active");
mission1.classList.add("active");

});

// =====================================
// ANSWERS
// =====================================

const answers = document.querySelectorAll(".answer");

answers.forEach(button => {

    button.addEventListener("click", () => {

        // Wrong answer
        if (!button.classList.contains("correct")) {

            const originalText = button.textContent;

            button.style.background = "#E53935";
            button.textContent = "Wrong ✖";

            setTimeout(() => {

                button.style.background = "";
                button.textContent = originalText;

            }, 1000);

            return;
        }

        // Correct answer
        button.style.background = "#4CAF50";
        button.textContent = "Correct ✔";

        setTimeout(() => {

            // ===========================
            // Mission 1 → Mission 2
            // ===========================

            if (button.closest("#mission1")) {

                mission1.classList.remove("active");
                mission2.classList.add("active");

            }

            // ===========================
            // Mission 2 → Mission 3
            // ===========================

            else if (button.closest("#mission2")) {

               mission2.classList.remove("active");
                mission3.classList.add("active");

            }

            // ===========================
            // Mission 3 → Mission 4
            // ===========================

            else if (button.closest("#mission3")) {

               mission3.classList.remove("active");
                mission4.classList.add("active");

            }

            // ===========================
            // Mission 4 → Mission 5
            // ===========================

            else if (button.closest("#mission4")) {

                mission4.classList.remove("active");
                mission5.classList.add("active");

            }

            // ===========================
            // Mission 5 → Reward Screen
            // ===========================

            else if (button.closest("#mission5")) {

                mission5.classList.remove("active");
                rewardScreen.classList.add("active");
                
            }

        }, 700);

    });

});





    

           combineBtn.addEventListener("click", () => {

    rewardScreen.classList.remove("active");
    wordScreen.classList.add("active");

    secretWord.textContent = "";
    secretMessage.textContent = "";

    const word = "SMILE";

    let i = 0;

    function typeWord() {

        if (i < word.length) {

            secretWord.textContent += word[i];
            i++;
            setTimeout(typeWord, 500);

        } else {

            secretMessage.innerHTML =
                "Because that's all I wanted today ❤️";

        }

    }

    typeWord();

});

continueBtn.addEventListener("click", () => {

     wordScreen.classList.remove("active");
    invitationScreen.classList.add("active");
    

});

acceptDate.addEventListener("click", () => {

    
     invitationScreen.classList.remove("active");
    finalScreen.classList.add("active");
    
});

