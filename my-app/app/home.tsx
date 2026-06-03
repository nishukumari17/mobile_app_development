import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import ProductCard from "../components/ProductComponent";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((item: any) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#5c3b94" />
        <Text style={styles.loaderText}>Loading curation collections...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Premium Header Layout Block */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.shopName}>Shoppers</Text>
        </View>

        <TouchableOpacity activeOpacity={0.8} style={styles.cartBadgeWrapper}>
          <Ionicons name="bag-handle-outline" size={26} color="#2c1e47" />
          {cartCount > 0 && (
            <View style={styles.badgeIndicator}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Styled Inline Icon Search Box Component */}
      <View style={styles.searchBarContainer}>
        <Ionicons name="search-outline" size={20} color="#a69cb7" style={styles.searchIcon} />
        <TextInput
          placeholder="Search items, brands, trends..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#a69cb7"
          style={styles.searchBar}
        />
      </View>

      {/* Synchronized Gradient Sales Promo Banner */}
      <LinearGradient
        colors={["#5c3b94", "#b86295", "#e697a4"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.banner}
      >
        <View style={styles.bannerTextSection}>
          <Text style={styles.bannerTag}>SUMMER COLLECTION</Text>
          <Text style={styles.bannerTitle}>Flash Sale</Text>
          <Text style={styles.bannerSubtitle}>Up to 70% OFF luxury trends</Text>
        </View>
        <View style={styles.bannerIconCircle}>
          <Ionicons name="sparkles" size={28} color="#fff" />
        </View>
      </LinearGradient>

      {/* Optimized Products Grid Layout */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item: any) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.gridRowWrapper}
        renderItem={({ item }) => (
          <ProductCard product={item} onAddToCart={addToCart} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listBottomSpacing}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fcfbfe",
    paddingHorizontal: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fcfbfe",
  },
  loaderText: {
    marginTop: 12,
    fontSize: 14,
    color: "#73678a",
    fontWeight: "500",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 60,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: "#73678a",
    fontWeight: "500",
  },
  shopName: {
    fontSize: 30,
    fontWeight: "800",
    color: "#2c1e47",
    letterSpacing: -0.5,
  },
  cartBadgeWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#edeaf4",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  badgeIndicator: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: "#e06579",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "800",
  },
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7f5fa",
    borderWidth: 1.5,
    borderColor: "#e3dfeb",
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 52,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchBar: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    color: "#3a2d50",
  },
  banner: {
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#5c3b94",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  bannerTextSection: {
    flex: 1,
  },
  bannerTag: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  bannerTitle: {
    color: "white",
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  bannerSubtitle: {
    color: "white",
    marginTop: 4,
    fontSize: 14,
    fontWeight: "500",
    opacity: 0.9,
  },
  bannerIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  gridRowWrapper: {
    justifyContent: "space-between",
    gap: 14,
  },
  listBottomSpacing: {
    paddingBottom: 30,
  },
});