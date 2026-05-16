# Random Users React App

A simple React application that fetches and displays random user data from the [RandomUser.me API](https://randomuser.me/api/).

## Features

- **Fetch Random Users**: Displays 6 random users with their information
- **User Cards**: Beautiful card layout showing user avatars, names, emails, phone numbers, and locations
- **Refresh Functionality**: Click the refresh button to fetch a new set of users
- **Responsive Design**: Works on mobile, tablet, and desktop devices
- **Modern UI**: Gradient background with smooth animations and hover effects

## Project Structure

```
first-react-app/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── main.jsx             # React app entry point
│   ├── App.jsx              # Main React component with API integration
│   └── App.css              # Styling
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies and scripts
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```
   The built files will be in the `dist/` directory

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## API Used

**RandomUser.me API** - Generates random user data
- Endpoint: `https://randomuser.me/api/?results=6`
- No authentication required
- Free to use

### API Response includes:
- User avatar/picture
- Name (first and last)
- Email address
- Phone number
- Location (city, country)
- And more...

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS** - Styling with modern features (grid, animations, gradients)

## Features Implementation

### App Component (App.jsx)
1. **State Management**: Uses `useState` for managing users, loading, and error states
2. **Data Fetching**: `useEffect` hook to fetch data on component mount
3. **Error Handling**: Catches and displays API errors
4. **Refresh Function**: Allows users to fetch new data without page reload

### Styling (App.css)
- Responsive CSS Grid for user cards
- Gradient background color
- Smooth animations on card appearance and hover
- Mobile-first responsive design

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements

- Filter users by nationality
- Search functionality
- Pagination
- User detail modal
- Favorites/bookmarking
- Export user data as CSV

## License

ISC

## Notes

- The app fetches data automatically on load
- Network requests may fail if RandomUser.me API is unavailable
- CORS is enabled for browser requests
