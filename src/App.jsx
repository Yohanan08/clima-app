import { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "7af116e9577c4848e91edb81965cf2ee"; // 👈 reemplaza con tu API Key real

  const fetchWeather = async () => {
    if (!city) {
      setError("Por favor, escribe una ciudad");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );

      if (!response.ok) {
        throw new Error("Ciudad no encontrada");
      }

      const data = await response.json();
      setWeather(data);
      setError("");
      // Guarda la última ciudad en localStorage
      localStorage.setItem("lastCity", city);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Cargar última ciudad buscada automáticamente
  useState(() => {
    const last = localStorage.getItem("lastCity");
    if (last) {
      setCity(last);
      setTimeout(() => fetchWeather(), 500);
    }
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-indigo-600 text-white p-4">
      <h1 className="text-4xl font-bold mb-6">🌤️ Clima App</h1>

      {/* Input y botón */}
      <div className="flex space-x-2 mb-6 w-full max-w-md">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Escribe una ciudad..."
          className="flex-1 p-3 rounded-lg text-black focus:outline-none"
        />
        <button
          onClick={fetchWeather}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-4 py-2 rounded-lg"
        >
          Buscar
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <p className="italic animate-pulse text-lg">⏳ Buscando clima...</p>
      )}

      {/* Error */}
      {error && <p className="text-red-200 font-semibold">{error}</p>}

      {/* Resultado */}
      {weather && weather.main && !loading && (
        <div className="bg-white/20 backdrop-blur-md rounded-xl p-6 shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-2">
            {weather.name}, {weather.sys.country}
          </h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="icono clima"
            className="mx-auto"
          />
          <p className="text-lg mb-2 capitalize">
            🌡️ {weather.main.temp}°C | {weather.weather[0].description}
          </p>
          <p>💧 Humedad: {weather.main.humidity}%</p>
          <p>💨 Viento: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}