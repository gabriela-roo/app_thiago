import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.methodRow}>
                    <Text style={styles.methodText}>MÉTODO <Text style={styles.methodHighlight}>TP</Text></Text>
                </View>

                <View style={styles.underline} />

                <Text style={styles.title}>Avaliação Física</Text>
                <Text style={styles.message}>
                    Inicie sua jornada configurando seus dados básicos para que o Thiago possa planejar o treino ideal.
                </Text>

                <TouchableOpacity onPress={() => router.push('/assessment/step1')} activeOpacity={0.8}>
                    <LinearGradient
                        colors={["#E0E0E0", "#A0A0A0", "#808080"]}
                        style={styles.button}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Text style={styles.buttonText}>INICIAR ANAMNESE</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#000000',
    },
    card: {
        width: '100%',
        maxWidth: 520,
        padding: 32,
        borderRadius: 12,
        backgroundColor: '#0A0A0A',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#222222',
        shadowColor: '#FFFFFF',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 5,
    },
    methodRow: {
        marginBottom: 12,
        alignItems: 'center',
    },
    methodText: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: 4,
    },
    methodHighlight: {
        color: '#C0C0C0',
    },
    underline: {
        height: 1,
        width: 60,
        backgroundColor: '#444444',
        marginBottom: 30,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
        marginBottom: 12,
        letterSpacing: 1,
        textAlign: 'center',
    },
    message: {
        color: '#A0A0A0',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
    },
    button: {
        paddingVertical: 18,
        paddingHorizontal: 40,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#000000',
        fontWeight: '900',
        letterSpacing: 2,
        fontSize: 14,
    },
});
