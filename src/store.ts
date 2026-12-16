import { combineReducers, configureStore } from "@reduxjs/toolkit"
import waveCardsReducer from "./slices/wavesSlice"
import usersReducer from "./slices/usersSlice"


export const store = configureStore({
    reducer: combineReducers({
        curCards: waveCardsReducer,
        curUser: usersReducer
    })
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;