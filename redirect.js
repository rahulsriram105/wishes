// List of your HTML pages in order
const pages = ["prans1.html", "prans2.html", "prans3.html", "prans4.html"];

// Find the current page's index
const currentPage = window.location.pathname.split("/").pop();
const currentIndex = pages.indexOf(currentPage);

// Redirect to the next page after 5 seconds (if there is one)
if (currentIndex !== -1 && currentIndex < pages.length - 1) {
    setTimeout(() => {
        window.location.href = pages[currentIndex + 1];
    }, 5000); // 5000 ms = 5 seconds
}
