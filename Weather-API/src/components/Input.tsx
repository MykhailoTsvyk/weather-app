import {useState} from "react";

interface InputProps {
    onSubmit: (data: string) => void;
}

export function Input({onSubmit} : InputProps){

    const [query, setQuery] = useState("")

    function handleSubmit(event: any){
        if (event.key === 'Enter'){
            event.preventDefault()
            onSubmit(query.trim())
        }
    }

    return (
        <>
            <input
                onKeyDown={handleSubmit}
                onChange={(e) => {setQuery(e.target.value)}}
                value={query}
                type="text"
                placeholder="Search..."
                className="block w-5/6 max-w-md mx-auto mt-12 px-4 py-2.5 bg-white/10 backdrop-blur-md text-white placeholder:text-gray-500 border border-white/20 rounded-xl shadow-lg focus:outline-none focus:bg-white/15 focus:border-white/40 focus:ring-4 focus:ring-white/10 transition-all text-sm"
            />
        </>
    )
}