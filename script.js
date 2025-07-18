// Get references to HTML elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginMessage = document.getElementById('loginMessage');
const togglePassword = document.getElementById('togglePassword');
const outputDisplay = document.getElementById('outputDisplay');
const displayUsername = document.getElementById('displayUsername');
const displayPassword = document.getElementById('displayPassword');

/**
 * Displays a message on the form.
 * @param {string} messageText - The text to display.
 * @param {string} type - 'success' or 'error' to determine styling.
 */
function showMessage(messageText, type) {
    loginMessage.textContent = messageText;
    // Remove previous type classes
    loginMessage.classList.remove('error', 'success');
    // Add new type class and 'show' class
    loginMessage.classList.add('show', type);

    // Automatically hide message after a few seconds
    setTimeout(() => {
        loginMessage.classList.remove('show'); // Hide by removing 'show' class
        // Optionally clear text after transition for clean reset
        setTimeout(() => {
            loginMessage.textContent = '';
        }, 300); // Match CSS transition duration for smooth hiding
    }, 5000); // Message visible for 5 seconds
}

// Event listener for form submission
loginForm.addEventListener('submit', function(event) {
    // Prevent the default form submission (which would reload the page)
    event.preventDefault();

    const username = usernameInput.value.trim(); // .trim() removes leading/trailing whitespace
    const password = passwordInput.value.trim();

    // Hide any previously displayed output
    outputDisplay.style.display = 'none';

    // Basic client-side validation: Check if fields are empty
    if (username === '' || password === '') {
        showMessage('Please enter both username and password.', 'error');
        return; // Stop the function if validation fails
    }

    // --- Core Logic: Display username and password directly ---
    // If validation passes (fields are not empty), immediately display the output

    showMessage('Input received successfully!', 'success'); // A positive feedback message

    // Show the entered username and password on the page
    displayUsername.textContent = username;
    displayPassword.textContent = password;
    outputDisplay.style.display = 'block'; // Make the output div visible

    console.log('Username:', username);
    console.log('Password:', password); // For debugging in console (never log real passwords!)

    // Optional: Clear the form fields after displaying output
    // loginForm.reset();
});

// Event listener for password visibility toggle
togglePassword.addEventListener('click', function() {
    // Toggle the type attribute between 'password' and 'text'
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    // Toggle the Font Awesome eye icon class
    this.querySelector('i').classList.toggle('fa-eye');
    this.querySelector('i').classList.toggle('fa-eye-slash');
});