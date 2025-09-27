// Import required modules using ES module syntax
import dotenv from 'dotenv'; // Loads environment variables from .env file
import express from 'express'; // Express web framework
import axios from 'axios'; // HTTP client for API requests
import path from 'path'; // Node.js path utilities
import { fileURLToPath } from 'url'; // Utilities to get __dirname in ES modules

// Initialize dotenv to load environment variables
dotenv.config();

// Create an Express application
const app = express();

// Polyfill for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies (as sent by HTML forms)
app.use(express.urlencoded({ extended: true }));

// Route: Home page
app.get('/', (req, res) => {
  res.render('index.ejs');
});

// Route: Handle form submission to check for rain
app.post('/check-rain', async (req, res) => {
  try {
    const location = req.body.location; // Get location from form input
    const apiKey = process.env.OPENWEATHER_API_KEY; // Get API key from environment

    // Get coordinates for the location using OpenWeatherMap Geocoding API
    const geoResponse = await axios.get(
      `http://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`
    );

    // If no location found, render error
    if (geoResponse.data.length === 0) {
      return res.render('results', { error: 'Location not found. Please try again.' });
    }

    // Extract latitude and longitude from geocoding response
    const { lat, lon } = geoResponse.data[0];

    // Get weather forecast for the coordinates
    const weatherResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    // Calculate tomorrow's date string in YYYY-MM-DD format
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowDateString = tomorrow.toISOString().split('T')[0];

    // Filter forecasts for tomorrow
    const tomorrowForecasts = weatherResponse.data.list.filter(item =>
      item.dt_txt.includes(tomorrowDateString)
    );

    // Check if any forecast for tomorrow includes rain or drizzle
    const willRain = tomorrowForecasts.some(item =>
      item.weather.some(condition =>
        condition.main === 'Rain' || condition.main === 'Drizzle'
      )
    );

    // Render the result page with weather data
    res.render('results', {
      location: geoResponse.data[0].name,
      willRain,
      forecasts: tomorrowForecasts,
      error: null
    });

  } catch (error) {
    // Log error and render error page
    console.error(error);
    res.render('results', { error: 'An error occurred. Please try again later.' });
  }
});

// Start the server on the specified port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});