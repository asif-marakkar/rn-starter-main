import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const ImageDetail = ({ title, source }) => {
    return (
        <View style={styles.container}>
            <Image source={source} style={styles.image} />
            <Text style={styles.title}>{title}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 10,
    },
    image: {
        width: 200,
        height: 120,
        borderRadius: 8,
    },
    title: {
        marginTop: 8,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ImageDetail;