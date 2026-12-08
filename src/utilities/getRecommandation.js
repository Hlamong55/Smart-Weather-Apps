
const makeAdvice = (type, label, text) => ({
  type,
  label,
  text,
});

export const getRecommandation = (weather) => {
  if (!weather) return undefined;

  const condition = String(
    weather.condition || ""
  ).trim().toLowerCase();

  // Existing get-weather.js uses "tempareture"
  const temperature = Number(weather.tempareture);
  const hasTemperature = Number.isFinite(temperature);

  switch (condition) {

    // =====================================
    // CLEAR / SUNNY
    // =====================================

    case "clear":
    case "mainly_clear":
      if (weather.icon === "clear_night") {
        return makeAdvice(
          "pleasant",
          "Clear Night",
          "The sky is clear tonight. Enjoy the evening and stay comfortable."
        );
      }

      if (hasTemperature && temperature >= 35) {
        return makeAdvice(
          "hot",
          "Hot Weather",
          "It's very hot outside. Drink water regularly and avoid prolonged direct sunlight."
        );
      }

      if (hasTemperature && temperature >= 28) {
        return makeAdvice(
          "warm",
          "Warm Weather",
          "It's warm outside. Stay hydrated and take breaks if you're outdoors."
        );
      }

      if (hasTemperature && temperature <= 12) {
        return makeAdvice(
          "cold",
          "Cold Weather",
          "It's cold outside. Wear warm clothing when you go out."
        );
      }

      return makeAdvice(
        "sunny",
        "Sunny",
        "It's a clear day outside. Enjoy the sunshine!"
      );

    // =====================================
    // CLOUDY
    // =====================================

    case "partly_cloudy":
      return makeAdvice(
        "cloudy",
        "Partly Cloudy",
        "It's partly cloudy outside. Have a great day!"
      );

    case "overcast":
      return makeAdvice(
        "cloudy",
        "Overcast",
        "The sky is overcast. You may want to carry an umbrella."
      );

    // =====================================
    // POOR VISIBILITY
    // =====================================

    case "smoke":
    case "haze":
    case "dust":
    case "mist":
      return makeAdvice(
        "fog",
        "Poor Visibility",
        "Visibility may be low outside. Drive carefully and avoid unnecessary outdoor activities."
      );

    case "fog":
    case "rime_fog":
      return makeAdvice(
        "fog",
        "Foggy",
        "It's foggy outside. Drive slowly and use fog lights if needed."
      );

    // =====================================
    // DRIZZLE / SHOWERS
    // =====================================

    case "drizzle":
    case "drizzle_rain":
    case "shower":
      return makeAdvice(
        "rain",
        "Drizzle / Showers",
        "Light precipitation is possible. Carry an umbrella when going outside."
      );

    // =====================================
    // FREEZING RAIN / DRIZZLE
    // =====================================

    case "freezing_drizzle":
    case "freezing_rain":
      return makeAdvice(
        "cold",
        "Freezing Precipitation",
        "Freezing rain or drizzle can make roads slippery. Avoid unnecessary travel."
      );

    // =====================================
    // RAIN
    // =====================================

    case "rain":
    case "rain_shower":
      return makeAdvice(
        "rain",
        "Rain",
        "It's rainy outside. Carry an umbrella and drive safely."
      );

    // =====================================
    // SNOW
    // =====================================

    case "snow":
    case "snow_shower":
    case "blowing_snow":
    case "snow_grains":
      return makeAdvice(
        "snow",
        "Snow",
        "It's snowing outside. Drive safely and wear warm clothes."
      );

    case "rain_snow":
    case "rain_snow_shower":
      return makeAdvice(
        "snow",
        "Rain and Snow",
        "Rain and snow are expected. Stay warm and travel carefully."
      );

    // =====================================
    // ICE / HAIL
    // =====================================

    case "ice_crystals":
    case "ice_pellets":
    case "hail":
    case "snow_hail":
      return makeAdvice(
        "cold",
        "Icy Weather",
        "Icy precipitation may make roads dangerous. Stay safe and avoid unnecessary travel."
      );

    // =====================================
    // THUNDERSTORM
    // =====================================

    case "thunderstorm":
    case "thunderstorm_hail":
      return makeAdvice(
        "rain",
        "Thunderstorm",
        "A thunderstorm is occurring or expected. Stay indoors and avoid open areas."
      );

    // =====================================
    // STRONG WINDS
    // =====================================

    case "squalls":
      return makeAdvice(
        "cloudy",
        "Strong Winds",
        "Strong wind gusts are possible. Secure loose objects and travel carefully."
      );

    // =====================================
    // SEVERE WEATHER
    // =====================================

    case "funnel_cloud":
      return makeAdvice(
        "rain",
        "Severe Weather",
        "A funnel cloud has been reported. Seek shelter and follow local weather alerts."
      );

    // =====================================
    // GENERAL PRECIPITATION
    // =====================================

    case "precipitation":
      return makeAdvice(
        "rain",
        "Precipitation",
        "Precipitation is possible. Check the weather before heading outside."
      );

    // =====================================
    // UNKNOWN CONDITION FALLBACK
    // =====================================

    default:
      if (hasTemperature && temperature >= 35) {
        return makeAdvice(
          "hot",
          "Hot Weather",
          "Stay hydrated and limit prolonged outdoor activity in the heat."
        );
      }

      if (hasTemperature && temperature >= 28) {
        return makeAdvice(
          "warm",
          "Warm Weather",
          "It's warm outside. Stay hydrated and dress comfortably."
        );
      }

      if (hasTemperature && temperature <= 12) {
        return makeAdvice(
          "cold",
          "Cold Weather",
          "It's cold outside. Wear warm clothing when going out."
        );
      }

      return makeAdvice(
        "pleasant",
        "Weather Update",
        "Check the latest weather forecast before heading outside."
      );
  }
};
