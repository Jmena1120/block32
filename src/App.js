import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

import BookList from './components/BookList';
import BookDetails from './components/BookDetails';
import Profile from './components/Profile';
import LoginRegister from './components/LoginRegister';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/account" element={<Profile />} />
          <Route path="/login" element={<LoginRegister mode="login" />} />
          <Route path="/register" element={<LoginRegister mode="register" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;