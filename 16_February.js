/*
Practice Exercises

Exercise 1: Add query parameter filtering to the GET all books endpoint 
to filter by author or year.

Exercise 2: Implement input validation middleware that checks if the year 
is a valid number and within a reasonable range.

Exercise 3: Add pagination to the GET all books endpoint using query 
parameters like ?page=1&limit=10.

Exercise 4: Create a new resource (e.g., authors) and implement full CRUD operations for it.

Exercise 5: Add a search endpoint that allows searching books by title 
using a query parameter.
*/

const express = require("express");
const app = express();

app.use(express.json());

/* ===============================
   Sample Data
=================================*/

let books = [
  { id: 1, title: "Node Basics", author: "Sagar", year: 2023 },
  { id: 2, title: "Express Guide", author: "Aman", year: 2022 },
  { id: 3, title: "JavaScript Pro", author: "Sagar", year: 2021 },
  { id: 4, title: "Backend Mastery", author: "Rahul", year: 2020 },
];

let authors = [
  { id: 1, name: "Sagar", age: 22 },
  { id: 2, name: "Aman", age: 23 },
];

/* ===================================================
   Exercise 2: Input Validation Middleware (Year Check)
======================================================*/

function validateYear(req, res, next) {
  const { year } = req.body;

  if (!year || isNaN(year)) {
    return res.status(400).json({ message: "Year must be a valid number" });
  }

  if (year < 1900 || year > 2026) {
    return res.status(400).json({ message: "Year must be between 1900 and 2026" });
  }

  next();
}

/* ===================================================
   Exercise 1 & 3: GET All Books with Filtering + Pagination
======================================================*/

app.get("/books", (req, res) => {
  let { author, year, page = 1, limit = 10 } = req.query;

  let filteredBooks = books;

  // Exercise 1: Filtering by author
  if (author) {
    filteredBooks = filteredBooks.filter(
      (book) => book.author.toLowerCase() === author.toLowerCase()
    );
  }

  // Exercise 1: Filtering by year
  if (year) {
    filteredBooks = filteredBooks.filter(
      (book) => book.year === parseInt(year)
    );
  }

  // Exercise 3: Pagination
  page = parseInt(page);
  limit = parseInt(limit);

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

  res.json({
    total: filteredBooks.length,
    page,
    limit,
    data: paginatedBooks,
  });
});

/* ===================================================
   Exercise 5: Search Books by Title
======================================================*/

app.get("/books/search", (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({ message: "Please provide title to search" });
  }

  const results = books.filter((book) =>
    book.title.toLowerCase().includes(title.toLowerCase())
  );

  res.json(results);
});

/* ===================================================
   Basic CRUD for Books (Using Validation Middleware)
======================================================*/

// Create Book
app.post("/books", validateYear, (req, res) => {
  const { title, author, year } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author,
    year,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// Update Book
app.put("/books/:id", validateYear, (req, res) => {
  const id = parseInt(req.params.id);
  const { title, author, year } = req.body;

  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.title = title;
  book.author = author;
  book.year = year;

  res.json(book);
});

// Delete Book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  books = books.filter((b) => b.id !== id);

  res.json({ message: "Book deleted successfully" });
});

/* ===================================================
   Exercise 4: Authors Resource (Full CRUD)
======================================================*/

// GET All Authors
app.get("/authors", (req, res) => {
  res.json(authors);
});

// GET Single Author
app.get("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const author = authors.find((a) => a.id === id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  res.json(author);
});

// Create Author
app.post("/authors", (req, res) => {
  const { name, age } = req.body;

  const newAuthor = {
    id: authors.length + 1,
    name,
    age,
  };

  authors.push(newAuthor);
  res.status(201).json(newAuthor);
});

// Update Author
app.put("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;

  const author = authors.find((a) => a.id === id);

  if (!author) {
    return res.status(404).json({ message: "Author not found" });
  }

  author.name = name;
  author.age = age;

  res.json(author);
});

// Delete Author
app.delete("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);

  authors = authors.filter((a) => a.id !== id);

  res.json({ message: "Author deleted successfully" });
});

/* ===============================
   Server Start
=================================*/

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
