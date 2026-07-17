import "./WeatherApp.css"
import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
export default function WeatherApp(){
    let[weatherInfo, setWeatherInfo]=useState({
        temp: 24.84,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        feelsLike: 25,
        weather: "haze",
        city: "WonderLand",
    })
    function updateInfo(result){
        setWeatherInfo(result)
    }
    return(
        <div className="WeatherApp">
            <h1>Weather App by Abdullah</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}