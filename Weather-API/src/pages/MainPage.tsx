import {Input} from "../components/Input.tsx";
import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";


export function MainPage(){
    const navigate = useNavigate()
    const [query, setQuery] = useState<null | string>(null)

    useEffect(() => {
        if (query !== null) {
            navigate(`/forecast?city="${query}"`)
        }
    }, [query])

    const handleInput = (city: string) => {
        setQuery(city)
    }

    return (
        <section className="flex flex-col items-center justify-center min-h-screen">
            <h1 className='text-gray-300 font-bold text-3xl text-center'>Weather App</h1>
            <Input onSubmit={handleInput}/>
        </section>
    )
}