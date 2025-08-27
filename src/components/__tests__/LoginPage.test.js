import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import LoginPage from '../LoginPage';

// Mock react-router-dom
const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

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

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('LoginPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
    localStorage.getItem.mockReturnValue(null);
    localStorage.setItem.mockClear();
    localStorage.removeItem.mockClear();
  });

  test('renders login form', () => {
    renderWithProviders(<LoginPage />);
    
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('+254712345678')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    expect(screen.getByText('Demo: Use +254712345678 to login')).toBeInTheDocument();
  });

  test('shows error for empty phone number', async () => {
    renderWithProviders(<LoginPage />);
    
    const loginButton = screen.getByRole('button', { name: 'Login' });
    fireEvent.click(loginButton);
    
    await waitFor(() => {
      expect(screen.getByText('Phone number is required')).toBeInTheDocument();
    });
  });

  test('shows error for invalid phone number format', async () => {
    renderWithProviders(<LoginPage />);
    
    const phoneInput = screen.getByLabelText('Phone Number');
    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    fireEvent.change(phoneInput, { target: { value: '123456789' } });
    fireEvent.click(loginButton);
    
    await waitFor(() => {
      expect(screen.getByText('Phone number must start with +254 and be 13 digits long')).toBeInTheDocument();
    });
  });

  test('shows error for wrong phone number', async () => {
    renderWithProviders(<LoginPage />);
    
    const phoneInput = screen.getByLabelText('Phone Number');
    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    fireEvent.change(phoneInput, { target: { value: '+254123456789' } });
    fireEvent.click(loginButton);
    
    await waitFor(() => {
      expect(screen.getByText('Invalid phone number. Please use +254712345678')).toBeInTheDocument();
    });
  });

  test('successful login with correct phone number', async () => {
    renderWithProviders(<LoginPage />);
    
    const phoneInput = screen.getByLabelText('Phone Number');
    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    fireEvent.change(phoneInput, { target: { value: '+254712345678' } });
    fireEvent.click(loginButton);
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/main');
    });
  });

  test('validates phone number format correctly', () => {
    renderWithProviders(<LoginPage />);
    
    const phoneInput = screen.getByLabelText('Phone Number');
    
    // Test valid format
    fireEvent.change(phoneInput, { target: { value: '+254712345678' } });
    expect(phoneInput.value).toBe('+254712345678');
    
    // Test invalid format
    fireEvent.change(phoneInput, { target: { value: '254712345678' } });
    expect(phoneInput.value).toBe('254712345678');
  });

  test('button is disabled during loading', async () => {
    renderWithProviders(<LoginPage />);
    
    const phoneInput = screen.getByLabelText('Phone Number');
    const loginButton = screen.getByRole('button', { name: 'Login' });
    
    fireEvent.change(phoneInput, { target: { value: '+254712345678' } });
    fireEvent.click(loginButton);
    
    // Check that button shows loading state
    await waitFor(() => {
      expect(loginButton).toHaveTextContent('Logging in...');
    });
  });
});
