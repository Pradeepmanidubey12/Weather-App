# Weather App

A responsive Weather Application built using HTML, CSS, JavaScript, Node.js, and Express.js. It allows users to search for a city and view real-time weather information using the OpenWeatherMap API.

The application follows a frontend-backend architecture, with the frontend deployed on GitHub Pages and the backend hosted on Render.

## Features

- Search weather information by city name.
- Display current temperature and weather conditions.
- Show humidity and wind speed.
- Dynamic weather icons based on weather conditions.
- Responsive user interface.
- Asynchronous API requests using JavaScript Fetch API.
- Backend error handling.
- Secure API key management using environment variables.

## Tech Stack

**Frontend:** HTML5, CSS3, JavaScript

**Backend:** Node.js, Express.js

**API:** OpenWeatherMap API

**Deployment:** GitHub Pages (Frontend), Render (Backend)

## Project Architecture

- **Frontend:** Hosted on GitHub Pages.
- **Backend:** Hosted on Render.
- **API Integration:** The frontend communicates with the backend using the Fetch API.
- **API Security:** The OpenWeatherMap API key is stored in backend environment variables and is not exposed in frontend source code.

## Installation & Setup

**1. Clone the Repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the Project Directory**

```bash
cd Weather-App
```

**3. Install Dependencies**

```bash
npm install
```

**4. Configure Environment Variables**

Create a `.env` file in the backend directory:

```ini
OPENWEATHER_API_KEY=your_api_key_here
```

**5. Start the Backend Server**

```bash
npm start
```

**6. Run the Frontend**

Open the frontend using a local development server.

**Note:** Make sure the frontend is configured to communicate with the correct backend URL.

## Environment Variables

| Variable | Description |
|---|---|
| `OPENWEATHER_API_KEY` | OpenWeatherMap API key |

Never commit your `.env` file or expose your API credentials on GitHub.

## Deployment

The application is deployed using two separate platforms:

- **Frontend:** GitHub Pages
- **Backend:** Render

The frontend sends weather requests to the deployed backend, which retrieves and processes data from the OpenWeatherMap API.

## References & Resources

- [YouTube Tutorial](https://youtu.be/MIYQR-Ybrn4?si=6OJMUwoZQ1O3wq0j) – Used as a learning reference during development.
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Express.js Documentation](https://expressjs.com/)
- [OpenWeatherMap API Documentation](https://openweathermap.org/api)

**Note:** This project was developed independently with the help of the above learning resources and ChatGPT for guidance and problem-solving.

## Image Credits

- Image resources: [Freepik](https://www.freepik.com/)

## Author

**Pradeep Mani Dubey**

GitHub: [Pradeepmanidubey12](https://github.com/Pradeepmanidubey12)