import React from "react";
import { MenuDisplay } from "../MenuDisplay";
import { MenuItem } from "../MenuItemCard";

interface FilterScreenProps {
  menuItems: MenuItem[];
}

// Guest filter screen reuses MenuDisplay's search and category tabs
export function FilterScreen({ menuItems }: FilterScreenProps) {
  return <MenuDisplay menuItems={menuItems} />;
}
