import { Link, useLocation } from "react-router";
import { getWeather } from "../services/get-weather";
import { useEffect, useState } from "react";
import WeatherCard from "../components/WeatherCard";
import WeatherType from "../components/WeatherType";
import RecommandationCard from "../components/RecommandationCard";
import { getRecommandation } from "../utilities/getRecommandation";
import Loader from "../components/Loader";
import LocationModal from "../components/LocationModal";

const Weather = () => {
  const value = useLocation();
  const place = value.state.location;
  const [weather, setWeather] = useState(null);
  // console.log("weather", weather);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!place) {
      return;
    }

    const fetchWeather = async () => {
      setLoading(true);
      try {
        const result = await getWeather(place);
        console.log(result);
        setWeather(result);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
        setOpen(false);
      }
    };

    fetchWeather();
  }, [place]);

  return (
    <div className="max-w-6xl mx-auto">
      <header>
        {!loading && (
          <div className="flex items-center justify-between mb-5">
            <div className="border-2 border-blue-400 rounded-full px-2 py-1 hover:scale-105 transition-all hover:border-4">
              <Link to={"/"}>Back To Home</Link>
            </div>

            <div>
              <h1 className="text-3xl font-black text-blue-300">
                NextLevel <span className="text-blue-600">Weather</span>
              </h1>
            </div>

            <div>
                <button
                onClick={() => setOpen(true)}
                 className="text-base font-medium px-3 py-2 bg-blue-600 rounded-full text-white hover:scale-105 transition-all hover:bg-blue-800"
                type="button">Change Location</button>
            </div>
          </div>
        )}
      </header>

      {loading ? (
        <Loader></Loader>
      ) : (
        <div className="grid md:grid-cols-2 gap-10">
          {/* left div */}
          <div className="space-y-3">
            <div>
              {/* weather card */}
              <WeatherCard weather={weather} place={place}></WeatherCard>
            </div>

            {/* recommandation card */}
            <RecommandationCard
              recommandation={getRecommandation(weather)}
            ></RecommandationCard>
          </div>

          {/* right div - weather type card */}
          <WeatherType weather={weather} place={place}></WeatherType>
        </div>
      )}

      { open && <LocationModal onClose={() => setOpen(false)}></LocationModal>}
    </div>
  );
};

export default Weather;
