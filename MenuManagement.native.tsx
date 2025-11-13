import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price?: number;
  category?: string;
  image?: string;
};

export function MenuManagement({ menuItems, onUpdateItems, onAddItem, onEditItem }: {
  menuItems: MenuItem[];
  onUpdateItems: (items: MenuItem[]) => void;
  onAddItem?: () => void;
  onEditItem?: (item: MenuItem) => void;
}) {
  const [search, setSearch] = useState('');
  const deleteItem = (id: string) => {
    onUpdateItems(menuItems.filter((m) => m.id !== id));
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return menuItems;
    return menuItems.filter(i =>
      (i.name + ' ' + (i.description || '') + ' ' + (i.category || '')).toLowerCase().includes(q)
    );
  }, [menuItems, search]);

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
  <Text style={styles.title}>Chef's Menu Management</Text>
  {onAddItem && <Button title="Add a New Dish" onPress={onAddItem} />}
      </View>
      <View style={styles.searchWrap}>
        <Text style={styles.searchWatermark}>Search Menu</Text>
        <TextInput
          placeholder="Search Menu"
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.rowText}>{item.name} — ${item.price ?? ''}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {onEditItem && <Button title="Edit this dish" onPress={() => onEditItem(item)} />}
              <Button title="Remove from menu" onPress={() => deleteItem(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  searchWrap: { position: 'relative', marginBottom: 12 },
  searchWatermark: {
    position: 'absolute',
    left: 12,
    top: 10,
    fontSize: 24,
    fontWeight: '800',
    color: '#000',
    opacity: 0.06,
  },
  search: { backgroundColor: 'rgba(242,242,242,0.92)', padding: 10, borderRadius: 8 },
  formRow: { flexDirection: 'row', gap: 8, alignItems: 'center', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 6, minWidth: 100, flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  rowText: { fontSize: 16 },
});
