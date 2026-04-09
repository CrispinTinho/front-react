import { useState } from 'react'

function App() {
  const [time_, setTime_] = useState('santos')
  let time = 'santos'

  function mudarTime() {
    setTime_('flamengo')
    time = 'flamengo'
    alert(time)
  }
  

  return(
    <div>
      <h1>Meu time é: {time_} </h1>
      <button onClick={mudarTime}>mudar de time</button>
    </div>
  )
}

export default App;