import { createSlice } from '@reduxjs/toolkit'
import { getProfile, login, updateProfile } from './thunk'

const initialState = {
    user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : {},
    loading: false,
    error: null
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = {};
        }
    },
    extraReducers: (builder) => {
        builder.addCase(login.fulfilled, (state, action) => {
            const { rememberMe } = action?.meta?.arg || {};
            const { data } = action.payload || {};

            state.user = data;
            localStorage.setItem("user", JSON.stringify(data));

            if (rememberMe) {
                localStorage.setItem("rememberedUser", JSON.stringify(action?.meta?.arg));
            }
        })
        builder.addCase(getProfile.fulfilled, (state, action) => {
            const { data } = action.payload || {};
            state.user = { ...state.user, user: data };
        })
        builder.addCase(updateProfile.fulfilled, (state, action) => {
            const { data } = action.payload || {};
            state.user = { ...state.user, user: data };
        })
    }
})

export const { logout } = authSlice.actions;
export default authSlice.reducer