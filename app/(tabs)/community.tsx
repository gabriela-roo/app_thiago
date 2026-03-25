import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const POSTS = [
    { id: '1', user: 'Thiago (Admin)', content: 'Bom dia time! Foco total nos treinos de perna essa semana. Não esqueçam de bater as proteínas.', likes: 12, comments: 4, type: 'admin' },
    { id: '2', user: 'João Pedro', content: 'Finalmente bati meu PR no agachamento! 120kg 🎉', likes: 8, comments: 2, type: 'student' },
    { id: '3', user: 'Maria Silva', content: 'Dieta ajustada, foco total! Obrigado equipe.', likes: 5, comments: 1, type: 'student' },
];

export default function CommunityScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>Comunidade</Text>
                    <Text style={styles.headerSubtitle}>Compartilhe com o Método TP.</Text>
                </View>

                {POSTS.map((post) => (
                    <View key={post.id} style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View style={[styles.avatar, post.type === 'admin' && styles.avatarAdmin]}>
                                <Feather name={post.type === 'admin' ? "star" : "user"} size={16} color={post.type === 'admin' ? "#000" : "#FFF"} />
                            </View>
                            <Text style={styles.cardUser}>{post.user}</Text>
                        </View>
                        <Text style={styles.cardDesc}>{post.content}</Text>
                        <View style={styles.actions}>
                            <View style={styles.actionItem}>
                                <Feather name="heart" size={18} color="#888888" />
                                <Text style={styles.actionText}>{post.likes}</Text>
                            </View>
                            <View style={styles.actionItem}>
                                <Feather name="message-circle" size={18} color="#888888" />
                                <Text style={styles.actionText}>{post.comments}</Text>
                            </View>
                        </View>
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
    cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
    avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#222222', alignItems: 'center', justifyContent: 'center' },
    avatarAdmin: { backgroundColor: '#C0C0C0' },
    cardUser: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
    cardDesc: { color: '#D0D0D0', fontSize: 15, lineHeight: 24, marginBottom: 20 },
    actions: { flexDirection: 'row', gap: 24, marginTop: 8, borderTopWidth: 1, borderTopColor: '#222', paddingTop: 16 },
    actionItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    actionText: { color: '#888888', fontSize: 14, fontWeight: '600' }
});
