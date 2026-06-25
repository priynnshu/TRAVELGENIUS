const API_KEY = "ed4f6abe5120ec0d3fe64bb483c016ee";

export async function getWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather");
  }

  return await response.json();
}