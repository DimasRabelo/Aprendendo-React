import React, { useEffect, useState } from 'react'

const UseEffectExamples = () => {
  
 useEffect(() => {
    console.log('Rodou UE1');
 });

// com dependências vazias / array dep. vazio
 useEffect(() => {
    console.log('Rodou UE2');
 }, []);



 // usestate ativa a re-renderização
const [count, setCount] = useState(0);

// com dependências
 useEffect(() => {
    console.log('Rodou UE3');
 }, [count]);


 return ( 
    <div>
       <p>{count}</p> 
       <button onClick={() => setCount(count + 1)}>Aumentar Contagem </button>
    </div>
  )
};

export default UseEffectExamples;