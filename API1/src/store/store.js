import {configureStore} from '@reduxjs/toolkit'
import slicesReducer from './slice.js'

export const store = configureStore({
    reducer:{
       slices: slicesReducer
    }
})