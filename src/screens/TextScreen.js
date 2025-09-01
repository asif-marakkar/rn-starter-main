import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

const TextScreen = () => {
    const [input, setInput] = useState('');

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Enter something..."
                autoCorrect={false}
                autoCapitalize="none"
                value={input}
                onChangeText={setInput}
            />
            <Text style={styles.text}>{input}</Text>
            {input.length < 5 ? (
                <Text style={{ color: 'red' }}>Input must be at least 5 characters</Text>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 8,
        flex: 1,
        justifyContent: 'center',
    },
    input: {
        borderWidth: 1,
        borderColor: '#333',
        padding: 8,
        marginBottom: 16,
        borderRadius: 4,
    },
    text: {
        fontSize: 18,
        color: '#222',
    },
});

export default TextScreen;