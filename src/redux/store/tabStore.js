import {configureStore} from '@reduxjs/toolkit';
import tabReducer from "../slices/tabContent"

export const store=configureStore({
    reducer:{
        tab: tabReducer
    }
})