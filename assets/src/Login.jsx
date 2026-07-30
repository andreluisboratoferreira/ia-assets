import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './Login.css'

function App() {
    return (
    <>
      <div className="div">
        <p className="title">Login</p>
        <button className="login">Login com Google</button>
        <button className="login">Login com Github</button>
        <p className="criar">Não tem uma conta? <a href="#">Crie uma</a></p>
      </div>
    </>
  )
}

export default <Login></Login>
