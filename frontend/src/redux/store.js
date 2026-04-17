import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api/Api";   
import userReducer from "./features/userSlice";
import cartReducer from "./features/cartSlice";
import { orderApi } from "./api/orderApi";

export const store = configureStore({
    reducer: {
        auth: userReducer,
        cart: cartReducer,
        [api.reducerPath]: api.reducer,
        [orderApi.reducerPath]: orderApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware),
});