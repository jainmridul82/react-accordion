# React Accordion Component

A simple, interactive accordion component built with React. This component allows users to expand and collapse content sections, making it perfect for FAQs, product details, or any content that benefits from progressive disclosure.

## Features

- Clean, modern UI design
- Smooth expand/collapse functionality
- Only one section can be open at a time
- Fully responsive design

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/jainmridul82/react-accordion.git
   ```

2. Navigate to the project directory:
   ```
   cd react-accordion
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

## Usage

The accordion component accepts an array of objects with `title` and `text` properties:

```jsx
const faqs = [
  {
    title: "Question 1?",
    text: "Answer to question 1..."
  },
  {
    title: "Question 2?",
    text: "Answer to question 2..."
  }
];

<Accordion faqs={faqs} />
```

## Technologies Used

- React
- CSS
- JavaScript

## License

MIT

---

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
