type QuestionProp = {
    question: string;
    options: string[];
    onSelect: (option: string) => void;
};

export default function Question({ question, options, onSelect} : QuestionProp) {
    return(
        <div>
            <h2>{question}</h2>
            <ul className="option-list">
            {options.map((option) => (
                <li key={option} className="option-item">
                <button onClick={() => onSelect(option)} className="option-button">
                    {option}
                </button>
                </li>
            ))}
            </ul>
        </div>
    )
}