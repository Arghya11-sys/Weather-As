
// import './App.css'
// import { CloudRain, Droplet, GlassWater, Search, Sun, Wind } from "lucide-react";
// import axios from "axios";

// const popularCities = [
//   "Mumbai","Delhi","Bangalore","Hyderabad","Ahmedabad","Chennai","Kolkata","Surat","Pune","Jaipur","Kanpur","Lucknow",
//   "Nagpur","Indore","Thane","Bhopal","Visakhapatnam","Patna","Vadodara","Jodhpur","Gourgaon","Chandigarh","Noida","Agra",
//   "Nashik","Faridabad","Meerut","Rajkot","Varanasi","Srinagar","Aurangabad","Dhanbad","Amritsar","Navi Mumbai","Allahabad",
//   "Ranchi","Howrah","Coimbatore","Jabalpur","Gwalior","Thiruvananthapuram","Salem","Mysore","Guwahati","Aligarh","Jalandhar","Bhavnagar",
//   "Moradabad","Gurgaon","Solapur","Hubli-Dharwad","Tiruchirappalli","Bareilly","Mangalore","Jamshedpur","Bhubaneswar","Warangal","Cuttack",
//   "Firozabad","Udaipur","Kota","Siliguri","Guntur","Amravati","Madanapalle","Bhiwandi","Rourkela","Nanded","Kolhapur","Ajmer","Akola",
//   "Gulbarga","Jhansi","Ujjain","Ludhiana","Panipat","Davangere","Dehradun","Asansol","Rae Bareli","Kurnool","Rajahmundry",
//   "Bardhaman","Muzaffarpur","Ahmednagar","Bilaspur","Mathura","Chandrapur","Panvel","Ratlam","Dhule","Rohtak","Lakadh",
//   "New york","Los Angeles","Chicago","Houston","Phoenix","Philadelphia","San Antonio","San Diego","Dallas","San Jose",
//   "London","Birmingham","Leeds","Glasgow","Sheffield","Bradford","Liverpool","Edinburgh","Manchester","Bristol",
//   "Madrid","Barcelona","Valencia","Seville","Zaragoza","Málaga","Murcia","Palma de Mallorca","Las Palmas de Gran Canaria","Bilbao",
//   "Berlin","Hamburg","Munich","Cologne","Frankfurt","Stuttgart","Düsseldorf","Dortmund","Essen","Leipzig",
//   "Dhaka","Chittagong","Khulna","Rajshahi","Sylhet","Barisal","Comilla","Narail","Cox's Bazar","Patuakhali",
//   "Lahore","Faisalabad","Rawalpindi","Multan","Gujranwala","Peshawar","Quetta","Islamabad","Sialkot","Bahawalpur",
//   "Thimphu","Phuntsholing","Punakha","Paro","Wangdue Phodrang","Gasa","Haa","Lhuntse","Mongar","Pemagatshel",
//   "Paris","Marseille","Lyon","Toulouse","Nice","Nantes","Strasbourg","Montpellier","Bordeaux","Lille","Rennes",
//   "Rome","Milan","Naples","Turin","Palermo","Genoa","Bologna","Florence","Venice","Verona","Messina",
//   "Rio de Janeiro","São Paulo","Brasília","Salvador","Fortaleza","Belo Horizonte","Manaus","Curitiba","Recife","Porto Alegre","Belém",
//   "Bueanos Aires","Córdoba","Rosario","Mendoza","La Plata","San Miguel de Tucumán","Mar del Plata","Salta","Santa Fe","Corrientes", 
// ]

// function App() {

//     const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY;
//     const [suggestions, setSuggestions] = useState([]);
//     const [city, setCity] = useState("");
//     const [weatherData, setWeatherData] = useState(null);

//     const handleSearchChange = (e) =>{
//       const value = e.target.value
//       setCity(value);
//       if(value.length > 0){
//         const matches =  popularCities.filter((c)=>c.toLowerCase().startsWith(value.toLowerCase())).slice(0,5);
//         setSuggestions(matches)
//       }else{
//         setSuggestions([]);
//       }
//     }
  
