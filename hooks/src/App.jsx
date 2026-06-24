import React, { useEffect, useState } from 'react'
import Greeting from './Greeting';


export default function App() {
  // let name = "Karthik";
  const[name, setName] = useState("Karthik");
  const[color, setColor] = useState("Red");
  const[count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000)
  })

  return (
    <div>

      <Greeting name={name}/>
      <button onClick={() => setName("chandu")}> click for change </button>
      <h1>my Fav color {color}</h1>
      <button onClick={() => setColor("Black")}> click for change </button>
      <h1>The count is {count}</h1>
      <button onClick={() => setCount(count + 1)}> click for change </button>
      <h1>The time starts now  {count}</h1>
      

    </div>
  )
}
