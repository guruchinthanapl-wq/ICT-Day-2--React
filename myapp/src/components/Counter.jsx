import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    var[a,seta]=useState(0)
    const add = () => {
seta(a+1)
    }
 const minus = () => {
seta(a-1)
    }
  return (
    <div>
        <h3>Counter {a}</h3>
        <Button variant="contained" color='success'onClick={add}>+</Button>
        <Button variant="contained" color='error' onClick={minus}>-</Button>
    </div>
  )
}

export default Counter