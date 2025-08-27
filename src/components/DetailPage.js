import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  const fetchPostDetails = async () => {
    setIsLoading(true);
    setError('');

    try {
      // Fetch post details
      const postResult = await api.getPost(id);
      if (postResult.success) {
        setPost(postResult.data);
      } else {
        setError('Failed to fetch post details');
        setIsLoading(false);
        return;
      }

      // Fetch comments for the post
      const commentsResult = await api.getPostComments(id);
      if (commentsResult.success) {
        setComments(commentsResult.data);
      }
    } catch (err) {
      setError('An error occurred while fetching post details');
    }

    setIsLoading(false);
  };

  const handleBackClick = () => {
    navigate('/main');
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="loading">Loading post details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          {error}
          <button 
            onClick={fetchPostDetails} 
            className="btn btn-primary"
            style={{ marginLeft: '10px' }}
          >
            Retry
          </button>
        </div>
        <button onClick={handleBackClick} className="btn btn-secondary">
          Back to Posts
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container">
        <div className="error">Post not found</div>
        <button onClick={handleBackClick} className="btn btn-secondary">
          Back to Posts
        </button>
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
        <h1 style={{ color: '#333', fontSize: '24px' }}>Post Details</h1>
        <button onClick={handleBackClick} className="btn btn-secondary">
          Back to Posts
        </button>
      </div>

      {/* Post Content */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h2 style={{ 
          marginBottom: '15px', 
          color: '#333',
          fontSize: '22px',
          lineHeight: '1.3'
        }}>
          {post.title}
        </h2>
        <p style={{ 
          color: '#666', 
          lineHeight: '1.8',
          fontSize: '16px',
          marginBottom: '20px'
        }}>
          {post.body}
        </p>
        <div style={{ 
          fontSize: '14px', 
          color: '#999',
          borderTop: '1px solid #eee',
          paddingTop: '15px'
        }}>
          <strong>Post ID:</strong> {post.id} | <strong>User ID:</strong> {post.userId}
        </div>
      </div>

      {/* Comments Section */}
      <div>
        <h3 style={{ 
          marginBottom: '20px', 
          color: '#333',
          fontSize: '20px'
        }}>
          Comments ({comments.length})
        </h3>
        
        {comments.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {comments.map((comment) => (
              <div key={comment.id} className="card" style={{ 
                backgroundColor: '#f8f9fa',
                border: '1px solid #e9ecef'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '10px'
                }}>
                  <strong style={{ color: '#333' }}>{comment.name}</strong>
                  <span style={{ 
                    fontSize: '12px', 
                    color: '#999',
                    backgroundColor: '#e9ecef',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}>
                    {comment.email}
                  </span>
                </div>
                <p style={{ 
                  color: '#666', 
                  lineHeight: '1.6',
                  fontSize: '14px'
                }}>
                  {comment.body}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#666',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            No comments available for this post.
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailPage;
