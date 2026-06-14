import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../axios.js";

//  Аутентификация
export const fetchLogin = createAsyncThunk('auth/fetchLogin', async (params) => {
    const  data  = await axios.post('/auth/login', params);
    
    return data.data;
});

//  Авторизация
export const fetchAuthorization = createAsyncThunk('auth/fetchAuthorization', async () => {
    const { data } = await axios.get('/auth/authorization');
    
    return data;
});


//  Регистрация
export const fetchRegister = createAsyncThunk('auth/fetchRegister', async (params) => {
    const { data } = await axios.post('/auth/register', params);

    return data;
});

const initialState = {
    data: null,
    status: 'loading'
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.data = null;
        }
    },
    extraReducers: {
        [fetchLogin.pending]: (state) => {
            state.status = 'loading';
            state.data = null;
        },
        [fetchLogin.fulfilled]: (state, action) => {
            state.status = 'loaded';
            state.data = action.payload;
        },
        [fetchLogin.rejected]: (state) => {
            state.status = 'error';
            state.data = null;
        },
        [fetchAuthorization.pending]: (state) => {
            state.status = 'loading';
            state.data = null;
        },
        [fetchAuthorization.fulfilled]: (state, action) => {
            state.status = 'loaded';
            state.data = action.payload;
        },
        [fetchAuthorization.rejected]: (state) => {
            state.status = 'error';
            state.data = null;
        },
        [fetchRegister.pending]: (state) => {
            state.status = 'loading';
            state.data = null;
        },
        [fetchRegister.fulfilled]: (state, action) => {
            state.status = 'loaded';
            state.data = action.payload;
        },
        [fetchRegister.rejected]: (state) => {
            state.status = 'error';
            state.data = null;
        }
    }
});

export const selectIsAuth = (state) => (Boolean(state.auth.data));

export const authReducer = authSlice.reducer;

export const { logout } = authSlice.actions;