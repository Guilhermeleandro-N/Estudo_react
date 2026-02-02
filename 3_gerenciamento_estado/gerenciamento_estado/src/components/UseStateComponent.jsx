import React from 'react';
import {useState} from "react";
const UseStateComponent = () => {
// useState = hooks
    const [count, setCount] = useState(0)
    // variável de consulta, e uma de alteração, inicío o hook
    
    const increment = () =>{
        setCount((prevCount) => prevCount + 1 );
        console.log(count);
    }

    const [user, setUser] = useState(
        {
            name: "ana",
            age: 25,
            hobbies: ["Leitura", "Programação", ]
        }
    )

    const updateUserAge = () => {
        setUser((prevUser)=> (
            {
                ...prevUser, age: prevUser.age +1,
            }
        ))
    }

  return (
    <div>
        <h2>Contador</h2>
        <p>Você clicou {count} vezes.</p>
        <button onClick={increment} >Incrementar Valor</button>
        <p>
            NOme: {user.name} e idade: {user.age}
        </p>

        <button onClick={updateUserAge}  >Incrementar Idade</button>

    </div>
  )
}

export default UseStateComponent