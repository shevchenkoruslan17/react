import type {FC, ReactNode} from "react";

type MyComponentPropType= {
    text:string
    children?: ReactNode
}

const  MyComponents: FC<MyComponentPropType> = ({title,children})=> {
    return (
        <div className = 'text-3xl font-bold underline'>
            <h2>{title}</h2>
            <p>{children}</p>
        </div>
    )
};
export default MyComponents
