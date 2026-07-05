import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Loader from './Loader';

export default function UserDetail() {
  const { id } = useParams(); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/users/${id}`)
      .then(res => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;
  if (!user) return <h2>Пользователь не найден</h2>;

  return (
    <div>
      <div>
        <h1>Имя: {user.name.firstname} {user.name.lastname}</h1>
        <h1><strong>Username:</strong> {user.username}</h1>
        <h1><strong>Email:</strong> {user.email}</h1>
        <h1><strong>Телефон:</strong> {user.phone}</h1>
      </div>
      <Link to="/">
        <h1>go back</h1>
      </Link>
    </div>
  );
}