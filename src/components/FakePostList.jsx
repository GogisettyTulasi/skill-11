import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const POSTS_URL = 'https://dummyjson.com/posts';

export default function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userIdFilter, setUserIdFilter] = useState('all');

  const loadPosts = useCallback(async (signal) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(POSTS_URL, { signal });
      const apiPosts = response?.data?.posts;

      if (!Array.isArray(apiPosts)) {
        throw new Error('Invalid API response (expected { posts: [] })');
      }

      setPosts(apiPosts);
      setUserIdFilter('all');
    } catch (err) {
      if (err?.name !== 'CanceledError') {
        setError(err?.message ?? 'Something went wrong');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPosts(controller.signal);
    return () => controller.abort();
  }, [loadPosts]);

  const userIds = useMemo(() => {
    const ids = new Set();
    for (const post of posts) {
      if (post?.userId != null) ids.add(post.userId);
    }
    return Array.from(ids).sort((a, b) => Number(a) - Number(b));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (userIdFilter === 'all') return posts;
    return posts.filter((p) => String(p.userId) === String(userIdFilter));
  }, [posts, userIdFilter]);

  const onRefresh = async () => {
    const controller = new AbortController();
    await loadPosts(controller.signal);
  };

  return (
    <div className="card">
      <div className="toolbar">
        <h2>Fake API Posts (DummyJSON)</h2>

        <div className="toolbarRight">
          <label className="field">
            <span className="fieldLabel">Filter by userId</span>
            <select
              value={userIdFilter}
              onChange={(e) => setUserIdFilter(e.target.value)}
              className="select"
            >
              <option value="all">All</option>
              {userIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="button" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </div>

      {loading && <p className="muted">Loading posts…</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && filteredPosts.length === 0 && (
        <p className="muted">No posts match the current filter.</p>
      )}

      {!loading && !error && filteredPosts.length > 0 && (
        <div className="postList">
          {filteredPosts.map((p) => (
            <article key={p.id} className="post">
              <div className="postMeta">
                <span className="pill">userId: {p.userId}</span>
              </div>
              <h3 className="postTitle">{p.title}</h3>
              <p className="postBody">{p.body}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
