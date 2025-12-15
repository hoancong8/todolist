import { configureStore } from "@reduxjs/toolkit";
import notesSlice from "../slice/NoteSlice";

export const store = configureStore({
    reducer: {
        notes: notesSlice
    }
})