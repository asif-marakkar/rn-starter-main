import React, { useState } from 'react';
import { View, Button, StyleSheet, FlatList } from 'react-native';

// Helper to generate random RGB color
const randomRgb = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
};

const ColorScreen = () => {
    const [colors, setColors] = useState([]);

    return (
        <View style={styles.container}>
            <Button
                title="Add Color"
                onPress={() => setColors([...colors, randomRgb()])}
            />
            <FlatList
                data={colors}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                    <View style={[styles.colorBox, { backgroundColor: item }]} />
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    colorBox: {
        height: 100,
        width: '100%',
        marginVertical: 10,
        borderRadius: 8,
    },
});

export default ColorScreen;