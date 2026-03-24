// Wait for the HTML document to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // Registration Form Validation
    // ==========================================
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent page refresh
            
            const name = document.getElementById('name').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const errorMessage = document.getElementById('error-message');

            // Validation checks
            if (password.length < 6) {
                errorMessage.style.color = "#ff7200"; // Orange error color
                errorMessage.textContent = "Password must be at least 6 characters.";
                return;
            }
            
            if (password !== confirmPassword) {
                errorMessage.style.color = "#ff7200";
                errorMessage.textContent = "Passwords do not match!";
                return;
            }
            
            // Success state
            errorMessage.style.color = "#4CAF50"; // Green success color
            errorMessage.textContent = "Registration successful! Welcome, " + name + ".";
            
            // Optional: Clear the form fields after successful registration
            registerForm.reset();
        });
    }

    // ==========================================
    // Login Form Validation
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent page refresh
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const loginMessage = document.getElementById('login-message');

            // Basic login check
            if (password.length > 0 && email.length > 0) {
                loginMessage.style.color = "#4CAF50";
                loginMessage.textContent = "Login successful! Redirecting...";
                
                // Simulate a redirect to the home page after 1.5 seconds
                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1500);
            } else {
                loginMessage.style.color = "#ff7200";
                loginMessage.textContent = "Please enter both email and password.";
            }
        });
    }
});