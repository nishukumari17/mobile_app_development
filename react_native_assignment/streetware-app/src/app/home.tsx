import React, { useState, useEffect, useContext } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ProductCard from "../components/ProductCard";
import { StoreContext } from "../store";

export default function HomePage() {
  const { profile } = useContext(StoreContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Beauty", "Fragrances", "Groceries"];
  const firstName = profile?.firstName || "Guest";

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => { setProducts(data.products); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter((item: any) => {
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === "All" ? true : item.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#FF7F50" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dateText}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}</Text>
        <Text style={styles.heading}>EDITION: {firstName.toUpperCase()}</Text>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color="#2D3436" />
        <TextInput
          placeholder="SEARCH COLLECTION"
          value={searchText}
          onChangeText={setSearchText}
          style={styles.searchInput}
          placeholderTextColor="#B2BEC3"
        />
      </View>

      <View style={styles.filterWrapper}>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          style={styles.categoryList}
          contentContainerStyle={styles.categoryListContent}
          renderItem={({ item }) => (
            <Text 
              style={[styles.categoryChip, selectedCategory === item && styles.activeCategory]}
              onPress={() => setSelectedCategory(item)}
            >
              {item.toUpperCase()}
            </Text>
          )}
        />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item: any) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF", paddingHorizontal: 16, paddingTop: 60 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFFFFF" },
  header: { marginBottom: 25, borderBottomWidth: 2, borderBottomColor: '#2D3436', paddingBottom: 10 },
  dateText: { color: "#B2BEC3", fontSize: 10, letterSpacing: 2, marginBottom: 4, fontWeight: '700' },
  heading: { fontSize: 24, fontWeight: "900", color: "#2D3436", letterSpacing: 1 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "#F9F9F9", borderWidth: 1, borderColor: "#DFE6E9", paddingHorizontal: 15, marginBottom: 20 },
  searchInput: { flex: 1, height: 50, marginLeft: 10, color: "#2D3436", fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  filterWrapper: { borderBottomWidth: 1, borderBottomColor: '#DFE6E9', marginBottom: 15 },
  categoryList: { flexGrow: 0, height: 40 },
  categoryListContent: { paddingRight: 20, alignItems: 'center' },
  categoryChip: { fontSize: 12, fontWeight: '700', color: '#B2BEC3', letterSpacing: 1.5, marginRight: 25 },
  activeCategory: { color: '#FF7F50', borderBottomWidth: 2, borderBottomColor: '#FF7F50', paddingBottom: 4 },
});