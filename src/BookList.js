import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get('/api/books')
      .then(res => setBooks(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>Book Catalog</h1>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;