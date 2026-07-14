import './CourseComponent.css'
import type {CourseModel} from "../../models/CourseModel.ts";



type PropsType = {
    course: CourseModel;
}
export const CourseComponent  = ({course}:PropsType) => {
    return (
        <li>
            {course.title},{course.monthDuration}
        </li>
    );
};
