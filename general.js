const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Task 6: Register New user
public_users.post("/register", (req,res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({message: "Username/Password required"});
  if (users.find((user) => user.username === username)) return res.status(409).json({message: "User exists"});
  
  users.push({ username, password });
  return res.status(200).json({message: "User registered successfully."});
});

// Task 1: Get all books
public_users.get('/',function (req, res) {
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Task 2: Get book by ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const book = books[req.params.isbn];
  if(book) return res.status(200).json(book);
  return res.status(404).json({message: "Book not found"});
});

// Task 3: Get book by Author
public_users.get('/author/:author',function (req, res) {
  const author = req.params.author;
  const result = Object.values(books).filter(book => book.author === author);
  if(result.length > 0) return res.status(200).json(result);
  return res.status(404).json({message: "Author not found"});
});

// Task 4: Get book by Title
public_users.get('/title/:title',function (req, res) {
  const title = req.params.title;
  const result = Object.values(books).filter(book => book.title === title);
  if(result.length > 0) return res.status(200).json(result);
  return res.status(404).json({message: "Title not found"});
});

// Task 5: Get book Review
public_users.get('/review/:isbn',function (req, res) {
  const book = books[req.params.isbn];
  if(book) return res.status(200).json(book.reviews);
  return res.status(404).json({message: "Book not found"});
});

module.exports.general = public_users;