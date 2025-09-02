import React, { useState } from "react";

const EventHandlingExamples = () => {
  const [name, setName] = useState("");

  const handleClick = () => {
    alert("Testando");
  };

  const handleGreet = (name) => {
    alert(`Olá ${name}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Enviado ${name}`);
  };

  return (
    <div>
      <button onClick={() => alert("Oi")}>Clique Aqui</button>
      <button onClick={handleClick}>Clique 2</button>
      <br />
      <button onClick={() => handleGreet("Ana")}>Dizer Olá Ana</button>
      <button onClick={() => handleGreet("Pedro")}>Dizer Olá Pedro</button>
      <br />
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input type="submit" value="Enviar" />
      </form>
    </div>
  );
};

export default EventHandlingExamples;
