const API_KEY = "dd7eb79cecbff0536db992d6bd6aa6b8";

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const errorEl = document.getElementById("error");
    const card = document.getElementById("weatherCard");

    if (!city) {
        errorEl.textContent = "Please enter a city name.";
        card.classList.add("hidden");
        return;
    }

    errorEl.textContent = "Loading...";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                if (response.status === 404) throw new Error("City not found!");
                if (response.status === 401) throw new Error("Invalid API key!");
                throw new Error("Something went wrong!");
            }
            return response.json();
        })
        .then(data => {
            document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
            document.getElementById("description").textContent = data.weather[0].description;
            document.getElementById("temp").textContent = data.main.temp;
            document.getElementById("humidity").textContent = data.main.humidity;

            card.classList.remove("hidden");
            errorEl.textContent = "";
        })
        .catch(err => {
            errorEl.textContent = err.message;
            card.classList.add("hidden");
        });
}

