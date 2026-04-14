import React, { useState } from "react";
import "../style/Card.css";
import { useNavigate } from "react-router-dom";
import { Button } from "@mui/material";
function Card({ Data, Delete }) {
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);
  const navigate = useNavigate();

  return (
    <div className="CardContainer">
      <img src={Data.poster} alt={Data.name} />

      <div className="Title">
        <b>{Data.name}</b>
        <b>ID: {Data.id}</b>
        <b> {Data.rating}</b>
      </div>

      <p>{Data.summary}</p>

      <div className="btn-group">
        <Button onClick={() => setLikeCount(likeCount + 1)}>
          Like = {likeCount}
        </Button>

        <Button onClick={() => setDislikeCount(dislikeCount + 1)}>
          Bad =  {dislikeCount}
        </Button>

        <Button onClick={() => Delete(Data.id)}>
          Delete
        </Button>

        <Button onClick={() => navigate(`/update/${Data.id}`)}>
          Update
        </Button>
         <Button onClick={()=>{navigate(`/books/${Data.id}`)}}>View Book</Button>
      </div>
    </div>
  );
}

export default Card;