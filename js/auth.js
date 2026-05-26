// Authentication System - JavaScript

// User authentication functions
function initializeAuth() {
  console.log('initializeAuth called');
  // Initialize users array if it doesn't exist or isn't an array
  const existingUsers = localStorage.getItem('libraryUsers');
  console.log('Existing users in localStorage:', existingUsers);

  if (!existingUsers || !Array.isArray(JSON.parse(existingUsers))) {
    console.log('Creating default user');
    // Create default user for testing
    const defaultUser = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      phone: '+1-234-567-8900',
      joinDate: new Date().toLocaleDateString(),
      borrowedBooks: []
    };
    localStorage.setItem('libraryUsers', JSON.stringify([defaultUser]));
  }

  if (!localStorage.getItem('currentUser')) {
    localStorage.setItem('currentUser', null);
  }

  console.log('Auth initialization complete');
}

// Register new user
function registerUser(name, email, password) {
  const users = JSON.parse(localStorage.getItem('libraryUsers')) || [];

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }

  // Validate inputs
  if (!name || !email || !password) {
    return { success: false, message: 'All fields are required' };
  }

  if (password.length < 6) {
    return { success: false, message: 'Password must be at least 6 characters' };
  }

  // Create new user
  const newUser = {
    id: users.length + 1,
    name: name,
    email: email,
    password: password, // In real app, this should be hashed
    phone: '',
    joinDate: new Date().toLocaleDateString(),
    borrowedBooks: []
  };

  users.push(newUser);
  localStorage.setItem('libraryUsers', JSON.stringify(users));

  return { success: true, message: 'Registration successful! Please login.' };
}

// Login user
function loginUser(email, password) {
  console.log('loginUser called with:', email, 'password length:', password.length);
  const users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
  console.log('Users in storage:', users);

  // Find user
  const user = users.find(u => u.email === email && u.password === password);
  console.log('Found user:', user);

  if (!user) {
    console.log('No user found, returning invalid credentials');
    return { success: false, message: 'Invalid email or password' };
  }

  // Set current user
  localStorage.setItem('currentUser', JSON.stringify(user));
  console.log('User logged in successfully:', user);
  return { success: true, message: 'Login successful', user: user };
}

// Logout user
function logoutUser() {
  localStorage.setItem('currentUser', null);
}

// Get current logged-in user
function getLoggedInUser() {
  const currentUser = localStorage.getItem('currentUser');
  return currentUser && currentUser !== 'null' ? JSON.parse(currentUser) : null;
}

// Check if user is logged in
function isUserLoggedIn() {
  return getLoggedInUser() !== null;
}

// Redirect to login if not authenticated
function checkAuthentication() {
  if (!isUserLoggedIn() && !window.location.pathname.includes('login') && !window.location.pathname.includes('signup')) {
    window.location.href = 'login.html';
  }
}

// Check if on auth page
function isAuthPage() {
  const currentPage = window.location.pathname.split('/').pop();
  return currentPage === 'login.html' || currentPage === 'signup.html' || currentPage === '';
}

// Redirect to dashboard if already logged in
function redirectIfLoggedIn() {
  if (isUserLoggedIn() && (window.location.pathname.includes('login') || window.location.pathname.includes('signup'))) {
    window.location.href = 'dashboard.html';
  }
}

// Update user profile
function updateUserProfile(userId, updateData) {
  const users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updateData };
    localStorage.setItem('libraryUsers', JSON.stringify(users));

    // Update current user if it's the logged-in user
    if (getLoggedInUser().id === userId) {
      localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
    }

    return true;
  }
  return false;
}

// Get user by ID
function getUserById(userId) {
  const users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
  return users.find(u => u.id === userId);
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeAuth();
  redirectIfLoggedIn();
});
