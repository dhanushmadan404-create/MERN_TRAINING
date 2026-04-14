import React from 'react'
import Image from "../../assets/react.svg"
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
} from "@mui/material";
function Card() {
  return (
    <>
    <Card>
        <CardMedia
        component="img"
        image={Image}
        alt='This is image'
        height="150"
        width="150"/>
        <CardContent>
            <Typography>
                
            </Typography>
        </CardContent>
    </Card>
    </>
    

      )
}

export default Card