# React Demo Application

A complete React application built with modern practices, featuring authentication, posts listing, search functionality, and comprehensive testing.

## 🚀 Features

- **Authentication System**: Phone number-based login with validation
- **Posts Management**: Fetch and display posts from JSONPlaceholder API
- **Search Functionality**: Real-time search through posts by title and content
- **Responsive Design**: Clean, modern UI that works on all devices
- **State Management**: Context API for authentication state
- **Protected Routes**: Secure navigation with authentication checks
- **Comprehensive Testing**: Unit tests for login validation and search functionality
- **Error Handling**: Loading states and error messages for better UX

## 📋 Requirements Met

✅ **General**
- JavaScript with React
- Functional components + React Hooks
- Context API for state management
- Data fetching from JSONPlaceholder API
- Responsive and clean UI with custom CSS
- Loading and error states for API calls
- Modular file structure (components/, context/, services/)
- Login state persistence in localStorage
- Comprehensive README with setup instructions
- Unit tests with Jest + React Testing Library

✅ **Pages**
1. **Login Page**
   - Phone number input (must start with +254)
   - Validation for required field and correct format
   - Mock login logic (only accepts +254712345678)
   - Success redirect to Main Page
   - Error messages for invalid input

2. **Main Page**
   - Fetch and display posts from JSONPlaceholder API
   - Dynamic search bar to filter posts
   - Click navigation to Detail Page
   - User logout functionality

3. **Detail Page**
   - Detailed post information display
   - Comments section for each post
   - Back navigation to Main Page

✅ **Testing**
- Unit tests for login validation
- Unit tests for search functionality
- Comprehensive test coverage with Jest + React Testing Library

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the project files, navigate to the project directory
   cd Demo_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Running Tests

```bash
npm test
```

This will run the test suite in watch mode. Press `a` to run all tests or `q` to quit.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🔐 Demo Login

To test the application, use the following credentials:
- **Phone Number**: `+254712345678`
- **Format**: Must start with +254 and be exactly 13 digits

## 📁 Project Structure

```
Demo_app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LoginPage.js
│   │   ├── MainPage.js
│   │   ├── DetailPage.js
│   │   ├── ProtectedRoute.js
│   │   └── __tests__/
│   │       ├── LoginPage.test.js
│   │       └── MainPage.test.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   ├── index.css
│   └── setupTests.js
├── package.json
└── README.md
```

## 🎨 UI Features

- **Clean Design**: Modern, minimalist interface
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects and smooth transitions
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Search Experience**: Real-time filtering with result counts

## 🧪 Testing

The application includes comprehensive unit tests covering:

- **Login Validation**: Phone number format validation
- **Search Functionality**: Post filtering by title and content
- **Component Rendering**: Proper display of UI elements
- **User Interactions**: Button clicks and form submissions
- **Error States**: Handling of API failures and validation errors

## 🔧 Technologies Used

- **React 18**: Latest React with hooks
- **React Router**: Client-side routing
- **Context API**: State management
- **Axios**: HTTP client for API calls
- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities
- **Custom CSS**: Clean, responsive styling

## 📱 API Integration

The application integrates with [JSONPlaceholder](https://jsonplaceholder.typicode.com) API:
- **Posts**: `/posts` - Fetch all posts
- **Single Post**: `/posts/:id` - Get specific post details
- **Comments**: `/posts/:id/comments` - Get comments for a post

## 🚀 Deployment

The application can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

Simply run `npm run build` and upload the contents of the `build` folder.