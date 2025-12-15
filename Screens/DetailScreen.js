import { View, Text, TextInput, StyleSheet, Button } from "react-native";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "../slice/NoteSlice";

export default function DetailScreen({ route }) {
    const { title, content } = route.params || {};

    const [newTitle, setNewTitle] = useState(title);
    const [newContent, setNewContent] = useState(content);
    const dispatch = useDispatch();
    const handleInsert = (note) => {
        dispatch(addNote({note}));
    }
    return (
        <View>
            <Text>Detail Screen</Text>

            <TextInput
                style={styles.textInputTitle}
                value={newTitle}
                onChangeText={setNewTitle}
                placeholder="Enter title"
            />

            <TextInput
                style={styles.textInputContent}
                value={newContent}
                onChangeText={setNewContent}
                placeholder="Enter content"
            />
            <Button title="Save" onPress={() => {
                const note = {
                    title: newTitle,
                    content: newContent
                };
                handleInsert(note);
            }} />
        </View>
    );
}

const styles = StyleSheet.create({
    textInputTitle: {
        height: 80,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 8,
    },
    textInputContent: {
        height: 80,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 8,
    }
})
