// Library Management System - JavaScript

// Initialize storage if not exists
function initializeStorage() {
  if (!localStorage.getItem('libraryBooks')) {
    const sampleBooks = [
      {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0743273565',
        year: 1925,
        genre: 'Fiction',
        copies: 3,
        available: 2,
        description: 'A classic American novel of the Jazz Age.'
      },
      {
        id: 2,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '978-0061120084',
        year: 1960,
        genre: 'Fiction',
        copies: 2,
        available: 1,
        description: 'A gripping tale of racial injustice and childhood innocence.'
      },
      {
        id: 3,
        title: '1984',
        author: 'George Orwell',
        isbn: '978-0451524935',
        year: 1949,
        genre: 'Science Fiction',
        copies: 2,
        available: 2,
        description: 'A dystopian novel about totalitarianism.'
      }
    ];
    localStorage.setItem('libraryBooks', JSON.stringify(sampleBooks));
  }

  // Only initialize default user if no users array exists
  const existingUsers = localStorage.getItem('libraryUsers');
  if (!existingUsers || !Array.isArray(JSON.parse(existingUsers))) {
    // Create a default user only if no user array exists
    const defaultUser = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1-234-567-8900',
      joinDate: new Date().toLocaleDateString(),
      borrowedBooks: [1]
    };
    localStorage.setItem('libraryUsers', JSON.stringify([defaultUser]));
  }

  if (!localStorage.getItem('libraryTransactions')) {
    localStorage.setItem('libraryTransactions', JSON.stringify([]));
  }
}

// Get all books
function getAllBooks() {
  return JSON.parse(localStorage.getItem('libraryBooks')) || [];
}

// Get book by ID
function getBookById(id) {
  const books = getAllBooks();
  return books.find(book => book.id === parseInt(id));
}

// Save books
function saveBooks(books) {
  localStorage.setItem('libraryBooks', JSON.stringify(books));
}

// Add book
function addBook(book) {
  const books = getAllBooks();
  const maxId = books.length > 0 ? Math.max(...books.map(b => b.id)) : 0;
  book.id = maxId + 1;
  book.copies = parseInt(book.copies) || 0;
  book.available = book.copies;
  books.push(book);
  saveBooks(books);
  return book;
}

// Update book
function updateBook(id, updatedData) {
  const books = getAllBooks();
  const bookIndex = books.findIndex(b => b.id === parseInt(id));
  if (bookIndex !== -1) {
    books[bookIndex] = { ...books[bookIndex], ...updatedData };
    saveBooks(books);
    return books[bookIndex];
  }
  return null;
}

// Delete book
function deleteBook(id) {
  let books = getAllBooks();
  books = books.filter(b => b.id !== parseInt(id));
  saveBooks(books);
}

// Get current user (logged in user)
function getCurrentUser() {
  const currentUser = localStorage.getItem('currentUser');
  return currentUser && currentUser !== 'null' ? JSON.parse(currentUser) : null;
}

// Update current user
function updateCurrentUser(userData) {
  const currentUser = getCurrentUser();
  if (currentUser) {
    const updatedUser = { ...currentUser, ...userData };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    // Also update in the users array
    const users = JSON.parse(localStorage.getItem('libraryUsers')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
      localStorage.setItem('libraryUsers', JSON.stringify(users));
    }
  }
}

// Search books
function searchBooks(query) {
  const books = getAllBooks();
  return books.filter(book =>
    book.title.toLowerCase().includes(query.toLowerCase()) ||
    book.author.toLowerCase().includes(query.toLowerCase()) ||
    book.isbn.includes(query) ||
    book.genre.toLowerCase().includes(query.toLowerCase())
  );
}

// Filter books by genre
function filterByGenre(genre) {
  const books = getAllBooks();
  return books.filter(book => book.genre === genre);
}

// Get unique genres
function getGenres() {
  const books = getAllBooks();
  return [...new Set(books.map(b => b.genre))];
}

// Borrow book
function borrowBook(bookId) {
  const books = getAllBooks();
  const book = books.find(b => b.id === parseInt(bookId));
  if (book && book.available > 0) {
    book.available--;
    saveBooks(books);

    const user = getCurrentUser();
    if (user) {
      if (!user.borrowedBooks) {
        user.borrowedBooks = [];
      }
      user.borrowedBooks.push(parseInt(bookId));
      updateCurrentUser(user);

      // Record transaction
      recordTransaction('borrow', bookId);
      return true;
    }
  }
  return false;
}

// Return book
function returnBook(bookId) {
  const books = getAllBooks();
  const book = books.find(b => b.id === parseInt(bookId));
  if (book && book.available < book.copies) {
    book.available++;
    saveBooks(books);

    const user = getCurrentUser();
    if (user && user.borrowedBooks) {
      user.borrowedBooks = user.borrowedBooks.filter(id => id !== parseInt(bookId));
      updateCurrentUser(user);
    }

    // Record transaction
    recordTransaction('return', bookId);
    return true;
  }
  return false;
}

// Record transaction
function recordTransaction(type, bookId) {
  const transactions = JSON.parse(localStorage.getItem('libraryTransactions')) || [];
  const book = getBookById(bookId);
  const user = getCurrentUser();
  transactions.push({
    id: transactions.length + 1,
    type: type,
    bookTitle: book.title,
    date: new Date().toLocaleString(),
    userId: user ? user.id : null
  });
  localStorage.setItem('libraryTransactions', JSON.stringify(transactions));
}

// Get transactions
function getTransactions() {
  return JSON.parse(localStorage.getItem('libraryTransactions')) || [];
}

// Get statistics
function getStatistics() {
  const books = getAllBooks();
  const user = getCurrentUser();
  const transactions = getTransactions();

  return {
    totalBooks: books.length,
    totalCopies: books.reduce((sum, b) => sum + b.copies, 0),
    availableCopies: books.reduce((sum, b) => sum + b.available, 0),
    borrowedBooks: books.reduce((sum, b) => sum + (b.copies - b.available), 0),
    userBorrowedCount: user && user.borrowedBooks ? user.borrowedBooks.length : 0,
    totalTransactions: transactions.length
  };
}

// Show toast notification
function showNotification(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `alert alert-${type}`;
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.top = '20px';
  toast.style.right = '20px';
  toast.style.zIndex = '2000';
  toast.style.maxWidth = '400px';

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// Format date
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize auth first, then storage
  if (typeof initializeAuth === 'function') {
    initializeAuth();
  }
  initializeStorage();
});
