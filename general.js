const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async/await with Axios
async function getAllBooks() {
  const response = await axios.get(`${BASE_URL}/`);
  return response.data;
}

// Task 11: Search book by ISBN using Promise callbacks with Axios
function getBookByISBN(isbn) {
  return axios.get(`${BASE_URL}/isbn/${isbn}`).then((res) => res.data);
}

// Task 12: Search books by Author using async/await with Axios
async function getBooksByAuthor(author) {
  const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
  return response.data;
}

// Task 13: Search books by Title using async/await with Axios
async function getBooksByTitle(title) {
  const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
  return response.data;
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
};
