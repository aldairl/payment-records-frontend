import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    paidUsers: [],
    loading: false,
    error: '',
    message: '',
}

export const reportSlice = createSlice({
    name: 'report',
    initialState,
    reducers: {
        setPaidUsers: (state, { payload }) => {
            state.paidUsers = payload
            state.loading = false
            state.error = ''
        },
        setLoading: (state, { payload }) => {
            state.loading = payload
        },
        setError: (state, { payload }) => {
            state.error = payload
            state.loading = false
        },
        cleanReports: (state) => {
            state.paidUsers = []
            state.loading = false
            state.error = ''
            state.message = ''
        },
    }
})

export const { setPaidUsers, setLoading, setError, cleanReports } = reportSlice.actions
