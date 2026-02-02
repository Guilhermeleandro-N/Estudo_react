import React from 'react'

const JsxExample = () => {
    const userName = "Carlos";
    const user ={
        name:"Ana",
        lastName: "Souza",
    }
    const userLoggedIn = true;
    function getGreeting(name){
        return `Olá ${name}`
    }
    const userRole = "Admin";

    const users = [
        {id: 1, name: "Guilherme"},
        {id: 2, name: "Gabriel"},
        {id: 3, name: "Guilbert"},
        {id: 4, name: "Gordon"},
    ]

  return (
    <div>
        <h2>Conteúdo que o usuário vai ver</h2>
        <p>O nome do usuário é: {userName}</p>
        <p>User: {user.name} {user.lastName}</p>
        <p>{getGreeting(userName)}</p>
        <p>{getGreeting("Guilherme")}</p>
        {/*"Diferenças do HTML"*/}
        <div className="teste"></div>
        <button onClick={() => alert("Teste")} >CLique em mim</button>
        <input type="text" placeholder='digite algo'/>
        {/*REnderização condicional*/}
        {userLoggedIn ? (<p>Caso: esta logado</p>) : (<p>Caso: Não está logado</p>)}
        <p>
            {userRole === "Admin" && <div><p> Você é um admin</p></div>}
        </p>
        
        <div>
            <ul>
                {users.map((user)=> (
                        <li key={user.id}  >{user.id} - {user.name}</li>
                    ))}
            </ul>
        </div>
        

    </div>
  )
}

export default JsxExample