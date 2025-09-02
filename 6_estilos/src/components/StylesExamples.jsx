import React from 'react'

import './StylesExamples.css';

import styles from './StylesExamples.module.css';
const StylesExamples = () => {
  
  //inline
    const inlineStyle = {
        color: "red", 
        fontSize: "20px",
    }
    return (
    <div>
    <h2 style={inlineStyle}>Estilos inline</h2>

    {/* arquivo de estilos */}
    <h2 className='text'>Estilos em CSS</h2>

    {/* modulo de estilos */}
    <p className={styles.textPurple}>Meu Css Modules</p>
     </div>
  )
}

export default StylesExamples