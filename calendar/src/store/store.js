
import { configureStore } from "@reduxjs/toolkit"
import { uiSlice, calendaSlice, authSlice } from "./"


export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        calendar: calendaSlice.reducer,
        ui: uiSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
    })
})