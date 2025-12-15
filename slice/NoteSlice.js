import { supabase } from "../sbClient";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchNotes = createAsyncThunk(
    "notes/fetchNotes",
    async () => {
        const { data, error } = await supabase
            .from('notes')
            .select('*');

        if (error) throw error;

        return data || [];
    }
);

export const addNote = createAsyncThunk(
    "notes/addNote",
    async ({ note }) => {
        const { data, error } = await supabase
            .from('notes')
            .insert([note])
            .single();
        if (error) throw error;
        return data;
    }
);

const notesSlice = createSlice({
    name: 'notes',
    initialState: {
        notes: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchNotes.fulfilled, (state, action) => {
                state.loading = false;
                state.notes = action.payload;
            })
            .addCase(fetchNotes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addNote.pending, (state) => {
                state.loading = true;
            })
            .addCase(addNote.fulfilled, (state, action) => {
                state.loading = false;
                const note = action.payload;                
                if (note && note.id != null) {
                    state.notes.push(note);
                }
            })
            .addCase(addNote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
})
export default notesSlice.reducer;