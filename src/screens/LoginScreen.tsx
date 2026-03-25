import { Entypo, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordReg, setPasswordReg] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [birthDate, setBirthDate] = useState("");

  const handleSignup = () => {
    setPasswordError("");
    if (passwordReg !== confirmPassword) {
      setPasswordError("As senhas não coincidem.");
      return;
    }
    router.push('/welcome');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>MÉTODO <Text style={styles.logoHighlight}>TP</Text></Text>
            <View style={styles.underline} />
            <Text style={styles.tagline}>TRANSFORMAÇÃO E PERFORMANCE</Text>
          </View>

          <View style={styles.formContainer}>
            {!isSignup ? (
              <>
                <Text style={styles.label}>Acesso</Text>

                <View style={styles.inputWrapper}>
                  <Feather name="mail" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput
                    placeholder="E-mail"
                    placeholderTextColor="#666666"
                    style={styles.input}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Senha"
                    placeholderTextColor="#666666"
                    secureTextEntry={!showPassword}
                    style={styles.input}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                    <Entypo name={showPassword ? "eye" : "eye-with-line"} size={18} color="#A0A0A0" />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.buttonShadow} activeOpacity={0.8} onPress={() => router.push('/welcome')}>
                  <LinearGradient
                    colors={["#E0E0E0", "#A0A0A0", "#808080"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primaryButton}
                  >
                    <Text style={styles.primaryText}>ENTRAR</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryButton} onPress={() => setIsSignup(true)}>
                  <Text style={styles.secondaryText}>Não possui conta? <Text style={styles.linkText}>Cadastre-se</Text></Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.label}>Novo Cadastro</Text>
                <View style={styles.inputWrapper}>
                  <Feather name="user" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput placeholder="Nome" placeholderTextColor="#666666" style={styles.input} />
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="phone" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput placeholder="Celular" placeholderTextColor="#666666" style={styles.input} />
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="mail" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput placeholder="E-mail" placeholderTextColor="#666666" style={styles.input} autoCapitalize="none" />
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="calendar" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Nascimento (DD/MM/AAAA)"
                    placeholderTextColor="#666666"
                    style={styles.input}
                    keyboardType="numeric"
                    value={birthDate}
                    onChangeText={setBirthDate}
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Senha"
                    placeholderTextColor="#666666"
                    secureTextEntry={!showPassword}
                    style={styles.input}
                    value={passwordReg}
                    onChangeText={setPasswordReg}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                    <Entypo name={showPassword ? "eye" : "eye-with-line"} size={18} color="#A0A0A0" />
                  </TouchableOpacity>
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={18} color="#A0A0A0" style={styles.inputIcon} />
                  <TextInput
                    placeholder="Confirmar senha"
                    placeholderTextColor="#666666"
                    secureTextEntry={!showPassword}
                    style={styles.input}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                  />
                </View>

                {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

                <TouchableOpacity style={styles.buttonShadow} activeOpacity={0.8} onPress={handleSignup}>
                  <LinearGradient
                    colors={["#E0E0E0", "#A0A0A0", "#808080"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.primaryButton}
                  >
                    <Text style={styles.primaryText}>CRIAR CONTA</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setIsSignup(false)} style={styles.backButton}>
                  <Text style={styles.backText}>Voltar</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  scrollContent: { flexGrow: 1, justifyContent: "center", paddingHorizontal: 30, paddingVertical: 40 },

  logoContainer: { alignItems: "center", marginBottom: 50 },
  logoText: { fontSize: 36, color: '#FFFFFF', fontWeight: "900", letterSpacing: 2 },
  logoHighlight: { color: '#C0C0C0' },
  underline: { height: 2, width: 80, backgroundColor: '#A0A0A0', marginTop: 8 },
  tagline: { color: '#888888', marginTop: 15, fontSize: 11, letterSpacing: 4, fontWeight: '500' },

  formContainer: { width: '100%' },
  label: { color: '#A0A0A0', fontSize: 13, fontWeight: '700', marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 },

  inputWrapper: { marginBottom: 16, position: 'relative', justifyContent: 'center' },
  inputIcon: { position: 'absolute', left: 16, zIndex: 1 },
  input: {
    backgroundColor: '#0A0A0A',
    padding: 18, paddingLeft: 48,
    borderRadius: 8,
    color: '#FFFFFF',
    borderWidth: 1, borderColor: '#222222',
    fontSize: 15,
  },
  eyeIcon: { position: 'absolute', right: 16 },

  buttonShadow: {
    marginTop: 20,
    borderRadius: 8,
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
  },
  primaryButton: { padding: 18, borderRadius: 8, alignItems: "center" },
  primaryText: { color: "#000000", fontWeight: "900", fontSize: 15, letterSpacing: 2 },

  secondaryButton: { marginTop: 30, alignItems: "center" },
  secondaryText: { color: '#888888', fontSize: 14 },
  linkText: { color: '#FFFFFF', fontWeight: 'bold' },

  backButton: { marginTop: 24, alignItems: 'center' },
  backText: { color: '#888888', fontSize: 14, textDecorationLine: 'underline' },
  errorText: { color: '#ff4444', fontSize: 13, marginBottom: 12, textAlign: 'center' }
});
