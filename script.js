// Find the elements on the page
const form = document.getElementById('regForm');
const registerPage = document.getElementById('registerPage');
const successPage = document.getElementById('successPage');
const backBtn = document.getElementById('backBtn');

const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const college = document.getElementById('college');
const eventSelect = document.getElementById('eventSelect');

// Show an error under a field
function setError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    if (message) {
        input.classList.add('invalid');
    } else {
        input.classList.remove('invalid');
    }
}

// Check every field. Returns true only if all are correct
function validateForm() {
    let ok = true;

    if (fullName.value.trim().length < 3) {
        setError(fullName, 'nameError', 'Please enter your full name (at least 3 letters).');
        ok = false;
    } else {
        setError(fullName, 'nameError', '');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        setError(email, 'emailError', 'Please enter a valid email address.');
        ok = false;
    } else {
        setError(email, 'emailError', '');
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value.trim())) {
        setError(phone, 'phoneError', 'Phone number must be exactly 10 digits.');
        ok = false;
    } else {
        setError(phone, 'phoneError', '');
    }

    if (college.value.trim() === '') {
        setError(college, 'collegeError', 'Please enter your college name.');
        ok = false;
    } else {
        setError(college, 'collegeError', '');
    }

    if (eventSelect.value === '') {
        setError(eventSelect, 'eventError', 'Please choose an event.');
        ok = false;
    } else {
        setError(eventSelect, 'eventError', '');
    }

    return ok;
}

// When Register Now is clicked
form.addEventListener('submit', function (event) {
    event.preventDefault();          // stop the page from reloading

    if (validateForm()) {
        // Fill the success page with the person's details
        document.getElementById('showName').textContent = fullName.value.trim();
        document.getElementById('showEvent').textContent = eventSelect.value;
        document.getElementById('showEmail').textContent = email.value.trim();

        // Switch from the form to the success page
        registerPage.classList.add('hidden');
        successPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    }
});

// Register Another Person button
backBtn.addEventListener('click', function () {
    form.reset();
    successPage.classList.add('hidden');
    registerPage.classList.remove('hidden');
});