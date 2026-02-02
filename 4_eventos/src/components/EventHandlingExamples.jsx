import {useState} from 'react';

const EventHandlingExamples = () => {

    const [name, setName] = useState();

    const handleClick = () => {
        alert("Testando");
    }

    const handleGreet = (name) => {
        alert(`Olá ${name}`)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        alert("Enviado");
    }

  return (
    <div>
        <button onClick={() => {alert("Onclick")}} >Clique aqui</button>
      <button onClick={handleClick} >Clique aqui</button>
      <button onClick={()=> handleGreet("Ana")} >Ola Ana</button>
      <button onClick={() => handleGreet("Guilherme")}  >Olá Guilherme</button>
      <br />
      <form action="" onSubmit={handleSubmit} >
        <input 
        type="text" value={name} 
        onChange={() => setName(e.target.value)} placeholder='Digite seu nome'/>
        <input type="submit" value="Envair"/>
      </form>
    </div>
  )
}

export default EventHandlingExamples;