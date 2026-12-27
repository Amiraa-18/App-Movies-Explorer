import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  favorites: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,

  reducers: {
    addFavorite: (state, action) => {
      const movieExists = state.favorites.find(
        (movie) => movie.id === action.payload.id
      );

      if (!movieExists) {
        state.favorites.push(action.payload);
      }
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (movie) => movie.id !== action.payload
      );
    },

    clearFavorites: (state) => {
      state.favorites = [];
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
  clearFavorites,
} = favoritesSlice.actions;

export default favoritesSlice.reducer;
