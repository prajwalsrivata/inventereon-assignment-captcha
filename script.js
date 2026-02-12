const form = document.getElementById("myForm");
const extraSection = document.getElementById("extraSection");
const captchaText = document.getElementById("captchaText");
const captchaInput = document.getElementById("captchaInput");
const phoneInput = document.getElementById("phoneNumber");

let step = 1;
let generatedCaptcha = "";

/* Generate Random Captcha */
function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let captcha = "";
    for (let i = 0; i < 5; i++) {
        captcha += chars[Math.floor(Math.random() * chars.length)];
    }
    return captcha;
}

/* Validate Phone Number (10 digits only) */
function validatePhone(phone) {
    const phonePattern = /^[0-9]{10}$/;
    return phonePattern.test(phone);
}

/* Reset Form After Success */
function resetForm() {
    form.reset();
    extraSection.classList.add("hidden");
    step = 1;
}

/* Main Submit Handler */
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    try {

        // STEP 1 → Show Captcha + Phone field
        if (step === 1) {
            generatedCaptcha = generateCaptcha();
            captchaText.textContent = generatedCaptcha;
            extraSection.classList.remove("hidden");
            step = 2;
            return;
        }

        // STEP 2 → Validate Everything
        const userCaptcha = captchaInput.value.trim();
        const phoneValue = phoneInput.value.trim();

        if (!userCaptcha) {
            throw new Error("Captcha cannot be empty");
        }

        if (userCaptcha.toUpperCase() !== generatedCaptcha) {
            throw new Error("Invalid captcha");
        }

        if (!validatePhone(phoneValue)) {
            throw new Error("Phone number must be 10 digits");
        }

        alert("Submitted successfully ✅");
        resetForm();

    } catch (error) {

        console.error("Submission Error:", error);
        alert(error.message);

        // Regenerate captcha on error
        generatedCaptcha = generateCaptcha();
        captchaText.textContent = generatedCaptcha;
        captchaInput.value = "";

    }
});
