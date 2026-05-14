import { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  Alert,
  Animated,
  ScrollView,
  StatusBar,
} from "react-native";
import { getProductById, updateProductStock } from "../services/productService";

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState("");
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const stockAnim = useRef(new Animated.Value(1)).current;

  const loadProduct = async () => {
    try {
      const data = await getProductById(productId);
      setProduct(data);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
      ]).start();
    } catch (error) {
      Alert.alert("Error", String(error));
      navigation.goBack();
    }
  };

  useEffect(() => {
    loadProduct();
  }, []);

  const handleUpdateStock = async () => {
    const qty = parseInt(quantity);
    if (!qty || qty <= 0) {
      Alert.alert("Cantidad inválida", "Ingresa un número mayor a 0.");
      return;
    }
    if (qty > product.stock) {
      Alert.alert("Stock insuficiente", `Solo hay ${product.stock} unidades disponibles.`);
      return;
    }

    setLoading(true);

    // Stock pulse animation
    Animated.sequence([
      Animated.timing(stockAnim, { toValue: 1.15, duration: 150, useNativeDriver: true }),
      Animated.timing(stockAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();

    try {
      const updated = await updateProductStock(productId, qty);
      setProduct({ ...updated });
      setQuantity("");
      Alert.alert("✓ Salida registrada", `Se retiraron ${qty} unidades del inventario.`);
    } catch (error) {
      Alert.alert("Error", String(error));
    } finally {
      setLoading(false);
    }
  };

  if (!product) {
    return (
      <View style={styles.loadingScreen}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#7c3aed" />
        <Text style={styles.loadingText}>Cargando producto...</Text>
      </View>
    );
  }

  const stockColor =
    product.stock > 10 ? "#10b981" : product.stock > 3 ? "#f59e0b" : "#ef4444";
  const stockPercent = Math.min((product.stock / 30) * 100, 100);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />

      <View style={styles.bgCircle} />

      <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>

        {/* Product Hero */}
        <View style={styles.heroCard}>
          <View style={[styles.heroIcon, { backgroundColor: stockColor + "22" }]}>
            <Text style={styles.heroEmoji}>📦</Text>
          </View>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>#{product.id}</Text>
          </View>
          <Text style={styles.heroName}>{product.name}</Text>
          <Text style={styles.heroQr}>QR: {product.qrCode}</Text>
          {product.descripcion && (
            <Text style={styles.heroDesc}>{product.descripcion}</Text>
          )}
        </View>

        {/* Stock Card */}
        <View style={styles.stockCard}>
          <View style={styles.stockHeader}>
            <Text style={styles.stockTitle}>STOCK ACTUAL</Text>
            <View style={[styles.stockStatusBadge, { backgroundColor: stockColor + "22" }]}>
              <View style={[styles.dot, { backgroundColor: stockColor }]} />
              <Text style={[styles.stockStatusText, { color: stockColor }]}>
                {product.stock > 10 ? "Óptimo" : product.stock > 3 ? "Moderado" : "Crítico"}
              </Text>
            </View>
          </View>

          <Animated.Text
            style={[styles.stockBig, { color: stockColor, transform: [{ scale: stockAnim }] }]}
          >
            {product.stock}
          </Animated.Text>
          <Text style={styles.stockUnit}>unidades disponibles</Text>

          {/* Progress bar */}
          <View style={styles.progressBg}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: `${stockPercent}%`, backgroundColor: stockColor },
              ]}
            />
          </View>
          <Text style={styles.progressLabel}>{Math.round(stockPercent)}% de capacidad</Text>
        </View>

        {/* Salida de inventario */}
        <View style={styles.actionCard}>
          <Text style={styles.actionTitle}>Registrar Salida</Text>
          <Text style={styles.actionSub}>Ingresa la cantidad a retirar del inventario</Text>

          <View
            style={[
              styles.inputContainer,
              focusedInput && styles.inputFocused,
            ]}
          >
            <Text style={styles.inputIcon}>📤</Text>
            <TextInput
              style={styles.input}
              placeholder="Cantidad a retirar"
              placeholderTextColor="#4a4a5a"
              keyboardType="numeric"
              value={quantity}
              onChangeText={setQuantity}
              onFocus={() => setFocusedInput(true)}
              onBlur={() => setFocusedInput(false)}
            />
            {quantity !== "" && (
              <TouchableOpacity onPress={() => setQuantity("")}>
                <Text style={styles.clearBtn}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity
            style={[styles.button, (loading || !quantity) && styles.buttonDisabled]}
            onPress={handleUpdateStock}
            disabled={loading || !quantity}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {loading ? "Procesando..." : "Confirmar salida"}
            </Text>
            {!loading && <Text style={styles.buttonIcon}>→</Text>}
          </TouchableOpacity>
        </View>

      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0a0f",
  },
  scroll: {
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: "#0a0a0f",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    color: "#6b7280",
    fontSize: 14,
  },
  bgCircle: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#7c3aed15",
    top: -80,
    right: -80,
  },
  backBtn: {
    marginTop: 60,
    marginBottom: 24,
    alignSelf: "flex-start",
  },
  backText: {
    color: "#7c3aed",
    fontSize: 15,
    fontWeight: "600",
  },
  heroCard: {
    backgroundColor: "#13131f",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroEmoji: {
    fontSize: 38,
  },
  heroBadge: {
    backgroundColor: "#7c3aed22",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  heroBadgeText: {
    color: "#7c3aed",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heroName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 6,
  },
  heroQr: {
    fontSize: 13,
    color: "#4b5563",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  heroDesc: {
    fontSize: 13,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
  },
  stockCard: {
    backgroundColor: "#13131f",
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  stockHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  stockTitle: {
    fontSize: 11,
    color: "#6b7280",
    fontWeight: "700",
    letterSpacing: 2,
  },
  stockStatusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stockStatusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  stockBig: {
    fontSize: 64,
    fontWeight: "900",
    lineHeight: 70,
    marginBottom: 4,
  },
  stockUnit: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 20,
  },
  progressBg: {
    height: 6,
    backgroundColor: "#1e1e2e",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  progressLabel: {
    fontSize: 11,
    color: "#4b5563",
    textAlign: "right",
  },
  actionCard: {
    backgroundColor: "#13131f",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1e1e2e",
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 4,
  },
  actionSub: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 20,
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
    marginBottom: 16,
  },
  inputFocused: {
    borderColor: "#7c3aed",
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  clearBtn: {
    color: "#4b5563",
    fontSize: 14,
    padding: 4,
  },
  button: {
    backgroundColor: "#7c3aed",
    borderRadius: 14,
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonIcon: {
    color: "#ffffff",
    fontSize: 18,
  },
});
