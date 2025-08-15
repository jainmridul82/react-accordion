const AccordionItem = ({ num, title, currOpen, setCurrOpen, children }) => {

    let isOpen = num === currOpen;

    const handleToggle = () => {
        if(isOpen === false) {
            setCurrOpen(num);
            isOpen = true
        } else {
            setCurrOpen(null)
            isOpen = false
        }
    }

    return (
        <div className={`item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
            <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
            <h3 className="text">{title}</h3>
            <p className="icon">{isOpen ? '-' : '+'}</p>
            {isOpen && <div className="content-box">
                {children}
            </div>
            }
        </div>
    )
}

export default AccordionItem;