import Card from "@mui/material/Card";

import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";

import Typography from "@mui/material/Typography";
import "./InfoBox.css";
export default function InfoBox({ info }) {
  const HOT_URL =
  "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

const COLD_URL =
  "https://plus.unsplash.com/premium_photo-1675715923850-b5be1d5d71a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29sZHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

const RAIN_URL =
  "https://images.unsplash.com/photo-1496034663057-6245f11be793?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww";

const CLOUD_URL =
  "https://plus.unsplash.com/premium_photo-1667689956673-8737a299aa8c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xvdWR5JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

const CLEAR_URL =
  "https://images.unsplash.com/photo-1691848746386-d5de9f5c05a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y2xlYXIlMjB3ZWF0aGVyfGVufDB8fDB8fHww";

const THUNDER_URL =
  "https://images.unsplash.com/photo-1429552077091-836152271555?q=80&w=385&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const SNOW_URL =
  "https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c25vdyUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

const MIST_URL =
  "https://images.unsplash.com/photo-1535025075092-5a1cf795130b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWlzdHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

const getWeatherImage = () => {
  const temp = info.temp;
  const humidity = info.humidity;

  // Rainy / very humid
  if (humidity >= 85) return RAIN_URL;

  // Cold
  if (temp <= 10) return COLD_URL;

  // Snow-like conditions
  if (temp <= 0) return SNOW_URL;

  // Mist / fog
  if (humidity >= 70 && temp <= 20) return MIST_URL;

  // Thunderstorm-like conditions
  if (humidity >= 80 && temp >= 25) return THUNDER_URL;

  // Hot weather
  if (temp >= 35) return HOT_URL;

  // Cloudy
  if (humidity >= 50) return CLOUD_URL;

  // Clear weather
  return CLEAR_URL;
};
  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              getWeatherImage()
            }
            title="Weather Info"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <p>
                Temperature=<b>{info.temp}&deg;C</b>
              </p>
              <p>
                Humidity=<b>{info.humidity}</b>
              </p>
              <p>
                Min Temperature=<b>{info.tempMin}&deg;C</b>
              </p>
              <p>
                Max Temperature=<b>{info.tempMax}&deg;C</b>
              </p>
              <p>
                The Weather Feels Like=<b>{info.feelsLike}&deg;C</b>
              </p>
              <h4>
                Weather seems like <i>{info.weather}</i>
              </h4>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
