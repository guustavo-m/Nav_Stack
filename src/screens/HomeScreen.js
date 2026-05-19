import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Home Screen</Text>
            <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Details')}
            >
            <Text style={styles.buttonText}>Go to Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Profile')}
            >
            <Text style={styles.buttonText}>Go to Profile</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333'
    },
    button: {
        backgroundColor: '#007bff',
        paddingVertical: 12,
        borderRadius: 25,
        paddingHorizontal: 30,
        marginBottom: 10,
        elevation: 2,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    }
})

export default HomeScreen;