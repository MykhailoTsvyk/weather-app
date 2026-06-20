
// interface ForecastCardProps {
//
// }

export function ForecastCard({forecastDay}: any) {

    const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    const date = new Date(forecastDay.date)
    console.log(dayNames[date.getDay()])

    return (
        <div className="text-white text-center text-xl p-3 w-36 h-36 bg-white/10 backdrop-blur-md border
        border-white/20 border-t-emerald-600 border-t-4 shadow-lg transition-all flex flex-col items-center cursor-pointer">
            <h1>{dayNames[date.getDay()]}</h1>
            <img src={forecastDay.day.condition.icon} alt="icon"/>
            <div className="flex gap-1.5">
                <h2 className="font-bold">{forecastDay.day.maxtemp_c}&#8451;</h2>
                <h2 className="text-neutral-400">{forecastDay.day.mintemp_c}&#8451;</h2>
            </div>
        </div>
    )
}