import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const TRAINING_PLANS = [
    {
        id: 'plan_jan',
        title: 'Treino Janeiro',
        workouts: [
            { id: '1', title: 'Treino Janeiro - Peito e Tríceps', duration: '45 min', focus: 'Hipertrofia' },
            { id: '2', title: 'Treino Fevereiro - Costas e Bíceps', duration: '50 min', focus: 'Força' },
            { id: '3', title: 'Treino Março', duration: '1 mes', focus: 'Resistência' },
        ],
    },
    {
        id: 'plan_fev',
        title: 'Treino Fevereiro',
        workouts: [
            { id: '4', title: 'Treino A - Full Body', duration: '55 min', focus: 'Condicionamento' },
            { id: '5', title: 'Treino B - Core e Mobilidade', duration: '40 min', focus: 'Flexibilidade' },
        ],
    },
];

export default function WorkoutsScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>Seus Treinos</Text>
                    <Text style={styles.headerSubtitle}>Preparado para hoje?</Text>
                </View>

                {TRAINING_PLANS.map((plan) => (
                    <View key={plan.id} style={styles.planSection}>
                        <Text style={styles.planTitle}>{plan.title}</Text>

                        {plan.workouts.map((workout) => (
                            <TouchableOpacity key={workout.id} style={styles.card} activeOpacity={0.8}>
                                <View style={styles.cardHeader}>
                                    <View>
                                        <Text style={styles.cardTitle}>{workout.title}</Text>
                                        <Text style={styles.cardSubtitle}>{workout.duration} • {workout.focus}</Text>
                                    </View>
                                    <Feather name="play-circle" size={32} color="#C0C0C0" />
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                ))}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000000' },
    scrollContainer: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerContainer: { marginBottom: 40 },
    headerTitle: { color: '#FFFFFF', fontSize: 32, fontWeight: '900', letterSpacing: 1, marginBottom: 8 },
    headerSubtitle: { color: '#A0A0A0', fontSize: 16, letterSpacing: 0.5 },
    planSection: { marginBottom: 32 },
    planTitle: { color: '#C0C0C0', fontSize: 20, fontWeight: '700', marginBottom: 16, letterSpacing: 1, textTransform: 'uppercase' },
    card: { padding: 20, borderRadius: 16, backgroundColor: '#0A0A0A', marginBottom: 12, borderWidth: 1, borderColor: '#333333' },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', marginBottom: 6, letterSpacing: 0.5 },
    cardSubtitle: { color: '#888888', fontSize: 14, fontWeight: '500' },
});
