# Library Management System

A fullstack library management system built with **HTML, CSS, and JavaScript** featuring user authentication, page-to-page navigation, and local storage for data persistence.

## Features

✅ **User Authentication**
- Secure signup/login system
- Multi-user account management
- Session management with logout
- Password validation

✅ **Book Management**
- Add, edit, and delete books
- View complete book catalog
- Search and filter books by title, author, ISBN, or genre

✅ **User Functionality**
- Borrow and return books
- View borrowed books
- User profile management
- Edit user information

✅ **Complete Navigation**
- Responsive navigation bar on all pages
- Dashboard for logged-in users
- Easy page-to-page navigation
- Logout functionality

✅ **Data Persistence**
- All data stored locally using browser localStorage
- Sample books pre-loaded for demonstration
- Transaction history tracking
- Multi-user data isolation

✅ **Statistics & Analytics**
- Dashboard with library statistics
- Borrowing history tracking
- Personal borrowing statistics
- Recent activity feed

## Project Structure

```
PROJECT(crt)/
├── welcome.html            # Welcome/Landing page (Entry point)
├── login.html              # Login page
├── signup.html             # Registration page
├── dashboard.html          # User dashboard with statistics
├── index.html              # Home page with statistics
├── catalog.html            # Book catalog with search & filter
├── issue-book.html         # Issue/Borrow books interface
├── return-book.html        # Return books interface
├── add-book.html           # Add/Edit books interface
├── book-details.html       # Individual book details
├── profile.html            # User profile and borrowing history
├── css/
│   └── styles.css          # Shared stylesheet
├── js/
│   ├── auth.js             # Authentication functions
│   └── script.js           # Shared JavaScript functions
└── README.md               # This file
```

## Pages & Authentication

### 0. **Welcome Page** (`welcome.html`)
- Beautiful landing page introducing the system
- Welcome message and system overview
- Feature highlights (Book Management, Multi-User, Analytics)
- Quick navigation buttons to Login/Signup
- Animated gradient background
- **This is the entry point** - users start here first

### 1. **Login Page** (`login.html`)
- User email and password entry
- Form validation
- Link to signup for new users
- Error/success messaging
- Beautiful gradient background
- Redirect to dashboard if already logged in

### 2. **Signup Page** (`signup.html`)
- Create new user account
- Name, email, password fields
- Password strength validation
- Password confirmation matching
- Real-time validation feedback
- Link to login for existing users
- Redirect to dashboard if already logged in

### 3. **Dashboard Page** (`dashboard.html`)
- Welcome message with user's name
- System statistics (total books, available, borrowed)
- Quick action panels
- Recent activity feed
- Featured books section
- System features overview
- Redirect to login if not authenticated

### 4. **Home Page** (`index.html`)
- Welcome message
- System statistics (total books, available copies, borrowed items)
- Quick action buttons
- Recent activity log
- Feature overview
- Requires authentication

### 5. **Catalog Page** (`catalog.html`)
- Browse all books in grid format
- Search by title, author, ISBN, or genre
- Filter by genre and availability
- Borrow books directly from catalog
- View book details
- Requires authentication

### 6. **Issue Book Page** (`issue-book.html`)
- Select and borrow available books
- Dropdown and grid view of available books
- Form validation for book selection
- Automatic availability checking
- Success/error notifications
- Requires authentication

### 7. **Return Book Page** (`return-book.html`)
- View all borrowed books
- Return books with confirmation
- Recent return history
- Automatic availability updates
- Success/error notifications
- Requires authentication

### 8. **Add Book Page** (`add-book.html`)
- Add new books to the system
- Edit existing books
- Delete books
- View all books in a table
- Form validation
- Requires authentication

### 9. **Book Details Page** (`book-details.html`)
- View complete book information
- Check availability
- Borrow/return books
- View borrowing history
- Back navigation to catalog
- Requires authentication

### 10. **User Profile Page** (`profile.html`)
- View user information
- Edit profile (name, email, phone)
- View borrowed books
- Return books from profile
- Transaction history
- Personal statistics
- Requires authentication

## How to Use

### Getting Started

1. **Open the Application**
   - Open `welcome.html` in your web browser (this is the entry point)
   - Use any modern browser (Chrome, Firefox, Safari, Edge, etc.)
   - You will see a beautiful welcome page introducing the system

