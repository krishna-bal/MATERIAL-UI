import "./SearchBox.css";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";

export default function SearchBox({ updateWeatherInfo }) {
  let [city, setCity] = useState("");
  let [found, setFound] = useState(true);

  const API_KEY = "e67ac504a76429eaa9035d6d4270ef42";
  const API_URL = `https://api.openweathermap.org/data/2.5/weather`;

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let data = await response.json();
      let result = {
        city: city,
        temp: data.main.temp,
        tempMin: data.main.temp_min,
        tempMax: data.main.temp_max,
        humidity: data.main.humidity,
        feelsLike: data.main.feels_like,
        weather: data.weather[0].description,
      };
      setFound(true);
      return result;
    } catch (err) {
      throw err;
    }
  };

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    setCity("");
    try {
      let weatherInfo = await getWeatherInfo();
      updateWeatherInfo(weatherInfo);
    } catch (err) {
      console.log("City not found");
      setFound(false);
    }
  };

  return (
    <div className="searchBox">
      <Typography>
        <h2>Radhe Radhe</h2>
        <h3>Search for the weather</h3>
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button
          variant="contained"
          type="submit"
        >
          Search
        </Button>
        <br />
        <br />
        {found ? (
          ""
        ) : (
          <Alert
            variant="filled"
            severity="error"
            style={{
              display: "flex",
              justifyContent: "center",
              width: "60vw",
              margin: "auto",
            }}
          >
            city not found
          </Alert>
        )}
        <br />
        <br />
      </form>
    </div>
  );
}
