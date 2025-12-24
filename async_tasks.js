const axios = require('axios');
const url = "http://localhost:5000";

// Task 10: Get all books (Async/Await)
async function getAllBooks() {
    try {
        const response = await axios.get(url + "/");
        console.log("--- Task 10: All Books ---");
        console.log(response.data);
    } catch (error) { console.error(error); }
}

// Task 11: Get by ISBN (Promises)
function getByISBN(isbn) {
    axios.get(url + "/isbn/" + isbn)
        .then(res => {
            console.log("--- Task 11: Book by ISBN ---");
            console.log(res.data);
        })
        .catch(err => console.error(err));
}

// Task 12: Get by Author (Async/Await)
async function getByAuthor(author) {
    try {
        const response = await axios.get(url + "/author/" + author);
        console.log("--- Task 12: Book by Author ---");
        console.log(response.data);
    } catch (error) { console.error(error); }
}

// Task 13: Get by Title (Promises)
function getByTitle(title) {
    axios.get(url + "/title/" + title)
        .then(res => {
            console.log("--- Task 13: Book by Title ---");
            console.log(res.data);
        })
        .catch(err => console.error(err));
}

// Run the functions
getAllBooks();
getByISBN(1);
getByAuthor("Chinua Achebe");
getByTitle("Fairy tales");