import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UseStateComponent from './components/UseStateComponent'
import EventHandlingExamples from '../../../4_eventos/src/components/EventHandlingExamples'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <EventHandlingExamples/>
    </>
  )
}

export default App
