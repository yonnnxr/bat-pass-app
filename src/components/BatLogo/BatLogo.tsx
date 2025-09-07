import React from 'react';
import { View, Text, Image } from 'react-native';
import { batLogoStyles } from './StyleBatLogo';

export default function BatLogo() {
    return (
        <View style={batLogoStyles.containerBatLogo}>
            <Image source={require('../../../assets/bat-logo.png')} style={batLogoStyles.logo} />
            <Text style={batLogoStyles.text}>BAT PASS GENERATOR</Text>
        </View>
    );
}