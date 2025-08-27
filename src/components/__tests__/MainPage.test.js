import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import MainPage from '../MainPage';
import { api } from '../../services/api';

// Mock the API service
jest.mock('../../services/api');

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true
});

describe('MainPage', () => {
  const mockPosts = [
    {
      id: 1,
      title: 'First Post',
      body: 'This is the first post content',
      userId: 1
    },
    {
      id: 2,
      title: 'Second Post',
      body: 'This is the second post content',
      userId: 2
    },
    {
      id: 3,
      title: 'React Tutorial',
      body: 'Learn React with this tutorial',
      userId: 3
    }
  ];

  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
    // Set up mock login state
    localStorage.getItem.mockReturnValue('true');
    localStorage.getItem.mockImplementation((key) => {
      if (key === 'user') {
        return JSON.stringify({ phoneNumber: '+254712345678' });
      }
      return 'true';
    });
  });

  test('renders posts after successful API call', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('Posts')).toBeInTheDocument();
      expect(screen.getByText('First Post')).toBeInTheDocument();
      expect(screen.getByText('Second Post')).toBeInTheDocument();
      expect(screen.getByText('React Tutorial')).toBeInTheDocument();
    });
  });

  test('shows loading state initially', () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    expect(screen.getByText('Loading posts...')).toBeInTheDocument();
  });

  test('shows error message when API call fails', async () => {
    api.getPosts.mockResolvedValue({ success: false, error: 'Network error' });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('Failed to fetch posts. Please try again.')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
    });
  });

  test('filters posts by search term', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('First Post')).toBeInTheDocument();
      expect(screen.getByText('Second Post')).toBeInTheDocument();
      expect(screen.getByText('React Tutorial')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search posts by title or content...');
    fireEvent.change(searchInput, { target: { value: 'React' } });

    await waitFor(() => {
      expect(screen.getByText('React Tutorial')).toBeInTheDocument();
      expect(screen.queryByText('First Post')).not.toBeInTheDocument();
      expect(screen.queryByText('Second Post')).not.toBeInTheDocument();
      expect(screen.getByText('Found 1 post')).toBeInTheDocument();
    });
  });

  test('filters posts by content', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('First Post')).toBeInTheDocument();
      expect(screen.getByText('Second Post')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search posts by title or content...');
    fireEvent.change(searchInput, { target: { value: 'tutorial' } });

    await waitFor(() => {
      expect(screen.getByText('React Tutorial')).toBeInTheDocument();
      expect(screen.queryByText('First Post')).not.toBeInTheDocument();
      expect(screen.queryByText('Second Post')).not.toBeInTheDocument();
      expect(screen.getByText('Found 1 post')).toBeInTheDocument();
    });
  });

  test('shows no results message when search has no matches', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('First Post')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('Search posts by title or content...');
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });

    await waitFor(() => {
      expect(screen.getByText('No posts found matching your search.')).toBeInTheDocument();
      expect(screen.getByText('Found 0 posts')).toBeInTheDocument();
    });
  });

  test('navigates to detail page when post is clicked', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('First Post')).toBeInTheDocument();
    });

    const firstPost = screen.getByText('First Post').closest('.card');
    fireEvent.click(firstPost);

    expect(mockNavigate).toHaveBeenCalledWith('/detail/1');
  });

  test('handles logout correctly', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('Posts')).toBeInTheDocument();
    });

    const logoutButton = screen.getByRole('button', { name: 'Logout' });
    fireEvent.click(logoutButton);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });

  test('displays user phone number in header', async () => {
    api.getPosts.mockResolvedValue({ success: true, data: mockPosts });

    renderWithProviders(<MainPage />);

    await waitFor(() => {
      expect(screen.getByText('Welcome, +254712345678')).toBeInTheDocument();
    });
  });
});
