import { useEffect } from "react";
import { View, Text, ActivityIndicator, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotes } from "../slice/NoteSlice";
import { Button } from "react-native";

export default function HomeScreen({navigation}) {
    const dispatch = useDispatch();
    const { notes, loading, error } = useSelector((state) => state.notes);

    useEffect(() => {
        dispatch(fetchNotes());
        console.log("Notes:", notes);
    }, [dispatch])
    return (
        <View style={{ flex: 1, padding: 10, backgroundColor: '#e0f7fa' }}>
            {loading && <ActivityIndicator size="large" color="#0000ff" />}
            {error && <Text>Error: {error}</Text>}
            <FlatList
                data={notes}
                keyExtractor={(note) => note.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (   // ✅ item là từng phần tử trong notes
                    <TouchableOpacity onPress={() => {
                        navigation.navigate('Detail', {
                            
                            title: item.title,
                            content: item.content
                        });
                    }}>
                        <View style={styles.container}>
                            <View style={styles.column}>
                                <Text style={styles.texttitle}>{item.title}</Text>
                                <Text>{item.content}</Text>
                                <Text>{new Date(item.created_at).toLocaleString()}</Text>
                            </View>
                            <Button title="Delete" onPress={() => { }} />
                        </View>
                    </TouchableOpacity>


                )}
            />
            <TouchableOpacity style={styles.buttonAddNote} onPress={()=>{
                navigation.navigate('Detail',{title:'',content:''});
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
    container: {
        flexDirection: 'row',

        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 8,
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        padding: 10,
        backgroundColor: '#f9c2ff',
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