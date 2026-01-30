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
