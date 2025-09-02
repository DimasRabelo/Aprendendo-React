import React from 'react'

const JsxExamĺes = () => {
const userName = "Dimas";

const user = {
    name: "Dimas",
    lastName: "Souza"
};

function getGreeting(user) {
    return "Olá " + user.name + " " + user.lastName + "!";
}

const userIsLoggedIn = true;

const userRole = "admin"; // user, editor, admin

const users = [
    {id: 1, name: "Dimas" },
    {id: 2, name: "Maria" },
    {id: 3, name: "João" },
];


  return (
  <div>
    JsxExamĺes
    <h2> Conteúdo que o usuário vai ver</h2>
    {/* LIstando dados do usuario*/}
    <p>Nome do usuário: {userName}</p>
    <p>Nome completo: {userName} {user.lastName}</p>

    <p>{2 + 2}</p>
    <p>{getGreeting(user)}</p>

    {/* DIFERENÇAS DO HTML */}
    <div className="alguma-coisa">Este Cara</div>
    <div className="teste"></div>
    
    <button onClick={()=> alert("Teste")}>Clique em mim</button>

    <input type="text" placeholder="Digite Algo" />

{/* RENDERIZAÇÃO CONDICIONAL */}
{userIsLoggedIn ? (
    <div>
        <p>Caso: está logado</p>
        </div>
) : (
    <p>Caso: Não está logado</p>
)}
  
  <p>
    {userRole === "admin" && <span>Você é um administrador</span>}
  </p>
  
  {/* Renderização de Listas */}
  <div>
    <ul>
    {users.map((user) => (
        <li key={user.id}>
            {user.id} - {user.name}</li>
    ))}
    </ul>

  </div>
  
  </div>

);
};

export default JsxExamĺes;