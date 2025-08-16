// AIzaSyCnDRKWTkkSfqs-co-eW5HQWIES26U4Bpo

// document.getElementById("search-button").addEventListener("click", function() {
//     const searchValue = document.getElementById("location-search").value;
//     console.log("Search button clicked with value:", searchValue);
// });

// document.getElementById("location-search").addEventListener("input", function() {
//     const searchValue = this.value;
//     console.log("Search input changed to:", searchValue);
// });

// function getWeather() {
//     const apiKey = "d54d834f89c64efba62115527251508";
//         const city = document.getElementById("location-search").value.trim();
// $.ajax({
//   url: 'https://api.weatherapi.com/v1/forecast.json' + apiKey +searchValue, // Replace with your API URL
//   type: 'GET',
//   dataType: 'json',
//   success: function(data) {
//     console.log('Data received:', data);
//   },
//   error: function(xhr, status, error) {
//     console.error('Error:', error);
//   }
// });
//     }
 const apiKey = "d54d834f89c64efba62115527251508";

    function getWeather() {
      const city = document.getElementById("location-search").value.trim();

      if (!city) {
        document.getElementById("weather").innerText = "Please enter a city name.";
        return;
      }

      const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1&aqi=no&alerts=no`;

      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          console.log('Data received:', data);

          const temp = data.current.temp_c;
          const condition = data.current.condition.text;
          const icon = data.current.condition.icon;

          document.getElementById('weather').innerHTML = `
            <h2>${city}</h2>
            <p>Temperature: ${temp}°C</p>
            <p>Condition: ${condition} <img src="https:${icon}" alt="${condition}"></p>
          `;
        })
        .catch(error => {
          console.error('Error fetching data:', error);
          document.getElementById('weather').innerText = "Could not fetch weather data. Please try again.";
        });
    }