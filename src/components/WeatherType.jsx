
import { Thermometer } from "lucide-react";
import {
  getWeatherTheme,
  getWeatherAnimationName,
} from "../utilities/getTheme";

import WeatherLottie from "./WeatherLottie";

export default function WeatherType({ weather, place }) {

  // ========================================
  // SHARED WEATHER CONDITION MAPPING
  // ========================================

  const animationName =
    getWeatherAnimationName(weather);

  // ========================================
  // WEATHER THEME
  // ========================================

  const theme = getWeatherTheme(
    weather?.icon,
    weather?.condition
  );

  const label =
    weather?.conditionLabel ||
    weather?.description;

  const chipClass =
    "inline-flex items-center gap-2 text-[13px] font-semibold rounded-full px-[14px] py-2";

  return (
    <section
      className="relative overflow-hidden w-full rounded-card shadow-lg-soft ring-1 ring-inset ring-white/40 px-7 py-8 max-[480px]:px-5 max-[480px]:py-6 animate-rise [animation-delay:80ms]"
      style={{
        background: theme.sky,
      }}
    >

      {/* BACKGROUND ACCENT */}

      <span
        className="absolute left-1/2 top-[42%] w-90 h-90 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl pointer-events-none"
        style={{
          background: theme.accent,
          opacity: 0.24,
        }}
        aria-hidden="true"
      />

      <span
        className="absolute -bottom-20 -right-16 w-64 h-64 rounded-full bg-white opacity-40 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* MAIN CONTENT */}

      <div className="relative flex flex-col items-center text-center">

        {/* LOCATION */}

        <span
          className="rounded-2xl p-1.5"
          style={{
            background: theme.chip,
            color: theme.ink,
          }}
        >
          <span className="w-1.75 h-1.75 rounded-full bg-current animate-pulse" />

          Live in {place?.name}
        </span>

        {/* ========================================
            WEATHER CONDITION ANIMATION
        ======================================== */}

        {animationName ? (
          <WeatherLottie
            kind="weather"
            name={animationName}
            className="my-1 w-67.5 h-67.5 max-[480px]:w-47.5 max-[480px]:h-47.5"
          />
        ) : (
          <div
            className="my-1 w-67.5 h-67.5 max-[480px]:w-47.5 max-[480px]:h-47.5 animate-pulse"
            aria-label="Loading weather animation"
          />
        )}

        {/* WEATHER CONDITION */}

        <h3
          className="font-display text-[32px] max-[480px]:text-[25px] font-bold leading-tight m-0"
          style={{
            color: theme.ink,
          }}
        >
          {label}
        </h3>

        {/* DESCRIPTION */}

        <p
          className="text-[15px] mt-1 mb-5 m-0"
          style={{
            color: theme.inkSoft,
          }}
        >
          {weather?.description}
        </p>

        {/* FEELS LIKE */}

        <div className="flex flex-wrap justify-center gap-2">
          <span
            className={chipClass}
            style={{
              background: theme.chip,
              color: theme.ink,
            }}
          >
            <Thermometer
              size={15}
              strokeWidth={2.5}
            />

            Feels like {weather?.feelsLike}°C
          </span>
        </div>

      </div>
    </section>
  );
}
