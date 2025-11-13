import { useState } from "react";
import { Search, ChefHat } from "lucide-react";
import { MenuItemCard, MenuItem } from "./MenuItemCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Input } from "./components/ui/input";
import { ImageWithFallback } from "./components/img/ImageWithFallback";
import { categories as CATEGORY_LIST } from "./data/categories";

interface MenuDisplayProps {
  menuItems: MenuItem[];
}

const categories = ["All", ...CATEGORY_LIST];

export function MenuDisplay({ menuItems }: MenuDisplayProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getItemsByCategory = (category: string) => {
    return menuItems.filter(item => category === "All" || item.category === category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651607826886-efd567ad54f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmluZSUyMGRpbmluZyUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTcyNzkyMzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Fine dining restaurant interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center py-16 px-4">
          <div className="flex items-center justify-center mb-4">
            <ChefHat className="h-12 w-12 text-white mr-3" />
            <h1 className="text-white text-4xl sm:text-5xl">Christoffel</h1>
          </div>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Exquisite culinary experiences crafted with passion and precision
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Search */}
        <div className="relative max-w-md mx-auto">
          {/* Decorative background hint behind the search input */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center text-muted-foreground/25 text-sm sm:text-base z-0"
          >
            Search Menu
          </div>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
          <Input
            placeholder="Search Menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="relative z-10 pl-10 bg-white/80 backdrop-blur-sm"
          />
        </div>

        {/* Menu Content */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="grid grid-cols-3 sm:grid-cols-5 w-full max-w-2xl mx-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs sm:text-sm">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-8">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12">
                  <ChefHat className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground text-lg">
                    {searchTerm ? "No dishes match your search." : "No dishes in this category yet."}
                  </p>
                </div>
              ) : (
                <div className="space-y-12">
                  {/* Display items by category if "All" is selected */}
                  {activeCategory === "All" ? (
                    categories.slice(1).map((cat) => {
                      const categoryItems = getItemsByCategory(cat).filter(item =>
                        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        item.description.toLowerCase().includes(searchTerm.toLowerCase())
                      );
                      
                      if (categoryItems.length === 0) return null;
                      
                      return (
                        <div key={cat}>
                          <h2 className="text-center mb-6 text-muted-foreground">{cat}</h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {categoryItems.map((item) => (
                              <MenuItemCard key={item.id} item={item} />
                            ))}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredItems.map((item) => (
                        <MenuItemCard key={item.id} item={item} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Footer */}
        <div className="text-center pt-12 pb-8 border-t border-border/50">
          <p className="text-muted-foreground">
            Menus are crafted fresh daily • Dietary modifications available upon request
          </p>
          <p className="text-muted-foreground text-sm mt-2">
            Chef Christoffel • Private Culinary Experiences
          </p>
        </div>
      </div>
    </div>
  );
}