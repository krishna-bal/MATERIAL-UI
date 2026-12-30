import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function Weather() {
  let [weatherInfo, setWeatherInfo] = useState({
    city: "Vrindavan",
    feelsLike: 15.04,
    humidity: 35,
    temp: 16.43,
    tempMax: 16.43,
    tempMin: 16.43,
    weather: "broken clouds",
  });

  let updateWeatherInfo = (info) => {
    setWeatherInfo(info);
  };

  return (
    <>
      <SearchBox updateWeatherInfo={updateWeatherInfo} />
      <InfoBox info={weatherInfo} />
    </>
  );
}
