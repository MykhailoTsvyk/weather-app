import {useState} from "react";

export function useGetWeather(){
    const API = import.meta.env.VITE_WEATHER_API_KEY
    const [data, setData] = useState<any>(null)

    const fetchWeather = async (city: string) => {
        const responce = await fetch(`http://api.weatherapi.com/v1/forecast.json?q=${city}&key=${API}&days=3`)
        const rawData = await responce.json()

        setData(rawData)
        return rawData
    }

    return [data, fetchWeather] as const

}