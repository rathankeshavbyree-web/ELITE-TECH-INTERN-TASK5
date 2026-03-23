// In-memory user storage (in a real app, this would be a database)
let users = [];

// Switch between registration and login forms
function switchToLogin() {
    document.getElementById('registerForm').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
}

function switchToRegister() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('registerForm').classList.add('active');
}

// Handle registration form submission
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
        alert('User with this email already exists!');
        return;
    }
    
    // Register new user
    const newUser = {
        name: name,
        email: email,
        password: password
    };
    
    users.push(newUser);
    alert('Successfully registered!');
    
    // Clear the registration form
    document.getElementById('registrationForm').reset();
    
    // Switch to login form
    switchToLogin();
});

// Handle login form submission
document.getElementById('loginFormElement').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Find user by email
    const user = users.find(user => user.email === email);
    
    if (!user) {
        alert('User not found! Please register first.');
        return;
    }
    
    // Check password
    if (user.password !== password) {
        alert('Incorrect password!');
        return;
    }
    
    // Successful login
    alert('Login successfully!');
    
    // Clear the login form
    document.getElementById('loginFormElement').reset();
    
    // Optional: Store logged in user info
    console.log('Logged in user:', user);
});