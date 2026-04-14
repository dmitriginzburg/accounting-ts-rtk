import './App.css'
import Guest from "./components/Guest";
import Profile from "./components/Profile";
import {Route, Routes, Navigate} from "react-router";

function App() {
    // TODO: Implement token retrieval from global state logic

    const token = 'skdfngsbgbh';

    return (
        <Routes>
            <Route path="/" element={token ? <Navigate to="/profile"/>
                : <Guest/>}/>
            <Route path="/profile" element={token ?
                <Profile/>
                : <Navigate to="/"/>
            }/>
        </Routes>

    )
}

export default App
