import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const MainPage = () => {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    // Filter posts based on search term
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPosts(filtered);
  }, [searchTerm, posts]);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError('');
    
    const result = await api.getPosts();
    
    if (result.success) {
      setPosts(result.data);
      setFilteredPosts(result.data);
    } else {
      setError('Failed to fetch posts. Please try again.');
    }
    
    setIsLoading(false);
  };

  const handlePostClick = (postId) => {
    navigate(`/detail/${postId}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '20px 0',
        borderBottom: '1px solid #ddd',
        marginBottom: '30px'
      }}>
        <h1 style={{ color: '#333', fontSize: '24px' }}>Posts</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ color: '#666' }}>
            Welcome, {user?.phoneNumber}
          </span>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          className="input"
          placeholder="Search posts by title or content..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '500px' }}
        />
        {searchTerm && (
          <p style={{ marginTop: '10px', color: '#666' }}>
            Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="error">
          {error}
          <button 
            onClick={fetchPosts} 
            className="btn btn-primary"
            style={{ marginLeft: '10px' }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Posts Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="card"
            onClick={() => handlePostClick(post.id)}
            style={{ cursor: 'pointer' }}
          >
            <h3 style={{ 
              marginBottom: '10px', 
              color: '#333',
              fontSize: '18px',
              lineHeight: '1.4'
            }}>
              {post.title}
            </h3>
            <p style={{ 
              color: '#666', 
              lineHeight: '1.6',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {post.body}
            </p>
            <div style={{ 
              marginTop: '15px', 
              fontSize: '12px', 
              color: '#999' 
            }}>
              Post ID: {post.id}
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredPosts.length === 0 && !isLoading && !error && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#666' 
        }}>
          {searchTerm ? 'No posts found matching your search.' : 'No posts available.'}
        </div>
      )}
    </div>
  );
};

export default MainPage;