//     const getweatherData = async (cityName = city) =>{
//       const selectedCity = popularCities.find((c)=>c.toLowerCase() === cityName.toLowerCase())
//       if(!selectedCity){
//         alert("Please select a city from the suggestions");
//       }
//       try{
//         const response = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${selectedCity}&appid=${apiKey}`)
//         setWeatherData(response.data);
//         setCity("");
//         setSuggestions([]);
//       } catch (error) {
//         console.error("Error fetching weather data:", error);
//       }
//     }

//     const handleSuggestion = (suggestion) => {
//       setCity(suggestion);
//       getweatherData(suggestion);
//     };

//     const getIcon = (main) =>{
//       switch(main){
//         case 'Clear':
//         return <Sun size={80} strokeWidth={1.5}/>
//         case 'Clouds':
//         return <CloudRain size={80} strokeWidth={1.5}/>
//         case 'Rain':
//         case 'Drizzle':
//         return <CloudRain size={80} strokeWidth={1.5}/>
//         case 'Snow':
//         return <CloudRain className='rotate-45' size={80} strokeWidth={1.5}/>
//         case 'Thunderstorm':
//         return <CloudRain className='animate-pulse' size={80} strokeWidth={1.5}/>
//         case 'Mist':
//         case 'Fog':
//         return <Wind size={80} strokeWidth={1.5} />
//         default:
//         return <CloudRain size={80} strokeWidth={1.5} />
//       }
//     }

//   return (
//     <div>
//       <div className="relative flex justify-center items-center px-4 min-h-screen bg-weather-gradient">
//         <div className='max-w-5xl w-full shadow-2xl p-8 bg-weather-gradient backdrop-blur-sm rounded-2xl space-y-6 border-white/20'>
//           {/* header */}
//             <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative"> 
//               <h1 className='font-bold text-4xl text-white tracking-wide'>WeatherNow</h1>
//                 <div className='w-full md:w-auto relative'>
//                   <div className='flex items-center space-x-3'>
//                     <input type="text" placeholder='Enter a city' 
//                     value={city}
//                     onChange={handleSearchChange}
//                     className='px-4 py-2 w-full bg-white/20 placeholder-white text-white border-2 border-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300' />
//                       <button className='p-3 cursor-pointer' onClick={()=>getweatherData(s)}>
//                         <Search size={28} className='text-white'/>
//                       </button>
//                   </div>
//                     {
//                       suggestions.length > 0 &&
//                       <ul className='absolute z-10 w-full bg-white text-black mt-2 rounded-xl overflow-hidden shadow-md max-h-48 overflow-y-auto'>
//                           {
//                             suggestions.map((s,index)=>(
//                               <li key={index} onClick={()=>handleSuggestion()} className='px-4 hover:bg-purple-100 cursor-pointer'>{s}</li>
//                             ))
//                           }
//                       </ul>
//                     }
//                 </div>
//             </div>
//             {/* weather display */}
//             <div className='flex flex-col md:flex-row justify-between items-center bg-weather-gradient backdrop-blur-sm rounded-xl p-6 shadow-xl space-y-4 md:space-x-2'>
//                 <div className='space-y-2 text-center md:text-left'>
//                   <div className='flex items-start justify-center md:justify-start space-x-2'>
//                     <h2 className='text-7xl md:text-8xl text-white font-bold'>{Math.round(weatherData.main.temp - 273.15)}</h2>
//                     <span className='text-3xl md:text-5xl text-white '>°C</span>
//                   </div>
//                     <h3 className='text-white text-xl md:text-2xl font-medium'>{`${weatherData.name}, ${weatherData.sys.country}`}</h3>
//                     <h4 className='text-white text-lg md:text-xl capitalize'>{weatherData.weather[0].main}</h4>
//                 </div>
//                 <div className="text-white">
//                   {getIcon(weatherData.weather[0].main)}
//                 </div>
//             </div>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
//               <WeatherBox  icon={<Droplet size={32}/>} title={"Humidity"} value={"40%"}/>
//               <WeatherBox  icon={<GlassWater size={32}/>} title={"Pressure"} value={"4198pHa"}/>
//               <WeatherBox  icon={<Wind size={32}/>} title={"Wind Speed"} value={"40 km/h"}/>
//               <WeatherBox  icon={<Sun size={32}/>} title={"Humidity"} value={"40°c"}/>

//             </div>  
//         </div>
//       </div>
//     </div>
//   )
// }

