function getWeather() {
    let city = document.getElementById("cityInput").value.trim();
    let output = document.getElementById("output");

    if (city === "") {
        output.innerText = "Please enter a city name";
        return;
    }

    const apiKey = "35c1dcc23c71866baea1c43c12715501";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            // ✅ data is valid ONLY here
            console.log(data);

            if (data.cod != 200) {
                output.innerText = "City not found";
                return;
            }

            output.innerHTML = `
                City: ${data.name} <br>
                Temperature: ${data.main.temp} °C <br>
                Weather: ${data.weather[0].main}
            `;
        })
        .catch(error => {
            output.innerText = "Error fetching weather data";
            console.log(error);
        });
}


