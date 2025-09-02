// Componente Pai

import './App.css'

// Importar o Componente Filho
import FunctionalComponent from './componentes/FunctionalComponent'
import ClassComponent from './componentes/ClassComponent';
import PropsExample from './componentes/PropsExample';
function App() {
 

  return (
    <>
     
      <h1>Hello Word</h1>
        {/* utilizando o componete importando no jsx */}
        <FunctionalComponent />
        <ClassComponent />
        <PropsExample nome= "Dimas" idade={38}/>

      
    </>
  )
}

export default App
