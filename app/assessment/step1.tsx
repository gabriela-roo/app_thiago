import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const OBJECTIVE_OPTIONS = [
  'Emagrecimento',
  'Hipertrofia',
  'Performance',
  'Recondicionamento',
  'Outro',
];

const HOURS_OPTIONS = [
  'Até 5 h/semana',
  '5-10 h/semana',
  '10-15 h/semana',
  '15-20 h/semana',
  '20+ h/semana',
];

const RATING_OPTIONS = [
  'Excelente',
  'Bom',
  'Regular',
  'Ruim',
];

export default function AssessmentScreen() {
  const router = useRouter();

  // Step 1: Objetivo
  const [selectedObjective, setSelectedObjective] = useState<string | null>(null);
  const [otherObjectiveText, setOtherObjectiveText] = useState('');

  // Step 2: Profissão e Carga Horária
  const [profession, setProfession] = useState('');
  const [selectedHours, setSelectedHours] = useState<string | null>(null);

  // Step 3: Dias de treino
  const [trainingSchedule, setTrainingSchedule] = useState('');

  // Step 4: Tempo de treino
  const [trainingDuration, setTrainingDuration] = useState('');

  // Step 5: Saúde e Bem-estar
  const [hasInjury, setHasInjury] = useState<string | null>(null);
  const [injuryText, setInjuryText] = useState('');
  const [hasHealthIssue, setHasHealthIssue] = useState<string | null>(null);
  const [healthIssueText, setHealthIssueText] = useState('');
  const [stressLevel, setStressLevel] = useState<string | null>(null);
  const [sleepQuality, setSleepQuality] = useState<string | null>(null);

  const isObjectiveValid = selectedObjective !== null && (selectedObjective !== 'Outro' || otherObjectiveText.trim().length > 0);
  const isProfessionValid = profession.trim().length > 0 && selectedHours !== null;
  const isScheduleValid = trainingSchedule.trim().length > 0;
  const isDurationValid = trainingDuration.trim().length > 0;
  const isInjuryValid = hasInjury !== null && (hasInjury === 'Não' || injuryText.trim().length > 0);
  const isHealthValid = hasHealthIssue !== null && (hasHealthIssue === 'Não' || healthIssueText.trim().length > 0);
  const isWellnessValid = stressLevel !== null && sleepQuality !== null;

  const canProceed = isObjectiveValid && isProfessionValid && isScheduleValid && isDurationValid && isInjuryValid && isHealthValid && isWellnessValid;

  const handleSubmit = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Anamnese Completa</Text>
            <Text style={styles.headerSubtitle}>Precisamos conhecer você melhor para montar o treino ideal.</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Feather name="target" size={20} color="#A0A0A0" />
              <Text style={styles.sectionTitle}>Qual é seu objetivo principal?</Text>
            </View>
            <View style={styles.options}>
              {OBJECTIVE_OPTIONS.map((opt) => {
                const active = selectedObjective === opt;
                return (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.option, active && styles.optionActive]}
                    onPress={() => setSelectedObjective(opt)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.optionText, active && styles.optionTextActive]}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {selectedObjective === 'Outro' && (
              <TextInput
                placeholder="Descreva seu objetivo"
                placeholderTextColor="#666666"
                value={otherObjectiveText}
                onChangeText={setOtherObjectiveText}
                style={styles.input}
              />
            )}
          </View>

          {/* SECTION 2: PROFISSÃO E CARGA */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Feather name="briefcase" size={20} color="#A0A0A0" />
              <Text style={styles.sectionTitle}>Rotina e Trabalho</Text>
            </View>
            <Text style={styles.label}>Sua Profissão</Text>
            <TextInput
              placeholder="Ex: Personal trainer, Estudante, Analista..."
              placeholderTextColor="#666666"
              value={profession}
              onChangeText={setProfession}
              style={[styles.input, { marginBottom: 16 }]}
            />

            <Text style={styles.label}>Carga horária semanal de trabalho/estudo</Text>
            <View style={styles.optionsGrid}>
              {HOURS_OPTIONS.map((h) => {
                const active = selectedHours === h;
                return (
                  <TouchableOpacity
                    key={h}
                    style={[styles.optionHalf, active && styles.optionActive]}
                    onPress={() => setSelectedHours(h)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.optionText, active && styles.optionTextActive, { fontSize: 13 }]}>{h}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* SECTION 3: DIAS E HORARIOS */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Feather name="calendar" size={20} color="#A0A0A0" />
              <Text style={styles.sectionTitle}>Disponibilidade de Treino</Text>
            </View>
            <Text style={styles.subtitle}>
              Seja exato (ex: segunda, terça 09:30), pois isso afetará a divisão do seu treino.
            </Text>
            <TextInput
              placeholder="Ex: segunda, terça, quinta e sexta às 19:00"
              placeholderTextColor="#666666"
              value={trainingSchedule}
              onChangeText={setTrainingSchedule}
              style={styles.textArea}
              multiline
            />
          </View>

          {/* SECTION 4: TEMPO DE TREINO */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Feather name="clock" size={20} color="#A0A0A0" />
              <Text style={styles.sectionTitle}>Histórico Esportivo</Text>
            </View>
            <Text style={styles.label}>Há quanto tempo você treina ininterruptamente?</Text>
            <TextInput
              placeholder="Ex: Treino há 3 anos consistentes de 4 a 5x. / Nunca."
              placeholderTextColor="#666666"
              value={trainingDuration}
              onChangeText={setTrainingDuration}
              style={styles.textArea}
              multiline
            />
          </View>

          {/* SECTION 5: SAÚDE E LIMITAÇÕES */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Feather name="activity" size={20} color="#A0A0A0" />
              <Text style={styles.sectionTitle}>Saúde e Físico</Text>
            </View>

            <Text style={styles.label}>Possui alguma lesão ou dor crônica (joelho, coluna, ombro, etc)?</Text>
            <View style={styles.optionsRow}>
              {['Sim', 'Não'].map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionHalf, hasInjury === opt && styles.optionActive]}
                  onPress={() => setHasInjury(opt)}
                >
                  <Text style={[styles.optionText, hasInjury === opt && styles.optionTextActive]}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {hasInjury === 'Sim' && (
              <TextInput
                placeholder="Qual lesão/dor?"
                placeholderTextColor="#666666"
                value={injuryText}
                onChangeText={setInjuryText}
                style={[styles.input, { marginBottom: 16 }]}
              />
            )}

            <Text style={styles.label}>Uso de medicação contínua ou problema cardiovascular agudo/crônico?</Text>
            <View style={styles.optionsRow}>
              {['Sim', 'Não'].map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionHalf, hasHealthIssue === opt && styles.optionActive]}
                  onPress={() => setHasHealthIssue(opt)}
                >
                  <Text style={[styles.optionText, hasHealthIssue === opt && styles.optionTextActive]}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {hasHealthIssue === 'Sim' && (
              <TextInput
                placeholder="Qual condição ou medicação?"
                placeholderTextColor="#666666"
                value={healthIssueText}
                onChangeText={setHealthIssueText}
                style={[styles.input, { marginBottom: 16 }]}
              />
            )}

            <Text style={styles.label}>Nível de Estresse ultimamente:</Text>
            <View style={styles.optionsGrid}>
              {RATING_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionHalf, stressLevel === opt && styles.optionActive]}
                  onPress={() => setStressLevel(opt)}
                >
                  <Text style={[styles.optionText, stressLevel === opt && styles.optionTextActive]}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Qualidade do Sono:</Text>
            <View style={styles.optionsGrid}>
              {RATING_OPTIONS.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[styles.optionHalf, sleepQuality === opt && styles.optionActive]}
                  onPress={() => setSleepQuality(opt)}
                >
                  <Text style={[styles.optionText, sleepQuality === opt && styles.optionTextActive]}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* SUBMIT */}
          <View style={{ marginTop: 20 }}>
            <TouchableOpacity disabled={!canProceed} onPress={handleSubmit} activeOpacity={0.9} style={styles.buttonShadow}>
              <LinearGradient
                colors={canProceed ? ["#E0E0E0", "#A0A0A0", "#808080"] : ["#333333", "#222222", "#1A1A1A"]}
                style={[styles.button, !canProceed && styles.buttonDisabled]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={[styles.buttonText, !canProceed && styles.buttonTextDisabled]}>Enviar Anamnese</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  scrollContainer: { flexGrow: 1, alignItems: 'center', justifyContent: 'flex-start', padding: 20, paddingBottom: 60, paddingTop: 50 },
  headerContainer: { width: '100%', maxWidth: 640, marginBottom: 24, marginTop: 20 },
  headerTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '900', letterSpacing: 0.5, marginBottom: 6 },
  headerSubtitle: { color: '#888888', fontSize: 14, lineHeight: 20 },

  card: { width: '100%', maxWidth: 640, padding: 24, borderRadius: 12, backgroundColor: '#0A0A0A', marginBottom: 16, borderWidth: 1, borderColor: '#222222' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 18, gap: 10 },
  sectionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },

  label: { color: '#E0E0E0', fontSize: 13, fontWeight: '700', marginBottom: 10, marginTop: 8, textTransform: 'uppercase' },
  subtitle: { color: '#888888', fontSize: 12, marginBottom: 14, fontStyle: 'italic', lineHeight: 18 },

  options: { width: '100%', gap: 10, marginBottom: 12 },
  optionsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },

  option: { paddingVertical: 14, paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#111111', borderWidth: 1, borderColor: '#222222' },
  optionHalf: { flex: 1, minWidth: '45%', paddingVertical: 12, paddingHorizontal: 10, borderRadius: 8, backgroundColor: '#111111', alignItems: 'center', borderWidth: 1, borderColor: '#222222' },

  optionActive: { backgroundColor: '#222222', borderColor: '#A0A0A0' },
  optionText: { color: '#888888', fontSize: 14, textAlign: 'center', fontWeight: '500' },
  optionTextActive: { color: '#FFFFFF', fontWeight: '800' },

  input: { width: '100%', padding: 14, borderRadius: 8, backgroundColor: '#0A0A0A', color: '#FFFFFF', borderWidth: 1, borderColor: '#333333', fontSize: 14 },
  textArea: { width: '100%', padding: 14, borderRadius: 8, backgroundColor: '#0A0A0A', color: '#FFFFFF', borderWidth: 1, borderColor: '#333333', height: 100, textAlignVertical: 'top', fontSize: 14 },

  buttonShadow: {
    borderRadius: 8,
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  button: { paddingVertical: 18, borderRadius: 8, alignItems: 'center', width: '100%' },
  buttonDisabled: { opacity: 0.8 },
  buttonText: { color: '#000000', fontWeight: '900', fontSize: 15, letterSpacing: 2 },
  buttonTextDisabled: { color: '#666666' },
});
