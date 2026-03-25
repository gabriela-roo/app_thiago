import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const EBOOKS = [
    { id: '1', title: 'Guia de Nutrição Básica' },
    { id: '2', title: 'Mentalidade e Foco MTP' },
];

const VIDEOS = [
    { id: '1', title: 'HIIT em casa (15 min)' },
    { id: '2', title: 'Como executar o Agachamento perfeito' },
];

export default function LibraryScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>Biblioteca</Text>
                    <Text style={styles.headerSubtitle}>Aprenda e evolua.</Text>
                </View>

                {/* EVOLUÇÃO CTA */}
                <TouchableOpacity style={[styles.card, styles.highlightCard]} activeOpacity={0.85}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                        <Feather name="camera" size={24} color="#000" />
                        <Text style={[styles.sectionTitle, { color: '#000', marginBottom: 0 }]}>Fotos de Evolução</Text>
                    </View>
                    <Text style={{ color: '#333', fontSize: 14, lineHeight: 20 }}>Atualize seu banco de imagens para acompanhamento corporal.</Text>
                </TouchableOpacity>

                {/* EBOOKS */}
                <Text style={styles.sectionTitle}>E-books</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16, marginBottom: 30 }}>
                    {EBOOKS.map((ebook) => (
                        <TouchableOpacity key={ebook.id} style={styles.itemCard}>
                            <Feather name="book" size={28} color="#C0C0C0" style={{ marginBottom: 16 }} />
                            <Text style={styles.itemTitle}>{ebook.title}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* VIDEOS */}
                <Text style={styles.sectionTitle}>Vídeos Extras</Text>
                {VIDEOS.map((video) => (
                    <TouchableOpacity key={video.id} style={styles.videoCard}>
                        <View style={styles.videoIconBox}>
                            <Feather name="play" size={16} color="#000" style={{ marginLeft: 2 }} />
                        </View>
                        <Text style={styles.videoTitle}>{video.title}</Text>
                    </TouchableOpacity>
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

    sectionTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '800', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 16, marginTop: 8 },

    card: { padding: 24, borderRadius: 12, backgroundColor: '#0A0A0A', marginBottom: 24, borderWidth: 1, borderColor: '#222222' },
    highlightCard: { backgroundColor: '#E0E0E0', borderColor: '#FFFFFF' },

    itemCard: { width: 140, height: 160, borderRadius: 12, backgroundColor: '#0A0A0A', padding: 16, justifyContent: 'center', borderWidth: 1, borderColor: '#222222' },
    itemTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', lineHeight: 20 },

    videoCard: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, backgroundColor: '#0A0A0A', marginBottom: 12, borderWidth: 1, borderColor: '#222222' },
    videoIconBox: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#C0C0C0', alignItems: 'center', justifyContent: 'center' },
    videoTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '600', flex: 1, lineHeight: 22 }
});
