let nameEl = document.getElementById("name");
let emailEl = document.getElementById("email");
let nameErrmsgEl = document.getElementById("nameErrMsg");
let emailErrmsgEl = document.getElementById("emailErrMsg");
let formEl = document.getElementById('contactForm');
let formMessageEl = document.getElementById('formMessage');

nameEl.addEventListener("blur", function() {
    if (nameEl.value === "") {
        nameErrmsgEl.textContent = "*Required";
        nameErrmsgEl.style.color = "red";
    } else {
        nameErrmsgEl.textContent = "";
    }
});

emailEl.addEventListener("blur", function() {
    if (emailEl.value === "") {
        emailErrmsgEl.textContent = "*Required";
        emailErrmsgEl.style.color = "red";
    } else {
        emailErrmsgEl.textContent = "";
    }
});

formEl.addEventListener('submit', function(e) {
    e.preventDefault();

    let allFilled = true;

    if (nameEl.value === "") {
        nameErrmsgEl.textContent = "*Required";
        nameErrmsgEl.style.color = "red";
        allFilled = false;
    } else {
        nameErrmsgEl.textContent = "";
    }

    if (emailEl.value === "") {
        emailErrmsgEl.textContent = "*Required";
        emailErrmsgEl.style.color = "red";
        allFilled = false;
    } else {
        emailErrmsgEl.textContent = "";
    }

    if (allFilled) {
        formMessageEl.classList.remove('hidden');
        formMessageEl.textContent = "Thank you for contacting me!";
        formEl.reset();
        setTimeout(() => {
            formMessageEl.classList.add('hidden');
            formMessageEl.textContent = "";
        }, 3000);
    } else {
        formMessageEl.classList.add('hidden');
        formMessageEl.textContent = "";
    }
});