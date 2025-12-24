import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from './../../services/userService';

/*
|--------------------------------------------------------------------------
| ASYNC THUNK: FETCH USERS
|--------------------------------------------------------------------------
| - Handles API call
| - Automatically dispatches:
|   pending → fulfilled → rejected
*/ 

export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () => {
        const users = await getUsers();
        return users;
    }
);


/**
 * initialState: global data shape
 * extraReducers: handles async lifecycle
 */
const usersSlice = createSlice ({
    name: "users",
    initialState: {
        data: [],
        loading: false,
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder
          .addCase(fetchUsers.pending, (state) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(fetchUsers.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
          })
          .addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
          });
    },
});

export default usersSlice.reducer;