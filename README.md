<<<<<<< HEAD
# 🎬 Movie Explorer
=======
🎬 Movie Explorer
>>>>>>> 0c0c565e0d541d1486a3a476ab3b2a8a8bbcfc1a

### Discover Movies. Explore Details. Save Your Favorites.

Movie Explorer is a modern and responsive movie discovery web application built with **React.js**. It allows users to explore trending and popular movies, search for their favorite films, discover detailed movie information, watch trailers, and manage a personal favorites collection.

The application uses the **TMDB API** to retrieve real-time movie information and provides a clean, interactive, and user-friendly experience.

---

## ✨ Features

- 🏠 **Home Page** – Discover trending and popular movies.
- 🔍 **Movie Search** – Search for movies by title.
- 🎞️ **Movie Details** – Explore descriptions, ratings, release dates, runtime, and genres.
- ▶️ **Watch Trailers** – Open available movie trailers on YouTube.
- ❤️ **Favorites** – Add and remove movies from your personal favorites list.
- 🗑️ **Clear Favorites** – Remove all saved favorites at once.
- 📱 **Responsive Design** – Adapted to different screen sizes.
- 🌙 **Modern UI** – Dark theme, interactive cards, hover effects, and clean layouts.
- ⚡ **Loading & Error States** – Clear feedback while fetching data or when an error occurs.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript (ES6+) | Application logic |
| JSX | Writing React components |
| Vite | Development environment and build tool |
| CSS3 | Styling and responsive design |
| Bootstrap | UI styling utilities |
| React Router DOM | Navigation between pages |
| Axios | HTTP requests |
| Redux Toolkit | Global state management |
| React Redux | Connecting Redux with React |
| React Icons | Interface icons |
| TMDB API | Movie data provider |

---

## 📂 Project Structure

```text
movie-explorer/
│
├── public/
│
├── src/
│   ├── app/
│   │   └── store.js
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── MovieCard.jsx
│   │   ├── Loading.jsx
│   │   └── SearchBar.jsx
│   │
│   ├── features/
│   │   └── favorites/
│   │       └── favoritesSlice.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Movies.jsx
│   │   ├── Details.jsx
│   │   ├── Favorites.jsx
│   │   └── About.jsx
│   │
│   ├── services/
│   │   └── movieService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd movie-explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the TMDB API

Create a `.env` file in the root directory of the project:

```env
VITE_TMDB_ACCESS_TOKEN=YOUR_TMDB_ACCESS_TOKEN
```

Replace `YOUR_TMDB_ACCESS_TOKEN` with your own TMDB API Read Access Token.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access Movie Explorer.

---

## 🔑 API Integration

Movie Explorer uses the **TMDB API (The Movie Database)** to retrieve movie information.

The application uses the following endpoints:

| Endpoint | Description |
|---|---|
| `/movie/popular` | Get popular movies |
| `/trending/movie/week` | Get weekly trending movies |
| `/search/movie` | Search for movies |
| `/movie/{id}` | Get movie details |
| `/movie/{id}/videos` | Get movie videos and trailers |

All API requests are organized in `src/services/movieService.js` using Axios.

---

## 🧠 State Management

**Redux Toolkit** is used to manage the favorites collection globally.

The favorites feature includes three main actions:

- `addFavorite` – Add a movie to favorites.
- `removeFavorite` – Remove a movie from favorites.
- `clearFavorites` – Clear the entire favorites collection.

The Redux store is configured in `src/app/store.js`.

*Note: Favorites are currently stored in the Redux store and are not persisted after a page refresh.*

---

## 🤖 AI-Assisted Development

Artificial Intelligence was used as a learning and development assistant throughout this project.

It helped with:

- Understanding and reviewing React and JavaScript syntax.
- Explaining concepts such as Hooks, Props, and Redux Toolkit.
- Identifying and correcting development errors.
- Organizing the project structure.
- Suggesting additional features and improvements.
- Improving CSS styling and the overall user interface.
- Understanding code step by step rather than simply copying it.

AI assistance was particularly useful for styling, where it helped suggest design ideas, improve layouts, and create a more modern and consistent visual experience.

The development process remained interactive: proposed code was integrated, tested, discussed, and adjusted according to the project's requirements.

---

## 📌 Future Improvements

Some features that could be added in future versions:

- Save favorites using LocalStorage.
- Add movie filters by genre and release year.
- Add pagination or infinite scrolling.
- Create user authentication.
- Add advanced search and sorting.
- Deploy the application online.

---

## ⚠️ Disclaimer

<<<<<<< HEAD
Movie Explorer uses the
=======
Movie Explorer uses the TMDB API but is not endorsed or certified by TMDB.

This application is designed for movie discovery and information. It does not provide full movie streaming.

Movie data and images are provided by TMDB.

---

## 👩‍💻 Author

**Amira Ouiddad**

Web Full Stack Developer – Student

**Project:** Movie Explorer

---

<p align="center">
  Made with ❤️ using React.js
</p>
>>>>>>> 0c0c565e0d541d1486a3a476ab3b2a8a8bbcfc1a
