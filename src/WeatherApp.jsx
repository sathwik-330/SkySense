import { useState } from 'react';
import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
export default function WeatherApp(){
    const[weatherInfo,setWeatherInfo] = useState({
        city : "delhi",
        feelslike: 24.84,
        Temperature:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze"
    })
    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo)

    }
    return(
        <div style = {{textAlign:"center" , }}>
            <h2>SkySense☁️</h2>
            <SearchBox updateInfo={setWeatherInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}