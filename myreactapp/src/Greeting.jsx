import React from 'react'

export default function Greeting(props) {
  return (
    <div>
        <h3>Hello, {props.fn}! your age is {props.a}</h3>
        <h3>Fav Color is {props.favcolor}</h3>
    </div>
  )
}
