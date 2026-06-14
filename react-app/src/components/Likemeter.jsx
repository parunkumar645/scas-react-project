import React, { useState } from 'react';
import { FcLike } from "react-icons/fc";
import { FaRegHeart } from "react-icons/fa";

const Likemeter = () => {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }

    setLiked(!liked);
  };

  return (
    <>
      <h1>Likes: {likes}</h1>

      {liked ? (
        <FcLike
          size={40}
          onClick={handleLike}
          style={{ cursor: "pointer" }}
        />
      ) : (
        <FaRegHeart
          size={40}
          onClick={handleLike}
          style={{ cursor: "pointer" }}
        />
      )}
    </>
  );
};

export default Likemeter;