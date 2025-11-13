// Load minimal native shims for web builds to prevent runtime errors when code expects native modules
import "./native-web-shims";

import { useState } from "react";
import { Button } from "./components/ui/button";
import { ChefHat, Home, Filter } from "lucide-react";
import { MenuItem } from "./MenuItemCard";
import { initialMenuItems } from "./data/initialMenuItems";
import { HomeScreen } from "./screens/HomeScreen";
import { ChefScreen } from "./screens/ChefScreen";
import { FilterScreen } from "./screens/FilterScreen";
import { ImageWithFallback } from "./components/img/ImageWithFallback";
import chefLogo from "./components/img/chef.png";

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [activeScreen, setActiveScreen] = useState<"home" | "chef" | "filter">("home");

  return (
    <div className="min-h-screen bg-background">
      {/* Top navigation for separate screens */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b">
        <div className="max-w-7xl mx-auto flex items-center gap-2 px-4 py-2">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-2">
            <ImageWithFallback
              src={chefLogo as unknown as string}
              alt="Chef logo"
              className="h-8 w-8 rounded-md border object-cover"
            />
            <span className="font-semibold">Christoffel</span>
          </div>
          <Button variant={activeScreen === "home" ? "default" : "ghost"} onClick={() => setActiveScreen("home")}>
            <Home className="h-4 w-4 mr-2" /> Home
          </Button>
          <Button variant={activeScreen === "filter" ? "default" : "ghost"} onClick={() => setActiveScreen("filter")}>
            <Filter className="h-4 w-4 mr-2" /> Filter by Course
          </Button>
          <div className="ml-auto" />
          <Button variant={activeScreen === "chef" ? "default" : "outline"} onClick={() => setActiveScreen("chef")}>
            <ChefHat className="h-4 w-4 mr-2" /> Chef Management
          </Button>
        </div>
      </header>

      <main className="p-4">
        {activeScreen === "home" && <HomeScreen menuItems={menuItems} />}
        {activeScreen === "filter" && <FilterScreen menuItems={menuItems} />}
        {activeScreen === "chef" && (
          <ChefScreen menuItems={menuItems} onUpdateItems={setMenuItems} />
        )}
      </main>
    </div>
  );
}
