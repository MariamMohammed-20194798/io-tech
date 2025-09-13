import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LanguageState {
  locale: 'en' | 'ar';
  direction: 'ltr' | 'rtl';
}

const initialState: LanguageState = {
  locale: 'en',
  direction: 'ltr',
};

export const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'en' | 'ar'>) => {
      state.locale = action.payload;
      state.direction = action.payload === 'ar' ? 'rtl' : 'ltr';
    },
    toggleLanguage: (state) => {
      state.locale = state.locale === 'en' ? 'ar' : 'en';
      state.direction = state.locale === 'ar' ? 'rtl' : 'ltr';
    },
  },
});

export const { setLanguage, toggleLanguage } = languageSlice.actions;
export default languageSlice.reducer;
