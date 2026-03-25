const apiKey = "API_KEY";

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const card = document.getElementById("weatherCard");

    if (!city) {
        error.innerText = "⚠ Please enter a city";
        return;
    }

    loading.innerText = "⏳ Loading...";
    error.innerText = "";
    card.classList.add("hidden");

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        const data = await res.json();

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        loading.innerText = "";

        const icon = data.weather[0].icon;

        card.innerHTML = `
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
            <div class="temp">${data.main.temp}°C</div>
            <p>${data.weather[0].description}</p>

            <div class="details">
                <div>💧 ${data.main.humidity}%</div>
                <div>🌬 ${data.wind.speed} m/s</div>
                <div>📊 ${data.main.pressure}</div>
            </div>
        `;

        card.classList.remove("hidden");

    } catch (err) {
        loading.innerText = "";
        error.innerText = "❌ " + err.message;
    }
}

// ENTER key support
document.getElementById("city").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        getWeather();
    }
});