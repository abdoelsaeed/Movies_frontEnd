# 🍿 UsePopcorn - Movie Search & Rating App

A React-based web application for searching movies, rating them, and maintaining your watched movies list. The app uses the OMDB API to fetch movie data and provides a clean, user-friendly interface.

## ✨ Features

- Search movies from OMDB database
- View detailed movie information
- Rate movies with a star rating system (1-10)
- Save watched movies to a personal list
- View watching statistics (average ratings, count, etc.)
- Local storage persistence
- Keyboard shortcuts support (ESC to close, Enter to search)

## 🛠️ Built With

- React.js
- Custom React Hooks
- Local Storage API
- OMDB API
- CSS for styling

## 📦 Project Structure

### Custom Hooks

- `useMovies` - Manages API requests and movie state
- `useLocalStorageState` - Handles local storage operations
- `useKey` - Manages keyboard events

### Components

- `MovieList` - Displays search results
- `MovieDetails` - Shows detailed movie information
- `WatchedList` - Displays watched movies list
- `StarRating` - Handles movie rating functionality

## 🎯 Core Features

### Movie Search

- Real-time search functionality
- Loading states and error handling
- Request cancellation for better performance

### Movie Details

- Comprehensive movie information display
- Rating system integration
- Add to watched list functionality

### Watched Movies

- Local storage persistence
- Statistics calculation
- Delete functionality

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone https://github.com/abdoelsaeed/Movies_frontEnd.git
```

2. Install dependencies:

```bash
npm install
```

3. Create a .env file with your OMDB API key:

```env
REACT_APP_OMDB_KEY=your_api_key
```

4. Start the development server:

```bash
npm start
```

## 💡 Implementation Details

### State Management

- Uses React's useState for local component state
- Custom hooks for complex state logic
- Local storage integration for persistence

### API Integration

- Fetches data from OMDB API
- Implements error handling
- Uses AbortController for request cancellation

### User Interface

- Responsive design
- Loading states
- Error messages
- Interactive rating system

## 📝 Notes

- The app uses the OMDB API key (KEY = "18c87661")
- All data is stored locally using localStorage
- The app implements keyboard shortcuts for better UX
- Rating system allows values from 1-10

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
