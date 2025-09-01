import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import ImageDetail from '../components/ImageDetail';

const images = [
    { title: 'Beach', source: require('../../assets/beach.jpg') },
    { title: 'Forest', source: require('../../assets/forest.jpg') },
    { title: 'Mountain', source: require('../../assets/mountain.jpg') },
];

const ImageListScreen = () => {
    return (
        <ScrollView>
            <View style={styles.container}>
                {images.map((img) => (
                    <ImageDetail key={img.title} title={img.title} source={img.source} />
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    imageContainer: {
        marginBottom: 24,
        alignItems: 'center',
    },
    image: {
        width: 300,
        height: 200,
        borderRadius: 10,
    },
    title: {
        marginTop: 8,
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default ImageListScreen;