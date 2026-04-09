import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="card">
      <h1 className="title">News Portal Dashboard</h1>
      <p className="muted">
        Use the links below to load data from local JSON, a public API, and a fake API.
      </p>

      <div className="buttonRow">
        <Link className="button buttonLink" to="/local-users">
          Local Users
        </Link>
        <Link className="button buttonLink" to="/users-api">
          Users API
        </Link>
        <Link className="button buttonLink" to="/fake-posts">
          Fake API Posts
        </Link>
      </div>
    </div>
  );
}
