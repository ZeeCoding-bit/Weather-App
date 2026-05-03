// 🌥️ Create random clouds
const sky = document.getElementById("sky");

for (let i = 0; i < 10; i++) {
  let cloud = document.createElement("div");
  cloud.classList.add("cloud");

  // random position
  cloud.style.top = Math.random() * (window.innerHeight - 100) + "px";
  cloud.style.left = Math.random() * (window.innerWidth - 200) + "px";

  // random size
  let scale = 0.5 + Math.random();
  cloud.style.transform = `scale(${scale})`;

  sky.appendChild(cloud);
}


// 🌦️ Weather function
async function getWeather() {
  const city = document.getElementById("city").value;

  if (!city) {
    alert("Enter a city");
    return;
  }

  try {
    // Step 1: city → coords
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found!");
      return;
    }

    const { latitude, longitude, name } = geoData.results[0];

    // Step 2: weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherRes.json();

    const weather = weatherData.current_weather;

    document.getElementById("cityName").innerText = name;
    document.getElementById("temp").innerText =
      `Temperature: ${weather.temperature}°C`;
    document.getElementById("wind").innerText =
      `Wind: ${weather.windspeed} km/h`;

  } catch (err) {
    console.error(err);
    alert("Something went wrong!");
  }
}