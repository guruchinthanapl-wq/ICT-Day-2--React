import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div>
        <h3>Login page</h3>
        <TextField label='name' variant='outlined'/><br /><br />
        <TextField label='email' variant='outlined'/><br /><br />
        <Button variant="contained">Submit</Button>
        
    </div>
  )
}

export default Login