import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const MEALS = [
    { id: '1', title: 'Café da Manhã', items: 'Ovos mexidos, pão integral e café preto', time: '08:00' },
    { id: '2', title: 'Almoço', items: 'Arroz, feijão, frango grelhado e salada', time: '12:30' },
    { id: '3', title: 'Lanche', items: 'Iogurte natural com whey e maçã', time: '16:00' },
    { id: '4', title: 'Jantar', items: 'Patinho moído, batata doce e brócolis', time: '20:00' },
];

export default function DietScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>Sua Dieta</Text>
                    <Text style={styles.headerSubtitle}>Plano Nutricional MTP</Text>
                </View>

                {MEALS.map((meal) => (
                    <View key={meal.id} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                                <Feather name="coffee" size={20} color="#C0C0C0" />
                                <Text style={styles.cardTitle}>{meal.title}</Text>
                            </View>
                            <Text style={styles.cardTime}>{meal.time}</Text>
                        </View>
                        <View style={styles.divider} />
                        <Text style={styles.cardDesc}>{meal.items}</Text>
                    </View>
                ))}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000000' },
    scrollContainer: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerContainer: { marginBottom: 30 },
    headerTitle: { color: '#FFFFFF', fontSize: 28, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
    headerSubtitle: { color: '#888888', fontSize: 15, letterSpacing: 0.5 },
    card: { padding: 24, borderRadius: 12, backgroundColor: '#0A0A0A', marginBottom: 16, borderWidth: 1, borderColor: '#222222' },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    cardTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
    cardTime: { color: '#A0A0A0', fontSize: 13, fontWeight: '700' },
    divider: { height: 1, backgroundColor: '#222222', marginBottom: 16 },
    cardDesc: { color: '#D0D0D0', fontSize: 14, lineHeight: 22 },
});
