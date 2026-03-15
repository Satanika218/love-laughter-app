import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { apiClient } from '@api/client';
import { AuthTokens, ApiResponse } from '@types/api.types';

export interface AuthState {
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  loading: boolean;
  error?: string;
}

const initialState: AuthState = {
  tokens: null,
  isAuthenticated: false,
  loading: false
};

interface LoginPayload {
  email?: string;
  phone?: string;
  password: string;
}

export const loginThunk = createAsyncThunk(
  'auth/login',
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const res = await apiClient.post<ApiResponse<AuthTokens>>('/auth/login', payload);
      return res.data.data;
    } catch (err: any) {
      return rejectWithValue(err?.response?.data?.message ?? 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.tokens = null;
      state.isAuthenticated = false;
      state.error = undefined;
    },
    setTokens(state, action: PayloadAction<AuthTokens>) {
      state.tokens = action.payload;
      state.isAuthenticated = true;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.tokens = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = String(action.payload ?? 'Login failed');
      });
  }
});

export const { logout, setTokens } = authSlice.actions;

export default authSlice.reducer;

