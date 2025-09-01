import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const friends = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 27 },
    { name: 'Charlie', age: 23 },
    { name: 'David', age: 29 },
    { name: 'Eva', age: 24 },
];

const ListScreen = () => {
    return (
        <View style={styles.container}>
        <FlatList
        showsVerticalScrollIndicator={false}
        data={friends}
        keyExtractor={(friend) => friend.name}
        renderItem={({ item }) => (
            <Text style={styles.item}>
            {item.name} - Age {item.age}
            </Text>
        )}
        />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'yellow',
        margin: 20,
    },
    item: {
        fontSize: 18,
        marginVertical: 10,
    },
});

export default ListScreen;