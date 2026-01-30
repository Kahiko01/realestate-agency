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
async function fetchListings() {
    try {
        const response = await fetch('http://127.0.0.1');
        const data = await response.json();
        console.log("Luxury Data Received:", data);
        
        // This is where we would inject the data into the HTML
    } catch (error) {
        console.error("Connection to backend failed:", error);
    }
}

async function fetchListings() {
    const response = await fetch('http://127.0.0.1');
    const data = await response.json();
    const container = document.getElementById('listings');

    container.innerHTML = ''; // Clear loading text

    data.forEach(house => {
        container.innerHTML += `
            <div class="property-card">
               // Inside your data.forEach loop, change the image div to this:
<div class="property-image" style="background-image: url('${house.img}')"></div>

                <div class="property-info">
                    <p class="price">${house.price}</p>
                    <h3>${house.name}</h3>
                    <p class="details">${house.specs}</p>
                    <button class="view-btn">View Details</button>
                </div>
            </div>
        `;
    });
}
fetchListings();

