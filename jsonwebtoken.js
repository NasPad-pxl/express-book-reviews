// Task 7: Login as a Registered user
// (Inside your auth_users.js or server file)
reg_users.post("/login", (req,res) => {
  const { username, password } = req.body;
  // ... Validate user against 'users' array ...
  // ... Generate JWT token and save to session ...
  return res.status(200).json({message: "User successfully logged in"});
});

// Task 8: Add/Modify a book review
reg_users.put("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review; // or req.body.review
  const username = req.session.authorization.username; // Retrieved from session
  
  if (books[isbn]) {
      books[isbn].reviews[username] = review;
      return res.status(200).json({message: "Review added/updated successfully"});
  }
  return res.status(404).json({message: "Book not found"});
});

// Task 9: Delete book review
reg_users.delete("/auth/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization.username;
  
  if (books[isbn]) {
      delete books[isbn].reviews[username];
      return res.status(200).json({message: "Review deleted successfully"});
  }
  return res.status(404).json({message: "Book not found"});
});