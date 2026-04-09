import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import FakePostList from './components/FakePostList';
import LocalUserList from './components/LocalUserList';
import UserList from './components/UserList';

export default function App() {
  return (
    <BrowserRouter>
      <div className="appShell">
        <header className="appHeader">
          <div className="container headerInner">
            <Link className="brand" to="/">
              React API Integration
            </Link>
          </div>
        </header>

        <main className="container content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/local-users" element={<LocalUserList />} />
            <Route path="/users-api" element={<UserList />} />
            <Route path="/fake-posts" element={<FakePostList />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
