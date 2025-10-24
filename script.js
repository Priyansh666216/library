// Elements
const titleEl = document.getElementById("title");
const toggleTitle = document.getElementById("toggleTitle");
const openForm = document.getElementById("openForm");
const toggleTheme = document.getElementById("toggleTheme");
const bookList = document.getElementById("bookList");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

// Modal Elements
const bookFormModal = document.getElementById("bookFormModal");
const bookForm = document.getElementById("bookForm");
const bookTitle = document.getElementById("bookTitle");
const bookAuthor = document.getElementById("bookAuthor");
const bookCover = document.getElementById("bookCover");
const bookStatus = document.getElementById("bookStatus");
const cancelForm = document.getElementById("cancelForm");
const formHeading = document.getElementById("formHeading");
const coverPreview = document.getElementById("coverPreview");

let editingIndex = null;

// Load from localStorage or demo books
let books = JSON.parse(localStorage.getItem("books")) || [
  {
    cover: "https://covers.openlibrary.org/b/id/10521265-L.jpg",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    status: "available"
  },
  {
    cover: "https://covers.openlibrary.org/b/id/10958382-L.jpg",
    title: "1984",
    author: "George Orwell",
    status: "issued"
  },
  {
    cover: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    status: "available"
  }
];

// Save to localStorage
function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
}

// Render Books
function renderBooks() {
  bookList.innerHTML = "";
  const searchText = searchInput.value.toLowerCase();
  const filterStatus = statusFilter.value;

  const filtered = books.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText);
    const matchesStatus =
      filterStatus === "all" || book.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  filtered.forEach((book, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="p-2"><img src="${book.cover}" alt="${book.title}" class="w-12 h-16 object-cover rounded"></td>
      <td class="p-2">${book.title}</td>
      <td class="p-2">${book.author}</td>
      <td class="p-2 capitalize">${book.status}</td>
      <td class="p-2 flex space-x-2">
        <button onclick="editBook(${index})" class="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
        <button onclick="deleteBook(${index})" class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
      </td>
    `;
    bookList.appendChild(row);
  });
}

// Toggle Title
toggleTitle.addEventListener("click", () => {
  if (titleEl.textContent.includes("Digital Library")) {
    titleEl.textContent = "📖 My Book Collection";
  } else {
    titleEl.textContent = "📚 Digital Library";
  }
});

// Toggle Dark/Light Theme
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("bg-gray-900");
  document.body.classList.toggle("text-white");
  document.body.classList.toggle("bg-gray-100");
  document.body.classList.toggle("text-gray-900");

  statusFilter.classList.toggle("dark:bg-gray-700");
  statusFilter.classList.toggle("dark:text-white");

  if (toggleTheme.textContent.includes("Dark")) {
    toggleTheme.textContent = "☀ Light";
  } else {
    toggleTheme.textContent = "🌙 Dark";
  }
});

// Open Modal for Add
openForm.addEventListener("click", () => {
  bookForm.reset();
  coverPreview.src = "";
  editingIndex = null;
  formHeading.textContent = "Add New Book";
  bookFormModal.classList.remove("hidden");
});

// Close Modal
cancelForm.addEventListener("click", () => {
  bookFormModal.classList.add("hidden");
});

// Cover Preview
bookCover.addEventListener("input", () => {
  coverPreview.src = bookCover.value;
});

// Submit Form
bookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newBook = {
    cover: bookCover.value,
    title: bookTitle.value,
    author: bookAuthor.value,
    status: bookStatus.value
  };

  if (editingIndex !== null) {
    books[editingIndex] = newBook;
    editingIndex = null;
  } else {
    books.push(newBook);
  }

  saveBooks();
  renderBooks();
  bookForm.reset();
  coverPreview.src = "";
  bookFormModal.classList.add("hidden");
});

// Edit Book
function editBook(index) {
  const book = books[index];
  editingIndex = index;

  bookTitle.value = book.title;
  bookAuthor.value = book.author;
  bookCover.value = book.cover;
  bookStatus.value = book.status;
  coverPreview.src = book.cover;

  formHeading.textContent = "Edit Book";
  bookFormModal.classList.remove("hidden");
}

// Delete Book
function deleteBook(index) {
  if (confirm("Are you sure you want to delete this book?")) {
    books.splice(index, 1);
    saveBooks();
    renderBooks();
  }
}

// Search + Filter
searchInput.addEventListener("input", renderBooks);
statusFilter.addEventListener("change", renderBooks);

// Initial Render
renderBooks();