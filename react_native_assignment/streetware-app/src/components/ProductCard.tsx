import React, { useContext, useRef, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductContext } from "../store/ProductContext"; 

export default function ProductCard({ product }: any) {
  const { dispatch } = useContext(ProductContext);
  const [isAdded, setIsAdded] = useState(false);
  const renderCount = useRef(1);
  renderCount.current++;

  const finalPrice = Math.round(product.price * 85);

  const handleAddToCart = () => {
    setIsAdded(true);
    dispatch({ type: 'ADD_TO_CART', payload: product });
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.images?.[0] || product.thumbnail }} style={styles.image} />
        <View style={styles.renderBadge}>
          <Text style={styles.renderText}>RENDERS: {renderCount.current}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text numberOfLines={1} style={styles.brand}>{product.brand || "AESTHETE"}</Text>
        <Text numberOfLines={1} style={styles.title}>{product.title}</Text>
        
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{finalPrice}</Text>
          <TouchableOpacity 
            style={[styles.cartButton, isAdded && styles.cartButtonAdded]} 
            onPress={handleAddToCart}
            disabled={isAdded}
          >
            <Ionicons name={isAdded ? "checkmark" : "add"} size={18} color={isAdded ? "white" : "#2D3436"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: "white", margin: 8, borderWidth: 1, borderColor: '#DFE6E9', borderRadius: 0 },
  imageContainer: { backgroundColor: "#F9F9F9", padding: 15, borderBottomWidth: 1, borderBottomColor: "#DFE6E9" },
  image: { width: "100%", height: 120, resizeMode: "contain" },
  renderBadge: { position: "absolute", top: 8, left: 8, backgroundColor: "#2D3436", paddingHorizontal: 6, paddingVertical: 4 },
  renderText: { fontSize: 8, color: "white", fontWeight: "800", letterSpacing: 1 },
  details: { padding: 15 },
  brand: { fontSize: 10, color: '#B2BEC3', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  title: { fontSize: 14, fontWeight: "700", color: "#2D3436", marginBottom: 12 },
  priceRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  price: { fontSize: 16, fontWeight: "900", color: "#2D3436" },
  cartButton: { borderWidth: 1, borderColor: '#2D3436', width: 32, height: 32, justifyContent: "center", alignItems: "center" },
  cartButtonAdded: { backgroundColor: "#FF7F50", borderColor: "#FF7F50" },
});