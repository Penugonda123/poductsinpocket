import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";
export type Toast = {
  id: string;
  title: string;
  description?: string;
  type?: "success" | "error" | "info";
};

type UiState = {
  theme: ThemeMode;
  toasts: Toast[];
};

const initialState: UiState = {
  theme: "light",
  toasts: []
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload;
    },
    addToast: {
      reducer: (state, action: PayloadAction<Toast>) => {
        state.toasts.push(action.payload);
      },
      prepare: (toast: Omit<Toast, "id">) => ({
        payload: {
          id: nanoid(),
          ...toast
        }
      })
    },
    dismissToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    }
  }
});

export const { addToast, dismissToast, setTheme } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
