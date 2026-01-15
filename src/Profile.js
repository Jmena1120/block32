import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../api';

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    api.get('/api/users/me')
      .then(res => {
        setReservations(res.data.reservedBooks);
      })
      .catch(console.error);
  }, []);

  const handleReturn = (bookId) => {
    api.post(`/api/books/${bookId}/return`)
      .then(() => {
        // refresh reservations
        return api.get('/api/users/me');
      })
      .then(res => setReservations(res.data.reservedBooks))
      .catch(console.error);
  };

  if (!user) {
    return (
      <div>
        <p>Please <a href="/login">Login</a> or <a href="/register">Register</a></p>
      </div>
    );
  }

  return (
    <div>
      <h1>Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <h2>Your Reservations</h2>
      <ul>
        {reservations.map(book => (
          <li key={book.id}>
            {book.title}
            <button onClick={() => handleReturn(book.id)}>Return</button>
          </li>
        ))}
      </ul>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Profile;