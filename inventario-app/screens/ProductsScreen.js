import React, { useState, useCallback, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, Animated, StatusBar,
} from "react-native";
import { getProducts } from "../services/productService";
import { removeToken } from "../storage/tokenStorage";

const getEmoji = (name) => {
  const n = name.toLowerCase();
  if (n.includes("laptop") || n.includes("computadora")) return "💻";
  if (n.includes("mouse") || n.includes("ratón")) return "🖱️";
  if (n.includes("teclado")) return "⌨️";
  if (n.includes("monitor") || n.includes("pantalla")) return "🖥️";
  if (n.includes("auricular") || n.includes("headset") || n.includes("sony")) return "🎧";
  if (n.includes("webcam") || n.includes("cámara") || n.includes("camara")) return "📷";
  if (n.includes("disco") || n.includes("storage") || n.includes("ssd")) return "💾";
  if (n.includes("hub") || n.includes("usb")) return "🔌";
  if (n.includes("ipad") || n.includes("tablet")) return "📱";
  if (n.includes("silla") || n.includes("escritorio")) return "🪑";
  if (n.includes("impresora")) return "🖨️";
  if (n.includes("router") || n.includes("wifi")) return "📡";
  if (n.includes("switch") || n.includes("red")) return "🔀";
  if (n.includes("ups") || n.includes("batería")) return "🔋";
  if (n.includes("proyector")) return "📽️";
  if (n.includes("teléfono") || n.includes("celular")) return "📞";
  if (n.includes("cable")) return "🪢";
  if (n.includes("servidor") || n.includes("server")) return "🗄️";
  return "📦";
};

function ProductCard({ item, onPress, index }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay: index * 80, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 70, friction: 9, delay: index * 80, useNativeDriver: true }),
    ]).start();
  }, []);

  const stockColor = item.stock > 10 ? "#10b981" : item.stock > 3 ? "#f59e0b" : "#ef4444";
  const stockLabel = item.stock > 10 ? "Disponible" : item.stock > 3 ? "Pocas unidades" : "Stock bajo";

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.75}>
        <View style={styles.cardLeft}>
          <View style={[styles.cardIcon, { backgroundColor: stockColor + "22" }]}>
            <Text style={styles.cardEmoji}>{getEmoji(item.name)}</Text>
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardId}>ID: #{item.id} · QR: {item.qrCode}</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: stockColor }]} />
              <Text style={[styles.statusText, { color: stockColor }]}>{stockLabel}</Text>
            </View>
          </View>
        </View>
        <View style={styles.cardRight}>
          <Text style={[styles.stockNumber, { color: stockColor }]}>{item.stock}</Text>
          <Text style={styles.stockLabel}>unidades</Text>
          <Text style={styles.cardArrow}>›</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const headerAnim = useRef(new Animated.Value(0)).current;

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
      Animated.timing(headerAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    } catch (error) {
      Alert.alert("Error", String(error));
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { loadProducts(); }, []));

  const handleLogout = async () => {
    Alert.alert("Cerrar sesión", "¿Estás segura que deseas salir?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Salir", style: "destructive", onPress: async () => { await removeToken(); navigation.replace("Login"); } },
    ]);
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = products.filter((p) => p.stock <= 3).length;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />
      <View style={styles.bgCircle} />

      <Animated.View style={[styles.header, { opacity: headerAnim }]}>
        <View>
          <Text style={styles.headerGreeting}>Panel de control</Text>
          <Text style={styles.headerTitle}>Inventario</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>⏻</Text>
        </TouchableOpacity>
      </Animated.View>

      {!loading && (
        <Animated.View style={[styles.statsRow, { opacity: headerAnim }]}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{products.length}</Text>
            <Text style={styles.statLabel}>Productos</Text>
          </View>
          <View style={[styles.statCard, styles.statCardAccent]}>
            <Text style={[styles.statNumber, { color: "#7c3aed" }]}>{totalStock}</Text>
            <Text style={styles.statLabel}>Total stock</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statNumber, { color: lowStock > 0 ? "#ef4444" : "#10b981" }]}>{lowStock}</Text>
            <Text style={styles.statLabel}>Stock bajo</Text>
          </View>
        </Animated.View>
      )}

      <TouchableOpacity style={styles.scanButton} onPress={() => navigation.navigate("Scanner")} activeOpacity={0.85}>
        <Text style={styles.scanIcon}>⬡</Text>
        <Text style={styles.scanText}>Escanear código QR</Text>
        <Text style={styles.scanArrow}>→</Text>
      </TouchableOpacity>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#7c3aed" />
          <Text style={styles.loadingText}>Cargando productos...</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item, index }) => (
            <ProductCard item={item} index={index} onPress={() => navigation.navigate("ProductDetail", { productId: item.id })} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<Text style={styles.listHeader}>{products.length} productos registrados</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0f" },
  bgCircle: { position: "absolute", width: 400, height: 400, borderRadius: 200, backgroundColor: "#7c3aed18", top: -150, right: -100 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, paddingTop: 60, paddingBottom: 20 },
  headerGreeting: { fontSize: 13, color: "#6b7280", letterSpacing: 1, textTransform: "uppercase" },
  headerTitle: { fontSize: 30, fontWeight: "900", color: "#ffffff", letterSpacing: -0.5 },
  logoutBtn: { width: 42, height: 42, borderRadius: 12, backgroundColor: "#1a1a2e", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#2d2d3d" },
  logoutText: { fontSize: 18 },
  statsRow: { flexDirection: "row", paddingHorizontal: 24, gap: 10, marginBottom: 20 },
  statCard: { flex: 1, backgroundColor: "#13131f", borderRadius: 14, padding: 14, alignItems: "center", borderWidth: 1, borderColor: "#1e1e2e" },
  statCardAccent: { borderColor: "#7c3aed44" },
  statNumber: { fontSize: 24, fontWeight: "900", color: "#ffffff" },
  statLabel: { fontSize: 11, color: "#6b7280", marginTop: 2, letterSpacing: 0.5 },
  scanButton: { marginHorizontal: 24, marginBottom: 20, backgroundColor: "#7c3aed", borderRadius: 16, padding: 18, flexDirection: "row", alignItems: "center", shadowColor: "#7c3aed", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 16, elevation: 10 },
  scanIcon: { fontSize: 20, marginRight: 12, color: "#fff" },
  scanText: { flex: 1, color: "#ffffff", fontSize: 15, fontWeight: "700" },
  scanArrow: { color: "#ffffff", fontSize: 18, fontWeight: "700" },
  loadingContainer: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  loadingText: { color: "#6b7280", fontSize: 14 },
  list: { paddingHorizontal: 24, paddingBottom: 40 },
  listHeader: { fontSize: 12, color: "#4b5563", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 },
  card: { backgroundColor: "#13131f", borderRadius: 16, padding: 16, marginBottom: 10, flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#1e1e2e" },
  cardLeft: { flex: 1, flexDirection: "row", alignItems: "center", gap: 12 },
  cardIcon: { width: 48, height: 48, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  cardEmoji: { fontSize: 24 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 15, fontWeight: "700", color: "#ffffff", marginBottom: 3 },
  cardId: { fontSize: 11, color: "#4b5563", marginBottom: 6 },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 5 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 11, fontWeight: "600" },
  cardRight: { alignItems: "flex-end", gap: 2 },
  stockNumber: { fontSize: 22, fontWeight: "900" },
  stockLabel: { fontSize: 10, color: "#4b5563" },
  cardArrow: { fontSize: 20, color: "#3d3d5c", marginTop: 4 },
});
