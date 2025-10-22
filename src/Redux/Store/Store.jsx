import { configureStore } from "@reduxjs/toolkit";
// ...existing code...
import counterReducer from "../Reducer/Reducer"; //this is counterSlice.reducer from the folder Reducer . Imported as counterReducer here.

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store;
