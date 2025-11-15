import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [users, setUsers] = useState([]);

  const getUsers = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((response) => {
        setUsers(response);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getUsers();
  }, []);

  console.log(users);

  return (
    <ul>
      {users?.map((user) => {
      return  <Link to={`/detail/${user.id}`}>
          <h1 key={user.id}>{user.name}</h1>
        </Link>;
      })}
    </ul>
  );
};

export default Home;