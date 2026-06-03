import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3>Signup</h3>
        <TextField label="Name" variant='outlined'/><br /><br />
        <TextField label="Age" variant='outlined'/><br /><br />
        <TextField label="Email" variant='outlined'/><br /><br />
        <TextField label="Password" variant='outlined'/><br /><br />
<Button variant="contained">Submit</Button>

    </div>
  )
}

export default Signup