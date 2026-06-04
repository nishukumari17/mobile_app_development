import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Avatar, List, Divider, Button } from 'react-native-paper';
import { StoreContext } from '../store';
import { Ionicons } from '@expo/vector-icons'; // FIX: Imported Ionicons to squash the ? bug

export default function ProfilePage({ navigation }: any) {
  const { profile } = useContext(StoreContext);

  const handleLogout = () => {
    navigation.reset({ index: 0, routes: [{ name: 'Landing' }] });
  };

  const firstName = profile?.firstName || "Mystery Bestie";
  const initials = firstName.charAt(0).toUpperCase();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>PROFILE.</Text>
      </View>

      <View style={styles.idCard}>
        <Avatar.Text 
          size={85} 
          label={initials} 
          style={styles.avatar} 
          labelStyle={styles.avatarText} 
        />
        <Text style={styles.userName}>{firstName}</Text>
        <Text style={styles.userBio}>Certified Cheesy Joke Connoisseur.</Text>
      </View>

      <Divider style={styles.divider} />

      <View style={styles.menu}>
        <List.Item
          title="ACCOUNT DETAILS"
          titleStyle={styles.menuItemText}
          right={() => <Ionicons name="arrow-forward" size={20} color="#2D3436" style={styles.iconStyle} />}
          style={styles.listItem}
        />
        <Divider />
        <List.Item
          title="ORDER HISTORY"
          titleStyle={styles.menuItemText}
          right={() => <Ionicons name="arrow-forward" size={20} color="#2D3436" style={styles.iconStyle} />}
          style={styles.listItem}
        />
        <Divider />
      </View>

      <Button 
        mode="outlined" 
        onPress={handleLogout} 
        style={styles.logoutButton}
        textColor="#2D3436"
        labelStyle={styles.logoutText}
        contentStyle={{ paddingVertical: 6 }}
        theme={{ roundness: 0 }} // Forces sharp corners
      >
        SIGN OUT
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: '900', color: '#2D3436', letterSpacing: 2 },
  idCard: { alignItems: 'center', paddingVertical: 30, marginHorizontal: 20 },
  avatar: { backgroundColor: '#FF7F50', borderRadius: 0, marginBottom: 20 }, 
  avatarText: { color: 'white', fontWeight: '900', fontSize: 32 },
  userName: { fontSize: 22, fontWeight: '900', color: '#2D3436', letterSpacing: 1, marginBottom: 5 },
  userBio: { fontSize: 11, color: '#B2BEC3', letterSpacing: 1, textTransform: 'uppercase' },
  divider: { backgroundColor: '#DFE6E9', marginHorizontal: 20, height: 1 },
  menu: { marginTop: 10, paddingHorizontal: 5 },
  listItem: { paddingVertical: 15 },
  menuItemText: { fontSize: 12, color: '#2D3436', fontWeight: '800', letterSpacing: 1.5 },
  iconStyle: { alignSelf: 'center', marginRight: 10 },
  logoutButton: { marginHorizontal: 20, marginTop: 40, borderColor: '#2D3436', borderWidth: 1.5, borderRadius: 0 },
  logoutText: { fontSize: 13, fontWeight: '900', letterSpacing: 2 },
});