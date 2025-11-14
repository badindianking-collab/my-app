async function getWeather() {
  const location = document.getElementById('locationInput').value.trim();
  const card = document.getElementById('weatherCard');

  if (!location) {
    card.innerHTML = '<p style="color:red;">Please enter a location.</p>';
    return;
  }

  const apiKey = "45f7cee843634fd2bfe135531251311";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();

    const { name, country, lat, lon } = data.location;
    const { temp_c, condition, localtime } = data.current;

    // Gradient background based on temperature
    const body = document.body;
    if (temp_c < 10) body.style.background = 'linear-gradient(135deg, #74ebd5, #acb6e5)';
    else if (temp_c < 25) body.style.background = 'linear-gradient(135deg, #f093fb, #f5576c)';
    else body.style.background = 'linear-gradient(135deg, #f6d365, #fda085)';

    // Temperature color
    const tempColor = temp_c < 15 ? 'blue' : temp_c < 25 ? 'orange' : 'red';

    // Show a static map from OpenStreetMap tiles (free, no API key)
    const mapURL = `https://static-maps.yandex.ru/1.x/?ll=${lon},${lat}&size=300,200&z=4&l=map`;

    card.style.backgroundImage = `url('${mapURL}')`;

    // Parse localtime to show hours and minutes
    const time = new Date(localtime);
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');

    card.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p class="temp" style="color:${tempColor}">${temp_c}°C</p>
      <p class="condition">${condition.text}</p>
      <p class="local-time">🕒 Local Time: ${hours}:${minutes}</p>
      <img src="https:${condition.icon}" alt="${condition.text}" />
    `;
  } catch (err) {
    card.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
}
