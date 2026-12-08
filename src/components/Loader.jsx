import WeatherLottie from "./WeatherLottie";

const Loader = () => {
    return (
       <div className="flex justify-center">
            <div className="panel animate-rise">
              <WeatherLottie kind="weather" name="cloudy" className="w-32 h-32 mx-auto" />
              <p className="text-[20px] font-semibold text-slate mt-1 mb-0">Getting your weather...</p>
            </div>
          </div>
    );
};

export default Loader;