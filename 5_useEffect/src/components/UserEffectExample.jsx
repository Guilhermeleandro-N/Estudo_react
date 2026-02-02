import { useState, useEffect } from "react";
import React from 'react'

const UserEffectExample = () => {
    // sem dependências
    const [count, setCount] = useState(0);
    const [count2, setCount2] = useState(0);
    useEffect(() => {
        console.log("Rodou UE1");
    })
    //COm dependências vazias / array dep. vazio
    useEffect(()=> {
        console.log("Rodou UE2");
    }, []);

    useEffect( () => {
        console.log("Rodou UE3")
    },[count]
    );

    //usestate Ativa a re-renderização
    
  return (
    <div>
        <p>{count}</p>
        <button onClick={()=> setCount(count +1)}  >Aumentar contagem</button>
        <button onClick={()=> setCount2(count2+1)}  >Aumentar contagem2</button>
    </div>
  )
}




export default UserEffectExample