import { useState } from "react";
import AccordionItem from "./AccordionItem";

const Accordion = ({ faqs }) => {

    const [currOpen, setCurrOpen] = useState(null);

    return (
        <div className="accordion">
            {faqs.map((faq, index) => (
                <AccordionItem
                    num={index}
                    title={faq.title}
                    key={faq.title}
                    currOpen={currOpen}
                    setCurrOpen={setCurrOpen}
                >{faq.text}
                </AccordionItem>
            ))}
        </div>
    )
}

export default Accordion;