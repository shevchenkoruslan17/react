import "./Course.css";
import type { Course as CourseModel } from "../../models/Course";

type Props = {
    course: CourseModel;
};

function Course({ course }: Props) {
    return (
        <div className="course">
            <h2>{course.title}</h2>

            <div className="info">
                <span>{course.monthDuration} months</span>
                <span>{course.hourDuration} hours</span>
            </div>

            <ul>
                {course.modules.map((module, index) => (
                    <li key={index}>{module}</li>
                ))}
            </ul>
        </div>
    );
}

export default Course;
