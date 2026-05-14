import { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  ScrollView,
  StatusBar,
} from "react-native";
import { login } from "../services/authService";
import { saveToken } from "../storage/tokenStorage";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.spring(logoScale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Campos vacíos", "Por favor ingresa usuario y contraseña.");
      return;
    }
    setLoading(true);
    try {
      const token = await login(username, password);
      await saveToken(token);
      navigation.replace("Products");
    } catch (error) {
      Alert.alert("Error de acceso", String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />

      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />

      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

        <Animated.View style={[styles.logoArea, { transform: [{ scale: logoScale }] }]}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoEmoji}>📦</Text>
          </View>
          <Text style={styles.brandName}>STOCKR</Text>
          <Text style={styles.brandSub}>Sistema de Inventario Inteligente</Text>
        </Animated.View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Bienvenido</Text>
          <Text style={styles.cardSubtitle}>Inicia sesión para continuar</Text>

          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>USUARIO</Text>
            <View style={[styles.inputContainer, focusedField === "user" && styles.inputFocused]}>
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa tu usuario"
                placeholderTextColor="#4a4a5a"
                value={username}
                onChangeText={setUsername}
                onFocus={() => setFocusedField("user")}
                onBlur={() => setFocusedField(null)}
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>CONTRASEÑA</Text>
            <View style={[styles.inputContainer, focusedField === "pass" && styles.inputFocused]}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa tu contraseña"
                placeholderTextColor="#4a4a5a"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedField("pass")}
                onBlur={() => setFocusedField(null)}
                autoCapitalize="none"
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {loading ? "Verificando..." : "Iniciar Sesión"}
            </Text>
            {!loading && <Text style={styles.buttonArrow}>→</Text>}
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>Universidad Don Bosco · DSP404</Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0a0f",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  bgCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#7c3aed22",
    top: -80,
    right: -80,
  },
  bgCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#06b6d422",
    bottom: 100,
    left: -60,
  },
  logoArea: {
    alignItems: "center",
    marginBottom: 36,
  },
  logoIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: "#7c3aed",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  logoEmoji: { fontSize: 32 },
  brandName: {
    fontSize: 32,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: 8,
  },
  brandSub: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: "#13131f",
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  cardTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 28,
  },
  fieldWrapper: { marginBottom: 18 },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#7c3aed",
    letterSpacing: 2,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0a0a0f",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1e1e2e",
    paddingHorizontal: 14,
    height: 52,
  },
  inputFocused: {
    borderColor: "#7c3aed",
  },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input: {
    flex: 1,
    color: "#ffffff",
    fontSize: 15,
  },
  button: {
    backgroundColor: "#7c3aed",
    borderRadius: 14,
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    gap: 8,
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 10,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonArrow: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "700",
  },
  footer: {
    textAlign: "center",
    color: "#2d2d3d",
    fontSize: 12,
    marginTop: 32,
    letterSpacing: 1,
  },
});
