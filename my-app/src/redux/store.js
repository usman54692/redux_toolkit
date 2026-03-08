import { configureStore } from '@reduxjs/toolkit'
import merub from './features/CounterSlice.js'

export const store = configureStore({
  reducer: {
    counter:merub,
    

  },
})

