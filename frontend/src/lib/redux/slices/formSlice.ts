import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FormState {
  subscriptionEmails: string[];
  submitStates: {
    [formId: string]: {
      isSubmitting: boolean;
      message: string;
      type: 'success' | 'error' | '';
    };
  };
}

const initialState: FormState = {
  subscriptionEmails: [],
  submitStates: {},
};

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    addSubscriptionEmail: (state, action: PayloadAction<string>) => {
      if (!state.subscriptionEmails.includes(action.payload)) {
        state.subscriptionEmails.push(action.payload);
      }
    },
    setFormState: (
      state,
      action: PayloadAction<{
        formId: string;
        isSubmitting: boolean;
        message: string;
        type: 'success' | 'error' | '';
      }>
    ) => {
      const { formId, isSubmitting, message, type } = action.payload;
      state.submitStates[formId] = { isSubmitting, message, type };
    },
    clearFormState: (state, action: PayloadAction<string>) => {
      delete state.submitStates[action.payload];
    },
    resetFormState: () => initialState,
  },
});

export const { addSubscriptionEmail, setFormState, clearFormState, resetFormState } =
  formSlice.actions;
export default formSlice.reducer;
