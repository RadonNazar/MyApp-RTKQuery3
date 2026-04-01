import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type StoredUser = {
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  bio: string;
  updatedAt: string;
};

type UserState = {
  profile: StoredUser | null;
  hydrated: boolean;
};

const initialState: UserState = {
  profile: null,
  hydrated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    hydrateStoredUser(state, action: PayloadAction<StoredUser | null>) {
      state.profile = action.payload;
      state.hydrated = true;
    },
    setStoredUser(state, action: PayloadAction<StoredUser>) {
      state.profile = action.payload;
    },
    clearStoredUser(state) {
      state.profile = null;
    },
  },
});

export const { hydrateStoredUser, setStoredUser, clearStoredUser } = userSlice.actions;
export const userReducer = userSlice.reducer;