// const WeatherBox = ({ icon, title, value }) => {
//   return (
//     <div className="backdrop-blur-sm rounded-2xl p-4 shadow-xl flex flex-col items-center space-y-2 border border-white/20 hover:scale-105 transition-transform">
//       <div className="text-white">{icon}</div>
//       <h3 className="text-lg font-semibold">{title}</h3>
//       <p className="text-xl font-bold">{value}</p>
//     </div>
//   );
// };

// export default App
import React, { useState } from 'react';
import './App.css';
import { CloudRain, Droplet, GlassWater, Search, Sun, Wind } from "lucide-react";
import axios from "axios";

const popularCities = [
  "Mumbai","Delhi","Bangalore","Hyderabad","Ahmedabad","Chennai","Kolkata","Surat","Pune","Jaipur",
  "Kanpur","Lucknow","Nagpur","Indore","Thane","Bhopal","Visakhapatnam","Patna","Vadodara","Jodhpur",
  "Gourgaon","Chandigarh","Noida","Agra","Nashik","Faridabad","Meerut","Rajkot","Varanasi","Srinagar",
  "Aurangabad","Dhanbad","Amritsar","Navi Mumbai","Allahabad","Ranchi","Howrah","Coimbatore","Jabalpur",
  "Gwalior","Thiruvananthapuram","Salem","Mysore","Guwahati","Aligarh","Jalandhar","Bhavnagar","Moradabad",
  "Gurgaon","Solapur","Hubli-Dharwad","Tiruchirappalli","Bareilly","Mangalore","Jamshedpur","Bhubaneswar",
  "Warangal","Cuttack","Firozabad","Udaipur","Kota","Siliguri","Guntur","Amravati","Madanapalle","Bhiwandi",
  "Rourkela","Nanded","Kolhapur","Ajmer","Akola","Gulbarga","Jhansi","Ujjain","Ludhiana","Panipat","Davangere",
  "Dehradun","Asansol","Rae Bareli","Kurnool","Rajahmundry","Bardhaman","Muzaffarpur","Ahmednagar","Bilaspur",
  "Mathura","Chandrapur","Panvel","Ratlam","Dhule","Rohtak","Lakadh","New york","Los Angeles","Chicago","Houston",
  "Phoenix","Philadelphia","San Antonio","San Diego","Dallas","San Jose","London","Birmingham","Leeds","Glasgow",
  "Sheffield","Bradford","Liverpool","Edinburgh","Manchester","Bristol","Madrid","Barcelona","Valencia","Seville",
  "Zaragoza","Málaga","Murcia","Palma de Mallorca","Las Palmas de Gran Canaria","Bilbao","Berlin","Hamburg","Munich",
  "Cologne","Frankfurt","Stuttgart","Düsseldorf","Dortmund","Essen","Leipzig","Dhaka","Chittagong","Khulna","Rajshahi",
  "Sylhet","Barisal","Comilla","Narail","Cox's Bazar","Patuakhali","Lahore","Faisalabad","Rawalpindi","Multan",
  "Gujranwala","Peshawar","Quetta","Islamabad","Sialkot","Bahawalpur","Thimphu","Phuntsholing","Punakha","Paro",
  "Wangdue Phodrang","Gasa","Haa","Lhuntse","Mongar","Pemagatshel","Paris","Marseille","Lyon","Toulouse","Nice",
  "Nantes","Strasbourg","Montpellier","Bordeaux","Lille","Rennes","Rome","Milan","Naples","Turin","Palermo","Genoa",
  "Bologna","Florence","Venice","Verona","Messina","Rio de Janeiro","São Paulo","Brasília","Salvador","Fortaleza",
  "Belo Horizonte","Manaus","Curitiba","Recife","Porto Alegre","Belém","Buenos Aires","Córdoba","Rosario","Mendoza",
  "La Plata","San Miguel de Tucumán","Mar del Plata","Salta","Santa Fe","Corrientes"
];

