import React, { useReducer } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ColorCounter from '../components/ColorCounter';

const payload = 5;

const reducer = (state, action) => {
    switch (action.type) {
        case 'change_red':
            return state.red + action.payload > 255 || state.red + action.payload < 0
                ? state
                : { ...state, red: state.red + action.payload };
        case 'change_green':
            return state.green + action.payload > 255 || state.green + action.payload < 0
                ? state
                : { ...state, green: state.green + action.payload };
        case 'change_blue':
            return state.blue + action.payload > 255 || state.blue + action.payload < 0
                ? state
                : { ...state, blue: state.blue + action.payload };
        default:
            return state;
    }
};

const SquareScreen = () => {
    const [state, dispatch] = useReducer(reducer, { red: 0, green: 0, blue: 0 });
    const { red, green, blue } = state;

    return (
        <View style={{padding: 10 }}>
            <ColorCounter
                color="Red"
                onIncrease={() => dispatch({ type: 'change_red', payload: payload })}
                onDecrease={() => dispatch({ type: 'change_red', payload: -payload })}
            />
            <ColorCounter
                color="Green"
                onIncrease={() => dispatch({ type: 'change_green', payload: payload })}
                onDecrease={() => dispatch({ type: 'change_green', payload: -payload })}
            />
            <ColorCounter
                color="Blue"
                onIncrease={() => dispatch({ type: 'change_blue', payload: payload })}
                onDecrease={() => dispatch({ type: 'change_blue', payload: -payload })}
            />

            <View
                style={{
                    height: 150,
                    width: 150,
                    backgroundColor: `rgb(${red},${green},${blue})`,
                    marginTop: 20,
                    alignSelf: 'center',
                }}
            />
            <Text style={{ marginTop: 10, textAlign: 'center' }}>
                rgb({red}, {green}, {blue})
            </Text>
        </View>
    );
};

export default SquareScreen;