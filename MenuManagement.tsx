import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Search, Plus } from "lucide-react";
import { MenuItemCard, MenuItem } from "./MenuItemCard";
import { AddItemDialog } from "./AddItemDialog";

interface MenuManagementProps {
  menuItems: MenuItem[];
  onUpdateItems: (items: MenuItem[]) => void;
}

const categories = ["All", "Appetizers", "Main Courses", "Desserts", "Beverages"];

export function MenuManagement({ menuItems, onUpdateItems }: MenuManagementProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [editingItem, setEditingItem] = useState<MenuItem | undefined>();

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = (newItem: Omit<MenuItem, 'id'>) => {
    if (editingItem) {
      // Editing existing item
      const updatedItems = menuItems.map(item => 
        item.id === editingItem.id 
          ? { ...newItem, id: editingItem.id }
          : item
      );
      onUpdateItems(updatedItems);
      setEditingItem(undefined);
    } else {
      // Adding new item
      const item: MenuItem = {
        ...newItem,
        id: Date.now().toString(),
      };
      onUpdateItems([...menuItems, item]);
    }
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
  };

  const handleDeleteItem = (id: string) => {
    onUpdateItems(menuItems.filter(item => item.id !== id));
  };

  const getItemCountByCategory = (category: string) => {
    if (category === "All") return menuItems.length;
    return menuItems.filter(item => item.category === category).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1>Menu Management</h1>
          <p className="text-muted-foreground">Manage your culinary offerings</p>
        </div>
        
        <AddItemDialog onAddItem={handleAddItem} />
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search menu items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="grid grid-cols-3 sm:grid-cols-5 w-full">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="text-xs sm:text-sm">
              {category}
              <span className="ml-1 text-xs text-muted-foreground">
                ({getItemCountByCategory(category)})
              </span>
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category) => (
          <TabsContent key={category} value={category} className="mt-6">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  {searchTerm ? "No items match your search." : "No menu items in this category yet."}
                </p>
                <AddItemDialog 
                  onAddItem={handleAddItem}
                  trigger={
                    <Button variant="outline">
                      <Plus className="h-4 w-4 mr-2" />
                      Add First Item
                    </Button>
                  }
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map((item) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    isEditing={true}
                    onEdit={handleEditItem}
                    onDelete={handleDeleteItem}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Edit Dialog */}
      {editingItem && (
        <AddItemDialog
          editItem={editingItem}
          onAddItem={handleAddItem}
          onEditComplete={() => setEditingItem(undefined)}
          trigger={<div style={{ display: 'none' }} />}
        />
      )}
    </div>
  );
}