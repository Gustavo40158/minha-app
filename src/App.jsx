import './styles.css'

import loginImage from './assets/login.svg'

function Formulario() {
  return (
    <form className='formulario'>
      <div className='formulario-img'>
        <img src={loginImage} alt="" srcset="" />
      </div>
      <label htmlFor="">Email</label>
      <input type="email" name="" id="" />

      <label htmlFor="">Senha</label>
      <input type="password" name="" id="" />
      <MyButton />
    </form>
  )
}

function MyButton() {
  return (
    <button className="botao">Login</button>
  )
}

function App() {

  return (
    <>

      <h1>Boas-vindas</h1>
      <Formulario />
    </>
  )
}

export default App
