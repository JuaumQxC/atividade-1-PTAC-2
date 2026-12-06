// App.jsx

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './index.css'
import Notificacao from './components/Notificacao'
import { rotulos } from './components/StatusPedido'

function App() {
  const [mensagem, setMensagem] = useState([])
  
  return (
    <div className='flex flex-col items-center m-60 gap-5'>
      <Notificacao mensagens={mensagem}></Notificacao>
      <button className='bg-gray-500 border-5 border-double'
      onClick={() => setMensagem(() => [...mensagem, 1])}
      >enviar notificação
      </button>
    </div>

  );
}
 

export default App
