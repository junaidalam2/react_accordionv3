

function AccordionItem({ isOpen, question, answer, onClick }) {

    return (
        <div>
            <button className="accordion-question" onClick={onClick}>{question}</button>
            {isOpen && <div className="accordion-answer">{answer}</div>}
        </div>
    );
}

export default AccordionItem;