const form = document.getElementById("signupForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");


form.addEventListener("submit", function (event) {

    event.preventDefault();

    message.textContent = "";
    message.style.color = "red";


    // Password validation

    if (password.value.length < 8) {

        message.textContent =
            "Password must contain at least 8 characters.";

        return;
    }


    // Confirm password validation

    if (password.value !== confirmPassword.value) {

        message.textContent =
            "Passwords do not match.";

        return;
    }


    // Successful signup

    message.textContent =
        "Signup successssssssssful!";


        

    message.style.color = "lightgreen";

});
