import { useState } from 'react'
import AccordionItem from './components/AccordionItem'
import './css/App.css'

function App() {
  const faq = [
    {
      question: "1. When is the start date?",
      answer: "September 19, 2025"
    },
    {
      question: "2. When is the end date?",
      answer: "September 19, 2027"
    },
    {
      question: "3. How do I submit information?",
      answer: "via email"
    },
    {
      question: "4. How do I find my personal identification number?",
      answer: "Your personal identification number was emailed to you when you set up your profile."
    },
    {
      question: "5. When do I receive results?",
      answer: "Results will be communicated 2 weeks after exercises are complete via email."
    },
  ]

  const [openIndex, setOpenIndex] = useState(-1)

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <div className="accordion">
      {faq.map((element, index) => (
        <AccordionItem
          key={index}
          isOpen={openIndex === index}
          question={element.question}
          answer={element.answer}
          onClick={() => toggleAccordion(index)}
        />
      ))}
    </div>
  )
}

export default App
