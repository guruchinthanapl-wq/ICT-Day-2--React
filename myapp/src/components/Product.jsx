import React, { useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios'
import { Grid } from '@mui/material';


const Product = () => {
    const [user,setuser]= useState([])
axios.get("https://fakestoreapi.com/products")
.then((res)=>{
setuser(res.data)
console.log(user)
})
    
  return (
    <div>
        <Grid container spacing={2}>
    {user.map((val)=>{
    return(
    <Card sx={{ maxWidth: 300
     }}>
      <CardMedia
        sx={{ height: 350 }}
        image={val.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h4" component="div">
          {val.title}</Typography>
        <Typography variant="h6" sx={{color:'secondary'}} >{val.category}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
         {val.description}
         
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card> 
     )})}
     </Grid>
    </div>
  )
}

export default Product