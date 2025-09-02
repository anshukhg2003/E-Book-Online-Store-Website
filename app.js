// Select elements
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navRight = document.querySelector('.nav-right');

// Function to toggle mobile menu
menuToggle.addEventListener('click', () => {
    // Toggle nav links visibility
    navLinks.classList.toggle('active');

    // Clone the user button from nav-right and append to nav-links if not already added
    if (!document.querySelector('.nav-links .user-mobile')) {
        const userClone = navRight.querySelector('.signup-btn').cloneNode(true);
        userClone.classList.add('user-mobile');
        const li = document.createElement('li');
        li.appendChild(userClone);
        navLinks.appendChild(li);
    }
});

// Optional: Close menu when clicking a link
navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        navLinks.classList.remove('active');
    }
});



/*Searching books*/


function searchBook() {
    const input = document.getElementById("searchInput").value.toLowerCase().trim();
    const books = document.querySelectorAll(".book-card");

    books.forEach(book=> {
        const title = book.querySelector("h3").innerText.toLowerCase();
        const author = book.querySelector("p").innerText.toLowerCase();

       if (input == "") {
        book.style.display = "block";
       } else if (title.includes(input)|| author.includes(input)) {
        book.style.display = "block";
       } else {
        book.style.display = "none";
       }
    });
}

