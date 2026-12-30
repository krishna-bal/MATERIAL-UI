import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({ info }) {
  const RAIN =
    "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  const HOT =
    "https://images.unsplash.com/photo-1462524500090-89443873e2b4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  const COLD =
    "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

  return (
    <div className="infoBox">
      <Card sx={{ maxWidth: 345 }}>
        <CardMedia
          sx={{ height: 140 }}
          image={info.humidity > 70 ? RAIN : info.temp > 15 ? HOT : COLD}
          title="green iguana"
        />
        <CardContent>
          <Typography
            gutterBottom
            variant="h5"
            component="div"
          >
            {info.city} &nbsp;
            {info.humidity > 70 ? <ThunderstormIcon/> : info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon/>}
          </Typography>
          <Typography
            variant="body2"
            component="div"
            sx={{ color: "text.secondary" }}
          >
            <div className="weather">
              <p>Temperature : {info.temp}&deg;C</p>
              <p>Min Temperature : {info.tempMin}&deg;C</p>
              <p>Max Temperature : {info.tempMax}&deg;C</p>
              <p>Humidity : {info.humidity}</p>
              <p>
                Weather can be described as <i>{info.weather}</i> and feels like{" "}
                {info.feelsLike}&deg;C
              </p>
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
