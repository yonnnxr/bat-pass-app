import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './Style';
import BatLogo from '../../components/BatLogo/BatLogo';
import BatPasswordGenerator from '../../components/BatPasswordGenerator/BatPasswordGenerator';

export default function Home() {
    return (
        <View style={styles.container}>
            <BatLogo />
            <BatPasswordGenerator />
        </View>
    );
};