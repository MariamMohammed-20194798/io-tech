import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
  query: string;
  results: any[];
  isLoading: boolean;
  filters: {
    type: 'all' | 'team' | 'services';
    category: string;
  };
}

const initialState: SearchState = {
  query: '',
  results: [],
  isLoading: false,
  filters: {
    type: 'all',
    category: '',
  },
};

export const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    setResults: (state, action: PayloadAction<any[]>) => {
      state.results = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setFilter: (
      state,
      action: PayloadAction<{ type?: 'all' | 'team' | 'services'; category?: string }>
    ) => {
      if (action.payload.type) {
        state.filters.type = action.payload.type;
      }
      if (action.payload.category) {
        state.filters.category = action.payload.category;
      }
    },
    clearSearch: (state) => {
      state.query = '';
      state.results = [];
      state.isLoading = false;
      state.filters = {
        type: 'all',
        category: '',
      };
    },
  },
});

export const { setQuery, setResults, setLoading, setFilter, clearSearch } =
  searchSlice.actions;
export default searchSlice.reducer;
