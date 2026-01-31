import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RouteList from './RouteList/RouteList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <RouteList />
    </>
  )
}

export default App
