import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { MainPage } from "./pages/MainPage.tsx";
// Assume you create a ForecastPage component later
import { ForecastPage } from "./pages/ForecastPage.tsx";
import {useState} from "react";

function App() {

    const [theme, setTheme] = useState("bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950")

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    element={
                        <main className={`${theme} min-h-screen w-full overflow-hidden m-0 p-0`}>
                            <Outlet />
                        </main>
                    }
                >
                    <Route path='/' element={<MainPage />} />
                    <Route path='/forecast' element={<ForecastPage setTheme={setTheme}/>} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;