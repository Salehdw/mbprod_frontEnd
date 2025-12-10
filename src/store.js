import { configureStore } from '@reduxjs/toolkit';
import { thunk } from 'redux-thunk';
import devisReducer from 'views/Devis/devisSlice';

// const store = configureStore({
//   reducer: {
//     devis: devisReducer,
//   },
// });

const store = configureStore({
  reducer: {
    devis: devisReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(thunk), // Ajouter redux-thunk aux middlewares
});

export default store;