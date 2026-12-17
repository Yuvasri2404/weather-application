# Weather Application 🌦️

## Project Description
A responsive Weather Application built using HTML, CSS, and JavaScript. It fetches real-time weather information using the Open-Meteo API and displays weather details based on the user's selected city.

## Features
- Search weather by city name.
- City name suggestions using a dropdown.
- Displays real-time temperature.
- Displays weather conditions with emojis.
- Shows humidity percentage.
- Shows wind speed.
- Loading indicator while fetching data.
- Error message for invalid city names.
- Supports Enter key and Search button.
- Responsive user interface.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Fetch API
- Open-Meteo API
- JSON

## APIs Used

### 1. Geocoding API
Converts the city name into latitude and longitude.

https://geocoding-api.open-meteo.com/v1/search

### 2. Weather Forecast API
Fetches current weather information using latitude and longitude.

https://api.open-meteo.com/v1/forecast

## How It Works
1. User enters a city name.
2. JavaScript sends a request to the Geocoding API.
3. The API returns the city's latitude and longitude.
4. JavaScript sends another request to the Weather API.
5. The API returns current weather information in JSON format.
6. JavaScript processes the response.
7. Weather details are displayed on the webpage.

## Project Structure

```text
Weather-App/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run
1. Download or clone the project.
2. Open the project folder.
3. Open `index.html` in your browser.
4. Enter a city name.
5. Click the Search button to view weather information.

## Concepts Learned
- API Integration
- REST API
- JSON
- HTTP Requests
- Fetch API
- Promises
- Async/Await
- Try/Catch
- DOM Manipulation
- Event Listeners
- JavaScript Functions
- Arrays and Loops
- Error Handling

## API Provider
Open-Meteo: https://open-meteo.com/

## Author
Developed as a JavaScript API Integration learning project.