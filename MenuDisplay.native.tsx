import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price?: number;
  category?: string;
  dietary?: string[];
  image?: string;
};

export function MenuDisplay({ menuItems }: { menuItems: MenuItem[] }) {
  return (
    <FlatList
      data={menuItems}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
          ) : null}
          <View style={styles.cardContent}>
            <Text style={styles.title}>{item.name}</Text>
          {item.category ? (
           <Text style={styles.category}>{item.category}</Text>
           ) : null}
         {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
            {typeof item.price === 'number' ? <Text style={styles.price}>${item.price}</Text> : null}
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 12 },
  card: { backgroundColor: '#fff', borderRadius: 8, marginBottom: 12, overflow: 'hidden', elevation: 1 },
  image: { width: '100%', height: 160, backgroundColor: '#eee' },
  cardContent: { padding: 10 },
  title: { fontSize: 16, fontWeight: '700' },
  category: { marginTop: 2, color: '#666', fontSize: 12, textTransform: 'uppercase' },
  desc: { color: '#444', marginTop: 6 },
  price: { marginTop: 8, fontWeight: '700' },
});
