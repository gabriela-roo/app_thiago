import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

                <View style={styles.headerContainer}>
                    <View style={styles.avatar}>
                        <Feather name="user" size={40} color="#000" />
                    </View>
                    <Text style={styles.userName}>João Silva</Text>
                    <Text style={styles.userEmail}>joao.silva@email.com</Text>
                </View>

                <Text style={styles.sectionTitle}>Sua Jornada</Text>
                <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/assessment/step1')}>
                    <View style={styles.menuContent}>
                        <Feather name="clipboard" size={20} color="#C0C0C0" />
                        <Text style={styles.menuText}>Refazer Anamnese</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#666" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.menuContent}>
                        <Feather name="camera" size={20} color="#C0C0C0" />
                        <Text style={styles.menuText}>Fotos de Evolução</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#666" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.menuContent}>
                        <Feather name="star" size={20} color="#C0C0C0" />
                        <Text style={styles.menuText}>Meu Plano: Pro</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#666" />
                </TouchableOpacity>

                <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Configurações</Text>
                <TouchableOpacity style={styles.menuItem}>
                    <View style={styles.menuContent}>
                        <Feather name="settings" size={20} color="#C0C0C0" />
                        <Text style={styles.menuText}>Ajustes do Aplicativo</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color="#666" />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.menuItem, { borderBottomWidth: 0, marginTop: 16 }]} onPress={() => router.replace('/')}>
                    <View style={styles.menuContent}>
                        <Feather name="log-out" size={20} color="#FF3333" />
                        <Text style={[styles.menuText, { color: '#FF3333' }]}>Sair</Text>
                    </View>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000000' },
    scrollContainer: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerContainer: { alignItems: 'center', marginBottom: 40 },
    avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
    userName: { color: '#FFFFFF', fontSize: 24, fontWeight: '900', marginBottom: 4, letterSpacing: 0.5 },
    userEmail: { color: '#888888', fontSize: 14 },

    sectionTitle: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 16, marginTop: 8 },

    menuItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#1A1A1A' },
    menuContent: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    menuText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' }
});
