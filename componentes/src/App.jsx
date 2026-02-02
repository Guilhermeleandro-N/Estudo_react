//Componente pai


import React from "react"
import FunctionalComponent from "./components/FunctionalComponent"
import ClassComponent from "./components/ClassComponent"
import PropsExample from "./components/PropsExample"
function App() {

  return (
    <>
      <FunctionalComponent />
      <ClassComponent/>
      <PropsExample nome="Matheus" idade={33} />
    </>
  )
}

export default App
