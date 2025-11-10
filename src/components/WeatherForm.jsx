
import React, { useState } from 'react';
import styles from "../style/WeatherForm.module.css";

export default function WeatherForm() {
    const [weather, setWeather] = useState({
        city: 'Tunis',
        temperature: 25,
        condition: 'Ensoleillé',});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setWeather((prevWeather) => ({
            ...prevWeather,
            [name]: value,
        }));
    }
    const resetWeather = () => {
        setWeather({
            city: '',
            temperature: '',
            condition: '',
        });
    }
  
return(
 <form className={styles.form}>
            <input 
            type="text"
            name="city"
            value={weather.city}
            onChange={handleChange}
             placeholder="Nom de la ville"
              className={styles.input}/>

              <input 
            type="number"
            name="temperature"
            value={weather.temperature}
            onChange={handleChange}
             placeholder="Température en °C"
              className={styles.input}/>

              <select
              name="condition"
              value={weather.condition}
              onChange={handleChange}
              className={styles.select}>
                <option value="Ensoleil">Ensoleil</option>
                <option value="Pluvieux">Pluvieux</option>
                <option value="Nuageux">Nuageux</option>
                <option value="Orageux">Orageux</option>
              </select>
              <button type="Button" onClick={resetWeather} className={styles.resetBtn}>Réinitialiser</button>
            
        


        <div className={styles.card}>
            <h3>ville:{weather.city || "-"}</h3>
            <p>Température: {weather.temperature ? `${weather.temperature} °C` : "-"}</p>
            <p>Condition: {weather.condition || "-"}</p>
            

        </div>
        
    </form>
    );    
    }