2. **Create an Account (First Time)**
   - Click "Sign Up" button on the welcome page
   - Or click "Sign Up Here" link on the login page
   - Enter your full name, email, and password
   - Password must be at least 6 characters
   - Click "Create Account"
   - You'll be redirected to login page

3. **Login**
   - From the welcome page, click "Login" button
   - Or navigate to the login page directly
   - Enter your email and password
   - Click "Login"
   - You'll be taken to the dashboard

4. **Navigate Pages**
   - Dashboard appears after successful login
   - Use the navigation bar at the top to move between pages
   - All pages require you to be logged in
   - Click "Logout" to exit the system

5. **Sample Data**
   - The system comes with 3 sample books pre-loaded
   - You can add, edit, or delete books as needed

### Key Operations

**Create a New Account:**
1. Click "Sign Up Here" on the login page
2. Fill in your details (name, email, password)
3. Click "Create Account"
4. Login with your credentials

**Add a Book:**
1. Login to the system
2. Click "Add Book" in navigation
3. Fill in the book details
4. Click "Save Book"

**Borrow a Book:**
1. Go to "Catalog" page
2. Find the book you want
3. Click "Borrow" button
4. Check your profile to see borrowed books

**Return a Book:**
1. Go to "Profile" page
2. Find the book in "My Borrowed Books"
3. Click "Return" button

**Search Books:**
1. Go to "Catalog" page
2. Use the search bar to find books
3. Use filters for genre or availability

**Edit a Book:**
1. Go to "Add Book" page
2. Click "Edit" for the book you want to modify
3. Update information and save

## Technical Details

### Technologies Used
- **HTML5** - Page structure and forms
- **CSS3** - Styling, gradients, and responsive design
- **JavaScript (Vanilla)** - Functionality, authentication, and data management
- **localStorage API** - Client-side data persistence

### Authentication System
- User registration with email and password
- Login/Logout functionality
- Session management using localStorage
- Password validation (minimum 6 characters)
- Automatic redirect to login for unauthorized access
- Multi-user support with data isolation

### Data Storage
All data is stored in the browser's localStorage:
- `libraryBooks` - All books in the system
- `libraryUsers` - All registered user accounts
- `currentUser` - Currently logged-in user
- `libraryTransactions` - All borrowing/returning transactions

### Responsive Design
- Mobile-friendly layout
- Responsive navigation bar
- Adaptive grid for different screen sizes
- Touch-friendly buttons and controls

## Functions Summary

### Core Functions

**Authentication Functions (in `js/auth.js`):**
- `registerUser(name, email, password)` - Create new user account
- `loginUser(email, password)` - Authenticate user
- `logoutUser()` - Clear current user session
- `getLoggedInUser()` - Get current user details
- `isUserLoggedIn()` - Check if user is authenticated
- `updateUserProfile(userId, updateData)` - Modify user info
- `getUserById(userId)` - Retrieve user info

**Book Management Functions (in `js/script.js`):**
- `getAllBooks()` - Get all books
- `getBookById(id)` - Get specific book
- `addBook(book)` - Add new book
- `updateBook(id, data)` - Update book
- `deleteBook(id)` - Delete book
- `searchBooks(query)` - Search books
- `filterByGenre(genre)` - Filter books by genre

**Borrowing Functions (in `js/script.js`):**
- `borrowBook(bookId)` - Borrow a book
- `returnBook(bookId)` - Return a book
- `recordTransaction(type, bookId)` - Track transactions

**Utilities:**
- `showNotification(message, type)` - Show toast notifications
- `getStatistics()` - Get library statistics
- `getTransactions()` - Get transaction history
- `getGenres()` - Get unique genres

## Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile Browsers

## Notes

- All data is stored locally in the browser
- Clearing browser data will reset the system and all accounts
- Each user has their own isolated borrowing records
- Passwords are stored in localStorage (in production, use proper encryption)
- The system supports multiple user accounts
- Data is not synced across different browsers or devices
- The system includes sample data for demonstration purposes

## Future Enhancements

Planned features for future versions:
- Backend database integration
- User authentication and multiple user accounts
- Due date reminders
- Book reservations
- Rating and reviews system
- Admin panel with advanced analytics
- Export/import functionality

---

**Version:** 1.0.0  
**Created:** 2026  
**License:** MIT
