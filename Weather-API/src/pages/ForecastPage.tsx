import {Input} from "../components/Input.tsx";
import {type Dispatch, type SetStateAction, useEffect} from "react";
import {useGetWeather} from "../hooks/useGetWeather.tsx";
import {useNavigate, useSearchParams} from "react-router-dom";
import {ForecastCard} from "../components/ForecastCard.tsx";

interface ForecastPageProps {
    setTheme: Dispatch<SetStateAction<string>>;
}

export function ForecastPage({setTheme} : ForecastPageProps){
    const weatherGradients = {
        main: "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950",
        sunny: "bg-gradient-to-b from-sky-500 via-sky-400 to-sky-200",
        cloudy: "bg-gradient-to-b from-slate-500 via-slate-400 to-zinc-300",
        rainy: "bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950"
    };

    const [searchParams] = useSearchParams()
    const navigate = useNavigate()
    const [weatherData, fetchWeather] = useGetWeather()

    const cityFromUrl = searchParams.get("city")

    useEffect(() => {

        const getWeather = async () => {
            if (cityFromUrl) {
                const data = await fetchWeather(cityFromUrl)

                const weatherCode = data?.current?.condition?.code
                updateThemeByCode(weatherCode)
            }
        }
        getWeather()
    }, [cityFromUrl])

    console.log(weatherData)

    const updateThemeByCode = (code: number) => {
        const sunnyCodes = [1000, 1003]
        const cloudyCodes = [1006, 1009, 1030, 1135, 1147]
        const rainyCodes = [
            1063, 1066, 1069, 1072, 1087, 1114, 1117, 1150, 1153, 1168,
            1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1204,
            1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1240, 1243,
            1246, 1249, 1252, 1255, 1258, 1261, 1264, 1273, 1276, 1279,
            1282
        ]

        let selectedTheme = weatherGradients.main

        if (sunnyCodes.includes(code)) {
            selectedTheme = weatherGradients.sunny
        } else if (cloudyCodes.includes(code)) {
            selectedTheme = weatherGradients.cloudy
        } else if (rainyCodes.includes(code)) {
            selectedTheme = weatherGradients.rainy
        }

        setTheme(selectedTheme)
    }

    const handleInput = (data: string) => {
        navigate(`/forecast?city="${data}"`)
    }

    return (
        <div className="container m-auto">
            <section>
                <Input onSubmit={handleInput}/>
                <p className="text-center text-neutral-400 pt-2 text-xs">Enter City, UK post code, US ZIP Code, etc...</p>
            </section>

            <section className="flex justify-between items-center
                                text-white text-2xl p-3 mt-5 w-full
                                bg-white/10 backdrop-blur-md border
                                border-white/20 rounded-xl shadow-lg transition-all">
                <div>
                    <h1>{weatherData?.location?.name}</h1>
                    <h2 className="text-sm">{`${weatherData?.location?.region !== "" ? weatherData?.location?.region + "," : ""} `} {weatherData?.location?.country}</h2>
                </div>
                <div className="text-center font-bold">
                    <h1 className="text-nowrap">{weatherData?.current?.temp_c} &#8451;</h1>
                    <h2>{weatherData?.current?.condition?.text}</h2>
                </div>
            </section>
            
            <section className="flex gap-3.5 mt-10">
                <div className="text-white text-2xl p-3 w-auto
                                bg-white/10 backdrop-blur-md border
                                border-white/20 rounded-xl shadow-lg transition-all">
                    <h1>Feels Like: {weatherData?.current?.feelslike_c} &#8451;</h1>
                </div>

                <div className="text-white text-2xl p-3 w-auto
                                bg-white/10 backdrop-blur-md border
                                border-white/20 rounded-xl shadow-lg transition-all">
                    <h1>Chance of Rain: {weatherData?.current?.chance_of_rain}%</h1>
                </div>

                <div className="text-white text-2xl p-3 w-auto
                                bg-white/10 backdrop-blur-md border
                                border-white/20 rounded-xl shadow-lg transition-all">
                    <h1>Wind: {weatherData?.current?.wind_kph}Kph</h1>
                </div>

            </section>

        {/*    Forecast*/}
            <section className="flex gap-2.5 mt-10 flex-wrap">
                {weatherData && weatherData?.forecast?.forecastday?.map((day: any) => {
                    return <ForecastCard forecastDay={day}/>
                })}
            </section>
        </div>
    )
}