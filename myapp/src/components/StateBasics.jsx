import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics  = () => {
    var [name,setname]=useState('gemini')
    var[a,seta]=useState()
        const input=(e)=>{
            console.log(e.target.value)
        setname(e.target.value)
        }
        const submit=()=>{
            seta(name)
            
        }
  return (
    
    <div>
       <h3>Welcome {a}</h3> 
       <TextField label="Enter your name" onChange={input}/><br /><br />
       <Button variant="contained" onClick={submit}>Submit</Button>
    </div>
  )
}

export default  StateBasics