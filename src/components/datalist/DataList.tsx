interface DataListProps {
    data: unknown[];
}

const DataList = ({ data }: DataListProps) => {
    return (
        <div>
            {data.map((item, index) => (
                <pre key={index}>
                    {JSON.stringify(item, null, 2)}
                </pre>
            ))}
        </div>
    );
};

export default DataList;