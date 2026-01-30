// Wait for the page to fully load
document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.querySelector('button');
    const searchInput = document.querySelector('input');

    searchBtn.addEventListener('click', () => {
        const location = searchInput.value;
        
        if (location === "") {
            alert("Please enter a location to find your luxury estate.");
        } else {
            alert("Searching our premium listings in " + location + "...");
            // In a real app, this is where we would filter our database!
        }
    });
});
const contactForm = document.getElementById('contact-form');

if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stops the page from refreshing
        alert("Thank you for reaching out to Elite Estates. Our luxury concierge will contact you shortly.");
        contactForm.reset(); // Clears the form
    });
}
