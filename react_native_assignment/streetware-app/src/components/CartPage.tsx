import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductContext } from "../store/ProductContext";

export default function CartPage({ navigation }: any) {
  const { cartState, dispatch } = useContext(ProductContext);

  const handleIncrement = (item: any) => dispatch({ type: "INCREMENT", payload: item });
  const handleDecrement = (item: any) => dispatch({ type: "DECREMENT", payload: item });

  const subtotal = cartState.cartItems.reduce((acc: number, item: any) => acc + (Math.round(item.price * 85) * item.quantity), 0);
  const shipping = subtotal > 0 ? 100 : 0; 
  const total = subtotal + shipping;

  const renderItem = ({ item }: any) => {
    const itemPrice = Math.round(item.price * 85);
    
    return (
      <View style={styles.cartItemRow}>
        <Image source={{ uri: item.thumbnail || item.images?.[0] }} style={styles.itemImage} />
        <View style={styles.itemDetails}>
          <Text numberOfLines={1} style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemPrice}>₹{itemPrice}</Text>
        </View>
        <View style={styles.actionContainer}>
          <TouchableOpacity onPress={() => handleDecrement(item)} style={styles.actionButton}>
            <Ionicons name="remove" size={16} color="#2D3436" />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => handleIncrement(item)} style={styles.actionButton}>
            <Ionicons name="add" size={16} color="#2D3436" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>YOUR BAG.</Text>
      </View>

      <FlatList
        data={cartState.cartItems}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>THE BAG IS EMPTY.</Text>
            <TouchableOpacity style={styles.shopNowButton} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.shopNowButtonText}>DISCOVER ITEMS</Text>
            </TouchableOpacity>
          </View>
        }
      />

      {cartState.cartItems.length > 0 && (
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>SUBTOTAL</Text>
            <Text style={styles.summaryValue}>₹{subtotal}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>SHIPPING</Text>
            <Text style={styles.summaryValue}>₹{shipping}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
          <TouchableOpacity style={styles.checkoutButton}>
            <Text style={styles.checkoutButtonText}>SECURE CHECKOUT</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingTop: 40 },
  header: { paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: "#DFE6E9" },
  headerTitle: { fontSize: 28, fontWeight: "900", color: "#2D3436", letterSpacing: 2 },
  listContent: { paddingHorizontal: 20, flexGrow: 1, paddingTop: 10 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", marginTop: 80 },
  emptyText: { color: "#B2BEC3", fontSize: 14, fontWeight: '800', letterSpacing: 2, marginBottom: 20 },
  shopNowButton: { borderBottomWidth: 2, borderBottomColor: '#2D3436', paddingBottom: 4 },
  shopNowButtonText: { color: "#2D3436", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  cartItemRow: { flexDirection: "row", alignItems: "center", paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: "#F9F9F9" },
  itemImage: { width: 70, height: 70, backgroundColor: "#F9F9F9", marginRight: 15, resizeMode: "contain" },
  itemDetails: { flex: 1 },
  itemTitle: { fontSize: 14, fontWeight: "800", color: "#2D3436", marginBottom: 6 },
  itemPrice: { fontSize: 14, color: "#636E72" },
  actionContainer: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#DFE6E9" },
  actionButton: { padding: 8 },
  quantityText: { fontSize: 14, color: "#2D3436", fontWeight: "800", marginHorizontal: 8 },
  summaryContainer: { padding: 25, backgroundColor: "#F9F9F9" },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  summaryLabel: { fontSize: 12, color: "#636E72", fontWeight: "700", letterSpacing: 1 },
  summaryValue: { fontSize: 14, color: "#2D3436", fontWeight: "800" },
  divider: { height: 1, backgroundColor: "#DFE6E9", marginVertical: 15 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 25 },
  totalLabel: { fontSize: 16, color: "#2D3436", fontWeight: "900", letterSpacing: 1 },
  totalValue: { fontSize: 20, color: "#FF7F50", fontWeight: "900" },
  checkoutButton: { backgroundColor: "#2D3436", paddingVertical: 18, alignItems: "center" },
  checkoutButtonText: { color: "white", fontSize: 14, fontWeight: "900", letterSpacing: 2 },
});