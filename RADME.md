# Rain Check

A simple web application that checks if it will rain tomorrow in a user's specified location using the OpenWeatherMap API.

## Features

- Check rain forecast for any location
- Detailed hourly forecast for tomorrow
- Clean, responsive interface

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Create a `.env` file with your OpenWeatherMap API key:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   PORT=3000
   ```
4. Get your API key from [OpenWeatherMap](https://openweathermap.org/api)
5. Replace `your_api_key_here` with your actual API key in the `.env` file

## Usage

1. Start the server: `node server.js`
2. Visit `http://localhost:3000` in your browser
3. Enter a location to check the rain forecast

## How it Works

1. User enters a location name
2. Application uses OpenWeatherMap Geocoding API to get coordinates
3. Application uses OpenWeatherMap 5-day/3-hour forecast API to get weather data
4. Application filters data for tomorrow's date
5. Application checks if any forecast entries contain rain or drizzle conditions
6. Results are displayed with detailed hourly forecast

## Dependencies

- express: Web framework
- ejs: Template engine
- axios: HTTP client
- dotenv: Environment variable management
