import React from 'react';
import { TextInput, TextInputProps } from 'react-native';
import { styles } from './StyleBatTextInput';

interface BatTextInputProps extends TextInputProps {
    placeholder: string;
}

export default function BatTextInput({ placeholder, ...props }: BatTextInputProps) {
    return (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#666"
            {...props}
        />
    );
}
