import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Detail = () => {
  const [detail, setDetail] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  const getDetailUsers = () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((response) => {
        setDetail(response);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getDetailUsers();
  }, [id]);

  return <div>
    <h2>{detail.name}</h2>
    <h3>{detail.email}</h3>
    <b>{detail.phone}</b>
    <span style={{display: "block"}}>{detail.website}</span>
    <button onClick={() => {
        navigate(-1);
    }}>go back</button>
  </div>;
};

export default Detail;