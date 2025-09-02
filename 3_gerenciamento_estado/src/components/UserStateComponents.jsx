import {useState} from "react";

// useState = hooks

// Sempre que Vamos Alterar o Valor de algo => useState
// se é somente leitura => var, state

const UserStateComponents = () => {
const [count, setCount] = useState(0); // array destructuring


  const increment = () => {
    setCount(prevCount => prevCount + 1);
    // setCount(count + 1);
    console.log(count + 1);
  }

  const [user, setUser] = useState({
    name: "Dimas",
    age: 30,
    hobbies: ["Programar", "Ler", "Correr"]
    
  });

  const updateUserAge = () => {
    setUser(prevState => ({
      ...prevState,
      age: prevState.age + 1
    }));
  }


  
  return <div>
    <h2>Contador</h2>
    <p>Você Clicou {count} vezes</p>
    <button onClick={increment}>Incrementar</button>

    <p>Nome: {user.name} e idade: {user.age}</p>

    <button onClick={updateUserAge}>Incrementar Idade</button>
  </div>;
   
};

export default UserStateComponents;