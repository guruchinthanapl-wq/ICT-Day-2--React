import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {
    var [a,seta]=useState()
    const react=()=>{
        seta("React")
    }
    const java=()=>{
        seta("Java")
    }
    const python=()=>{
        seta("Python")
    }
    useEffect(()=>{
        java()
    },[])
  return (
    <div>
        <h3>Welcome {a}</h3>
    <Button variant="contained" onClick={react}>React</Button><br /><br />
    <Button variant="contained" onClick={java}>Java</Button><br /><br />
    <Button variant="contained" onClick={python}>Python</Button><br /><br />
    </div>
  )
}

export default Name