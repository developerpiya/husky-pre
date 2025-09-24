import {useState } from 'react'

const App = () => {
  console.log(useState())

  const [val, setVal] = useState('piya');

  const nameChange = () => {
    console.log('clicked')
    setVal(prev => (prev === 'piya' ? 'Diya' : 'piya'))
  }

  return (
    <div>
      {val}
      <button onClick={nameChange}>Click Me</button>
    </div>
  )
}

export default App