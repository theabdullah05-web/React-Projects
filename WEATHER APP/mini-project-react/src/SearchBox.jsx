import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';
export default function SearchBox({updateInfo}){
        let[city,setCity]=useState("");
        let[err,setErr]=useState(false)
    let API_URL="https://api.openweathermap.org/data/2.5/weather";
    let API_KEY="6eacab100d48e2d758383e56016bc96f"

    let fetchData=async()=>{
        try{
        let res=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonRes=await res.json();
        return({
            temp:jsonRes.main.temp,
            tempMin:jsonRes.main.temp_min,
            tempMax:jsonRes.main.temp_max,
            humidity:jsonRes.main.humidity,
            feelsLike:jsonRes.main.feels_like,
            weather:jsonRes.weather[0].description,
            city:city
        })}catch(e){
            throw e
        }
    }

    let handleChange=(e)=>{
        setCity(e.target.value)
    }
    async function handleSubmit(e){
        try{
        e.preventDefault();
        setCity("");
        let newInfo=await fetchData();
        updateInfo(newInfo)
        }catch(e){
            setErr(true)
        }
    }
    return(
        <div className="SearchBox">
            <form onSubmit={handleSubmit}>
            <TextField id="city" value={city} onChange={handleChange} label="City Name" variant="outlined" required/>
            <br></br>
            <br></br>
            <Button variant="contained" type='submit'>Enter</Button>
            {err&&<p style={{color:"red"}}>No such place exists!</p>}
            </form>
        </div>
    )
}