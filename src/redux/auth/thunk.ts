import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit"

export const login = createAsyncThunk('auth/login',
    async (payload, { rejectWithValue }) => {
        try {
            const { email, password } = payload || {}
            const response = await axios.post('admin/auth/login', { email, password })
            return response?.data || {};
        }
        catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const getProfile = createAsyncThunk('auth/getProfile',
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.get('admin/auth/profile')
            return response?.data || {};
        }
        catch (error) {
            return rejectWithValue(error);
        }
    }
)

export const updateProfile = createAsyncThunk('auth/updateProfile',
    async (payload, { rejectWithValue }) => {
        try {
            const response = await axios.patch('admin/auth/profile', payload)
            return response?.data || {};
        }
        catch (error) {
            return rejectWithValue(error);
        }
    }
)