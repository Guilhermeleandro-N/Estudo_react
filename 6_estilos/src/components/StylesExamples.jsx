import React from 'react'
import "./StylesExample.css"

import styles from "./StylesExample.module.css"


const StylesExamples = () => {
    const inlineStyle = {
        color: "red",
        fontSize: "20px",
    }
  return (
    // inline Não deve ser usada
    
    <div>
        <h2 style={inlineStyle}  >Estilos inline </h2>
        <p className="text">Texto verde</p>

        {/* css modules*/}
        <p className={styles.textPurple}> Meu CSS modules</p>
    </div>
    
  )
}

export default StylesExamples