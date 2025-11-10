import React,{useState} from 'react';
import styles from "..\style\UseState.module.css";


export default function Exemple2() {
    const  [weather, setWeather] = useState('Soleil')
    const toggleweather=() =>{
        setWeather ((pev)=> (pev === 'Soleil' ? 'Pluie' : 'Soleil'))
    }

    return (
        <div>
            <h1>Météo actuelle : {weather}</h1>
            <button  className={styles.btnStyle}  onClick={toggleweather}>Changer le temps </button>
        </div>
    )

}

