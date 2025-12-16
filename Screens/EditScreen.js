import { View, Text, TextInput, StyleSheet, Button, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform, Alert } from "react-native";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNote, fetchNotes, updateNote } from "../slice/NoteSlice";
import Toast from "react-native-toast-message";

export default function EditScreen({ route, navigation }) {
    const { id = null, title = "", content = "" } = route.params || {};

    const [newTitle, setNewTitle] = useState(title);
    const [newContent, setNewContent] = useState(content);

    const dispatch = useDispatch();
    const { error } = useSelector((state) => state.notes)
    const handleInsert = (id,note) => {

        if (error || newTitle.length == 0 || newContent.length == 0) {
            Toast.show({
                type: "error",
                text1: "thêm thất bại" + error.toString()
            })
            return;
        }
        if (id) {
            dispatch(updateNote({ id , note }));
            Toast.show({
                type: "success",
                text1: "Cập nhật thành công" + id
            });

        } else {
        
            Toast.show({
                type: "error",
                text1: "lỗi"
            })

        }
        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={80}
        >
            <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
                <View style={styles.card}>
                    <Text style={styles.header}>Tạo ghi chú mới</Text>
                    <Text style={styles.label}>Tiêu đề</Text>
                    <TextInput
                        style={styles.textInputTitle}
                        value={newTitle}
                        onChangeText={setNewTitle}
                        placeholder="Nhập tiêu đề..."
                        placeholderTextColor="#9e9e9e"
                    />

                    <Text style={styles.label}>Nội dung</Text>
                    <TextInput
                        style={styles.textInputContent}
                        value={newContent}
                        onChangeText={setNewContent}
                        placeholder="Nhập nội dung..."
                        placeholderTextColor="#9e9e9e"
                        multiline
                    />

                    <TouchableOpacity
                        style={styles.saveButton}
                        onPress={() => {
                            const note = {
                                title: newTitle,
                                content: newContent,
                            };
                            handleInsert(id, note);
                        }}
                    >
                        <Text style={styles.saveButtonText}>Lưu ghi chú</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#e0f7fa",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    card: {
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 20,
        elevation: 4,
    },
    header: {
        fontSize: 22,
        fontWeight: "600",
        marginBottom: 16,
        textAlign: "center",
        color: "#00796b",
    },
    label: {
        fontSize: 14,
        fontWeight: "500",
        marginTop: 8,
        marginBottom: 4,
        color: "#424242",
    },
    textInputTitle: {
        height: 48,
        borderColor: "#bdbdbd",
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        backgroundColor: "#fafafa",
    },
    textInputContent: {
        height: 120,
        borderColor: "#bdbdbd",
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingTop: 10,
        backgroundColor: "#fafafa",
        textAlignVertical: "top",
        marginBottom: 16,
    },
    saveButton: {
        marginTop: 8,
        backgroundColor: "#00796b",
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
    },
    saveButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});
