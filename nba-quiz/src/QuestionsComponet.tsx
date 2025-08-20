type QuestionProp = {
    question: string;
    options: string[];
    onSelect: (option: string) => void;
};

export default function Question({ question, options, onSelect} : QuestionProp) {
    return(
        <div>
            <h2>{question}</h2>
            <div>
                {options.map((option) => (
                <button key={option} onClick={() => onSelect(option)}>
                    {option}
                </button>
            ))}
            </div>
        </div>
    )
}