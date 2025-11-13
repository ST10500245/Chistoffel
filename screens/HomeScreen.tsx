import React from "react";
import { MenuDisplay } from "../MenuDisplay";
import { MenuItem } from "../MenuItemCard";

interface HomeScreenProps {
  menuItems: MenuItem[];
}

// Home shows the complete menu (MenuDisplay defaults to "All")
export function HomeScreen({ menuItems }: HomeScreenProps) {
  return <MenuDisplay menuItems={menuItems} />;
}
