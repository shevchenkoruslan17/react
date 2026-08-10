import './App.css'
import {Outlet} from "react-router";


function App() {
    return (
        <div>
            This is app component
            <Outlet/>
        </div>
    );
}

export default App;