import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api, { setAuthToken } from '../api';
import { AuthContext } from '../contexts/AuthContext';

function BookDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [isReserved, setIsReserved] = useState(false);

  useEffect(() => {
    api.get(`/api/books/${id}`)
      .then(res => {
        setBook(res.data);
        // check if current user has reserved
        if (res.data.reservedBy) {
          setIsReserved(true);
        }
      })
      .catch(console.error);
  }, [id]);

  const handleReserve = () => {
    api.post(`/api/books/${id}/reserve`)
      .then(() => {
        setIsReserved(true);
      })
      .catch(console.error);
  };

  const handleReturn = () => {
    api.post(`/api/books/${id}/return`)
      .then(() => {
        setIsReserved(false);
      })
      .catch(console.error);
  };

  if (!book) return <div>Loading...</div>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.author}</p>
      <p>Status: {book.reservedBy ? 'Reserved' : 'Available'}</p>
      {user && (
        <>
          {!isReserved && !book.reservedBy && (
            <button onClick={handleReserve}>Reserve</button>
          )}
          {isReserved && (
            <button onClick={handleReturn}>Return</button>
          )}
        </>
      )}
    </div>
  );
}

export default BookDetails;