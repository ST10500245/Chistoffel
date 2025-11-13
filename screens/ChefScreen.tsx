import React from "react";
import { MenuManagement } from "../MenuManagement";
import { MenuItem } from "../MenuItemCard";

interface ChefScreenProps {
  menuItems: MenuItem[];
  onUpdateItems: (items: MenuItem[]) => void;
}

// Chef management screen for adding/removing/updating dishes
export function ChefScreen({ menuItems, onUpdateItems }: ChefScreenProps) {
  return (
    <div className="max-w-7xl mx-auto p-4">
      <MenuManagement menuItems={menuItems} onUpdateItems={onUpdateItems} />
    </div>
  );
}
