import { useEffect } from "react";
import { View, Text, ActivityIndicator, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { deleteNote, fetchNotes } from "../slice/NoteSlice";
import { Button } from "react-native";
import Toast from "react-native-toast-message";

export default function HomeScreen({ navigation }) {
    const dispatch = useDispatch();
    const { notes, loading, error } = useSelector((state) => state.notes);

    useEffect(() => {

        dispatch(fetchNotes());



    }, [notes.length]);

    return (
        <View style={{ flex: 1, padding: 10, backgroundColor: '#e0f7fa' }}>
            {loading && <ActivityIndicator size="large" color="#0000ff" />}
            {error && <Text>Error: {error}</Text>}
            <FlatList
                data={notes}
                keyExtractor={(note) => note.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => {
                        navigation.navigate('Edit', {
                            id: item.id,
                            title: item.title,
                            content: item.content
                        });
                    }}>
                        <View style={styles.itemNote}>
                            <View style={styles.column}>
                                <Text style={styles.texttitle}>{item.title}</Text>
                                <Text>{item.content}</Text>
                                <Text>{new Date(item.created_at).toLocaleString()}</Text>
                            </View>
                            <Button title="Delete" onPress={() => {
                                dispatch(deleteNote(item.id));
                            }} />
                        </View>
                    </TouchableOpacity>


                )}
            />
            <TouchableOpacity style={styles.buttonAddNote} onPress={() => {
                navigation.navigate('Detail', { title: '', content: '' });
            }}>
                <Text style={styles.textAddNote}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    texttitle: {
        fontSize: 18,
    },
    column: {
        flexDirection: 'column',

    },
    itemNote: {
        flexDirection: 'row',
        borderRadius: 8,
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        padding: 10,
        backgroundColor: '#F9FAFB',
        margin: 5,
    },
    textAddNote: {
        fontSize: 24,
        fontWeight: 'light',
    },
    buttonAddNote: {
        position: 'absolute',
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        bottom: 60,
        right: 20,
        backgroundColor: '#fff',
        borderRadius: 40,
        elevation: 5,
    },
});