function App() {
  const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY;
  const [suggestions, setSuggestions] = useState([]);
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setCity(value);
    if (value.length > 0) {
      const matches = popularCities
        .filter((c) => c.toLowerCase().startsWith(value.toLowerCase()))
        .slice(0, 5);
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const getWeatherData = async (cityName = city) => {
    const selectedCity = popularCities.find(
      (c) => c.toLowerCase() === cityName.toLowerCase()
    );
    if (!selectedCity) {
      alert("Please select a city from the suggestions");
      return;
    }

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${selectedCity}&appid=${apiKey}`
      );
      console.log(response.data);
      
      setWeatherData(response.data);
      setCity("");
      setSuggestions([]);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      alert("Failed to fetch weather data. Please try again.");
    }
  };

  const handleSuggestion = (suggestion) => {
    setCity(suggestion);
    getWeatherData(suggestion);
  };

  const getIcon = (main) => {
    switch (main) {
      case "Clear":
        return <Sun size={80} strokeWidth={1.5} />;
      case "Clouds":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Rain":
      case "Drizzle":
        return <CloudRain size={80} strokeWidth={1.5} />;
      case "Snow":
        return <CloudRain className="rotate-45" size={80} strokeWidth={1.5} />;
      case "Thunderstorm":
        return <CloudRain className="animate-pulse" size={80} strokeWidth={1.5} />;
      case "Mist":
      case "Fog":
        return <Wind size={80} strokeWidth={1.5} />;
      default:
        return <CloudRain size={80} strokeWidth={1.5} />;
    }
  };

  return (
    <div>
      <div className="relative flex justify-center items-center px-4 min-h-screen bg-weather-gradient">
        <div className="max-w-5xl w-full shadow-2xl p-8 bg-weather-gradient backdrop-blur-sm rounded-2xl space-y-6 border-white/20">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
            <h1 className="font-bold text-4xl text-white tracking-wide">WeatherNow</h1>
            <div className="w-full md:w-auto relative">
              <div className="flex items-center space-x-3">
                <input
                  type="text"
                  placeholder="Enter a city"
                  value={city}
                  onChange={handleSearchChange}
                  className="px-4 py-2 w-full bg-white/20 placeholder-white text-white border-2 border-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <button
                  className="p-3 cursor-pointer"
                  onClick={() => getWeatherData()}
                >
                  <Search size={28} className="text-white" />
                </button>
              </div>

              {/* Suggestions */}
              {suggestions.length > 0 && (
                <ul className="absolute z-10 w-full bg-white text-black mt-2 rounded-xl overflow-hidden shadow-md max-h-48 overflow-y-auto">
                  {suggestions.map((s, index) => (
                    <li
                      key={index}
                      onClick={() => handleSuggestion(s)}
                      className="px-4 hover:bg-purple-100 cursor-pointer"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Weather Display */}
          {weatherData && (
            <div className="flex flex-col md:flex-row justify-between items-center bg-weather-gradient backdrop-blur-sm rounded-xl p-6 shadow-xl space-y-4 md:space-x-2">
              <div className="space-y-2 text-center md:text-left">
                <div className="flex items-start justify-center md:justify-start space-x-2">
                  <h2 className="text-7xl md:text-8xl text-white font-bold">
                    {Math.round(weatherData.list[0].main.temp - 273.15)}
                  </h2>
                  <span className="text-3xl md:text-5xl text-white">°C</span>
                </div>
                <h3 className="text-white text-xl md:text-2xl font-medium">
                  {`${weatherData.city.name}, ${weatherData.city.country}`}
                </h3>
                <h4 className="text-white text-lg md:text-xl capitalize">
                  {weatherData.list[0].weather[0].main}
                </h4>
              </div>
              <div className="text-white">
                {getIcon(weatherData.list[0].weather[0].main)}
              </div>
            </div>
          )}

          {/* Weather Boxes */}
          {weatherData && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
              <WeatherBox
                icon={<Droplet size={32} />}
                title="Humidity"
                value={`${weatherData.list[0].main.humidity}%`}
              />
              <WeatherBox
                icon={<GlassWater size={32} />}
                title="Pressure"
                value={`${weatherData.list[0].main.pressure} hPa`}
              />
              <WeatherBox
                icon={<Wind size={32} />}
                title="Wind Speed"
                value={`${weatherData.list[0].wind.speed} km/h`}
              />
              <WeatherBox
                icon={<Sun size={32} />}
                title="Temp"
                value={`${Math.round(weatherData.list[0].main.temp - 273.15)}°C`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const WeatherBox = ({ icon, title, value }) => {
  return (
    <div className="backdrop-blur-sm rounded-2xl p-4 shadow-xl flex flex-col items-center space-y-2 border border-white/20 hover:scale-105 transition-transform">
      <div className="text-white">{icon}</div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
};

export default App;