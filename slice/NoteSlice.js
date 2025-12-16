import Toast from "react-native-toast-message";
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
export const deleteNote = createAsyncThunk(
    'notes/deleteNote',
    async (id) =>{
        const { error} = await supabase
        .from('notes')
        .delete()
        .eq('id',id);
        if (error) throw error;
        return id;
    }
)


export const addNote = createAsyncThunk(
    "notes/addNote",
    async ({ note }) => {
        const { data, error } = await supabase
            .from('notes')
            .insert([note])
            .select()
            .single();
        if (error) throw error;
        return data;
    }
);
export const updateNote = createAsyncThunk(
    "notes/updateNote",
    async({id,note})=>{
        const {data,error} = await supabase
        .from('notes')
        .update(note)
        .eq('id', id)
        .select()
        .single();
        if (error) throw error;
        return data;
    }
)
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
                console.log("Added note:", note);               
                if (note && note.id != null) {
                    state.notes.push(note);
                    
                }
            })
            .addCase(addNote.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(deleteNote.pending,(state)=>{
                state.loading=true;
            })
            .addCase(deleteNote.fulfilled, (state,action) =>{
                state.loading = false;
                const deletedNote = action.payload;
                console.log("Deleted note:", deletedNote);
                if (deletedNote && deletedNote.length > 0) {
                    
                    const deletedId = action.payload;
                    state.notes = state.notes.filter(note => note.id !== deletedId);
                }
            })
            .addCase(deleteNote.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.error.message;
                
            })
            .addCase(updateNote.pending,(state)=>{
                state.loading = true;
            })
            .addCase(updateNote.fulfilled,(state,action)=>{
                state.loading = false;
                console.log("Updated note:", action.payload);
                state.notes = state.notes.map((note) =>
                    note.id === action.payload.id ? action.payload : note
                );
                
            })
            .addCase(updateNote.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.error.message;
                
            });

    }
})
export default notesSlice.reducer;