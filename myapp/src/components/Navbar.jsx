import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>MyApp</h3>&nbsp;
                <Link to='/login'>
                <Button color='secondary' variant='contained'>Login</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/signin'>
                <Button variant='contained'color='secondary'>Signin</Button>
                </Link>&nbsp;&nbsp; 
                <Link to='/state'>
                <Button variant='contained'color='secondary'>State</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/counter'>
                 <Button variant='contained'color='secondary'>Count</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/name'>
                <Button variant='contained'color='secondary'>Name</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/api'>
                <Button variant='contained' color='secondary'>Api</Button>
                </Link>&nbsp;&nbsp;
                <Link to='/product'>
                <Button variant='contained' color='secondary'>Product</Button>
                </Link>
            </Toolbar>
        </AppBar>
    <br /><br /><br /><br /><br />
    </div>
  )
}

export default Navbar