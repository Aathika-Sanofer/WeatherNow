// Select the search form
const searchForm = document.querySelector(".search-form");

// Listen for form submission
searchForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get city name
    const city = document.getElementById("city").value.trim();

    // Check empty input
    if (city === "") {

        alert("Please enter a city name!");

    } else {

        alert("You searched for: " + city);

    }

});