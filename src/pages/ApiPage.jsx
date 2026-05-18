import { useState, useEffect } from "react";
import axios from "axios";
import "./ApiPage.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

function ApiPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(API_URL);
        setPosts(response.data);
      } catch (error) {
        setError("API 요청에 실패했습니다. 다시 시도해주세요.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="api-wrap">
      <div className="header">
        <div className="header-top">
          <h1 className="title">외부 API</h1>
        </div>
        <p className="subtitle">jsonplaceholder.typicode.com</p>
      </div>

      {loading && (
        <div className="api-status loading">
          <div className="spinner" />
          <span>Loading...</span>
        </div>
      )}

      {error && (
        <div className="api-status error">
          <span className="status-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && posts.length > 0 && (
        <>
          <div className="api-status success">
            <span className="status-icon">✅</span>
            <span>API 요청 성공! {posts.length}개의 데이터를 불러왔어요.</span>
          </div>
          <div className="post-list">
            {posts.map((post) => (
              <div key={post.id} className="post-item">
                <span className="post-id">#{post.id}</span>
                <div className="post-body">
                  <p className="post-title">{post.title}</p>
                  <p className="post-content">{post.body}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ApiPage;
