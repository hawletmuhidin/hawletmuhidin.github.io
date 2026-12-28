
// Display a welcome message in the browser console
console.log("Welcome to my professional portfolio!");

// Highlight the current year in the footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} My Professional Portfolio.`;
}
