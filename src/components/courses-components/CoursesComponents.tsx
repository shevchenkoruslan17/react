import "./Courses.css";
import type { Course as CourseModel } from "../../models/Course";
import Course from "../course-components/CourseComponents.tsx";

type Props = {
    courses: CourseModel[];
};

function Courses({ courses }: Props) {
    return (
        <div className="courses">
            {courses.map((course:CourseModel, index) => (
                <Course key={index} course={course} />
            ))}
        </div>
    );
}

export default Courses;
