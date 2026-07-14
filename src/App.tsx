import "./App.css";
import { coursesArray } from "./arrays.ts";
import Courses from "./components/courses-components/CoursesComponents.tsx";

function App() {
    return (
        <div className="App">
            <Courses courses={coursesArray} />
        </div>
    );
}

export default App;
