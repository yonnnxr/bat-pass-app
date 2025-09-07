import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { styles } from './styles';
import BatTextInput from '../BatTextInput/BatTextInput';

export default function BatPasswordGenerator() {
    const [password, setPassword] = useState('');
    const [passwordSize, setPasswordSize] = useState('');

    function generatePassword() {
        const passwordLength = parseInt(passwordSize);
        
        if (isNaN(passwordLength) || passwordLength < 4 || passwordLength > 128) {
            Alert.alert('Erro', 'O tamanho da senha deve ser um número entre 4 e 128 caracteres');
            return;
        }

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
        let generatedPassword = '';
        
        for (let i = 0; i < passwordLength; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            generatedPassword += characters[randomIndex];
        }
        
        setPassword(generatedPassword);
    }

    async function copyToClipboard() {
        if (password) {
            await Clipboard.setStringAsync(password);
            Alert.alert('Sucesso', 'Senha copiada para a área de transferência!');
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <BatTextInput 
                    placeholder="Tamanho da senha (4-128)"
                    value={passwordSize}
                    onChangeText={setPasswordSize}
                    keyboardType="numeric"
                />
            </View>

            <TouchableOpacity 
                style={styles.generateButton}
                onPress={generatePassword}
            >
                <Text style={styles.generateButtonText}>GERAR SENHA</Text>
            </TouchableOpacity>

            {password && (
                <View style={styles.passwordContainer}>
                    <Text style={styles.passwordLabel}>Sua senha:</Text>
                    <View style={styles.passwordBox}>
                        <Text style={styles.passwordText} selectable={true}>
                            {password}
                        </Text>
                    </View>
                    <TouchableOpacity 
                        style={styles.copyButton}
                        onPress={copyToClipboard}
                    >
                        <Text style={styles.copyButtonText}>COPIAR</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}