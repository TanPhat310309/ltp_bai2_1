import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import welcome from './welcome'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='card-title'>
        <welcome name="Tấn Phát"/>
        <p>Lớp: 26.SP.IT3</p>
        <p>Sở thích: Anime/Mânga</p>
      </div>
    </>
  )
}

export default App
