import React from "react";
import { View, Text, StyleSheet, Image, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "./CustomButton";

const { width } = Dimensions.get("window");
// Perfect dynamic layout width calculations for 2 columns with spacing offsets
const CARD_WIDTH = (width - 54) / 2;

export default function ProductCard({ product, onAddToCart }: any) {
  return (
    <View style={styles.card}>
      {/* Product Image Layer Container */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color="#ffb03a" />
          <Text style={styles.ratingText}>{product.rating}</Text>
        </View>
      </View>

      {/* Info Metas Metadata Structure Block */}
      <View style={styles.infoBlock}>
        <Text numberOfLines={1} style={styles.title}>
          {product.title}
        </Text>
        
        <Text style={styles.price}>₹{product.price}</Text>

        <View style={styles.actionButtonWrapper}>
          <CustomButton
            label="Add to Bag"
            onPress={onAddToCart}
            variant="primary"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    width: CARD_WIDTH,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#f0edf5",
    overflow: "hidden",
    shadowColor: "#2c1e47",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  imageContainer: {
    width: "100%",
    height: 140,
    backgroundColor: "#fcfbfe",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  ratingBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 3,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2c1e47",
  },
  infoBlock: {
    padding: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c1e47",
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#5c3b94",
    marginBottom: 8,
  },
  actionButtonWrapper: {
    marginTop: 2,
  },
});