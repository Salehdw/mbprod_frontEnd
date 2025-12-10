import { createSlice } from '@reduxjs/toolkit';

const devisSlice = createSlice({
  name: 'devis',
  initialState: {
    data: {},
    fac: [],
    fact:{},
  },
  reducers: {
    setDevisData: (state, action) => {
      state.data = action.payload;
    },

    setDevisFac: (state, action) => {
      state.fac = action.payload;
    },

    setFacEdit : (state, action) =>{
      state.fact  = action.payload;
    }
    
  },
});

export const { setDevisData, setDevisFac, setFacEdit } = devisSlice.actions;

export default devisSlice.reducer;
