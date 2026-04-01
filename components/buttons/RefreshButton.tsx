import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface RefreshButtonProps {
    title: string;
    onPress: () => void;
}

export default function RefreshButton({ title, onPress }: RefreshButtonProps) {
    return (
        <TouchableOpacity style={styles.reloadButton} onPress={onPress}>
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    reloadButton: {
        alignSelf: 'flex-start',
        margin: 10,
        padding: 10,
        backgroundColor: '#007bff',
        borderRadius: 5
    },

    text: {
        color: "white",
        fontSize: 16,
    }
});