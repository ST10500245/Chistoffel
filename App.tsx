import { useState } from "react";
import { Switch } from "./components/ui/switch";
import { Eye, Settings } from "lucide-react";

/**
 * Local MenuItem type and simple placeholder components to avoid missing-module
 * and unused-import compile errors; replace these with your real components as
 * you add them to ./components/.
 */
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
  dietary?: string[];
  image?: string;
}

export const MenuManagement: React.FC<{
  menuItems: MenuItem[];
  onUpdateItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}> = ({ menuItems, onUpdateItems }) => {
  return (
    <div>
      {/* Placeholder management UI — replace with real component */}
      <h2 className="text-lg font-semibold mb-4">Menu Management (placeholder)</h2>
      <div>{menuItems.length} items</div>
    </div>
  );
};

export const MenuDisplay: React.FC<{ menuItems: MenuItem[] }> = ({ menuItems }) => {
  return (
    <div>
      {/* Placeholder display UI — replace with real component */}
      <h2 className="text-lg font-semibold mb-4">Menu</h2>
      <ul>
        {menuItems.map((item) => (
          <li key={item.id}>
            {item.name} — ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

// Sample menu data
const initialMenuItems: MenuItem[] = [
  // Appetizers
  {
    id: "1",
    name: "Burrata Caprese",
    description: "Fresh burrata cheese with heirloom tomatoes, basil oil, and aged balsamic",
    price: 18,
    category: "Appetizers",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1744835896651-93493e7d2ffc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJyYXRhJTIwY2FwcmVzZSUyMHRvbWF0b2VzfGVufDF8fHx8MTc1NzI3OTQ0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "2",
    name: "Oysters Rockefeller",
    description: "Fresh Blue Point oysters with creamed spinach, pernod, and herb breadcrumbs",
    price: 24,
    category: "Appetizers",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1541282704585-448bb156dbfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxveXN0ZXJzJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTcyNzk2NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "3",
    name: "Lobster Bisque",
    description: "Rich, velvety soup with Maine lobster, cognac, and fresh chives",
    price: 22,
    category: "Appetizers",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1586735464727-c2d3e4e9a63b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2JzdGVyJTIwYmlzcXVlJTIwc291cHxlbnwxfHx8fDE3NTcyNzk2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "4",
    name: "Foie Gras Torchon",
    description: "Seared foie gras with caramelized pear, brioche toast, and port wine reduction",
    price: 32,
    category: "Appetizers",
    dietary: [],
    image: "https://images.unsplash.com/photo-1726947226182-3d12f314d2cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb2llJTIwZ3JhcyUyMGFwcGV0aXplcnxlbnwxfHx8fDE3NTcyNzk2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "5",
    name: "Artisanal Charcuterie Board",
    description: "Curated selection of house-cured meats, artisan cheeses, and seasonal accompaniments",
    price: 28,
    category: "Appetizers",
    dietary: [],
    image: "https://images.unsplash.com/photo-1630803090532-aca227a57141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFyY3V0ZXJpZSUyMGJvYXJkJTIwYXBwZXRpemVyfGVufDF8fHx8MTc1NzI3OTY4OHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "19",
    name: "Pan-Seared Scallops",
    description: "Diver scallops with cauliflower purée, pancetta crisps, and micro herbs",
    price: 26,
    category: "Appetizers",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1660305070565-32850117ff50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwdGFydGFyZSUyMGFwcGV0aXplcnxlbnwxfHx8fDE3NTcyNzk4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "20",
    name: "Tuna Tartare",
    description: "Yellowfin tuna with avocado mousse, sesame seeds, and citrus ponzu",
    price: 25,
    category: "Appetizers",
    dietary: ["Gluten-Free", "Dairy-Free"],
    image: "https://images.unsplash.com/photo-1659549307726-799b5dc4e7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dW5hJTIwdGFydGFyZSUyMGFwcGV0aXplcnxlbnwxfHx8fDE3NTcyNzk4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "21",
    name: "Osetra Caviar Service",
    description: "Premium caviar with traditional accompaniments, blinis, and crème fraîche",
    price: 85,
    category: "Appetizers",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1753078947472-c1b4c782f861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXZpYXIlMjBhcHBldGl6ZXIlMjBlbGVnYW50fGVufDF8fHx8MTc1NzI3OTkxMXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "22",
    name: "Wild Mushroom Soup",
    description: "Creamy forest mushroom soup with truffle oil and chestnut foam",
    price: 19,
    category: "Appetizers",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1642517788054-57d0bc2d2e26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3VwJTIwY291cnNlJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTcyNzk5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },

  // Main Courses
  {
    id: "6",
    name: "Pan-Seared Salmon",
    description: "Atlantic salmon with lemon herb butter, roasted asparagus, and quinoa pilaf",
    price: 42,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1645120091968-5f24af8eaff5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW4lMjBzZWFyZWQlMjBzYWxtb24lMjBwbGF0ZWR8ZW58MXx8fHwxNzU3Mjc5NDQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "7",
    name: "Beef Wellington",
    description: "Prime beef tenderloin wrapped in puff pastry with mushroom duxelles and prosciutto",
    price: 65,
    category: "Main Courses",
    dietary: [],
    image: "https://images.unsplash.com/photo-1733700469173-15d46efc2c09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWVmJTIwd2VsbGluZ3RvbiUyMHBsYXRlZHxlbnwxfHx8fDE3NTcyNzk2NTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "8",
    name: "Rack of Lamb",
    description: "Herb-crusted New Zealand lamb with rosemary jus, ratatouille, and garlic confit",
    price: 48,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1699957458876-52f78789d571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW1iJTIwcmFjayUyMHBsYXRlZHxlbnwxfHx8fDE3NTcyNzk2Njd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "9",
    name: "Duck Confit",
    description: "Slow-cooked duck leg with cherry gastrique, roasted root vegetables, and thyme jus",
    price: 45,
    category: "Main Courses",
    dietary: ["Gluten-Free", "Dairy-Free"],
    image: "https://images.unsplash.com/photo-1745240598974-4ac3129b920b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkdWNrJTIwY29uZml0JTIwcGxhdGVkfGVufDF8fHx8MTc1NzI3OTQ2MXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "10",
    name: "Sea Bass en Papillote",
    description: "Mediterranean sea bass with fennel, olives, cherry tomatoes, and white wine",
    price: 44,
    category: "Main Courses",
    dietary: ["Gluten-Free", "Dairy-Free"],
    image: "https://images.unsplash.com/photo-1722798485956-1950607bc177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWElMjBiYXNzJTIwcGxhdGVkfGVufDF8fHx8MTc1NzI3OTY3MHww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "11", 
    name: "Truffle Risotto",
    description: "Creamy arborio rice with black truffle shavings, parmesan, and fresh herbs",
    price: 38,
    category: "Main Courses",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVmZmxlJTIwcmlzb3R0byUyMGRpc2h8ZW58MXx8fHwxNzU3Mjc5NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "12",
    name: "Wild Mushroom Pasta",
    description: "House-made pappardelle with wild mushrooms, truffle oil, and aged pecorino",
    price: 34,
    category: "Main Courses",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1723588636244-e82f63cb01e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFyaWFuJTIwcGFzdGElMjBkaXNofGVufDF8fHx8MTc1NzI3OTY5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "23",
    name: "Butter-Poached Maine Lobster",
    description: "Whole lobster tail with saffron risotto, asparagus, and vanilla bean butter",
    price: 72,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1711989874707-6a5ffe1798c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2JzdGVyJTIwcGxhdGVkJTIwZmluZSUyMGRpbmluZ3xlbnwxfHx8fDE3NTcyNzk4ODF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "24",
    name: "Wagyu Beef Tenderloin",
    description: "A5 Japanese wagyu with bone marrow, roasted vegetables, and red wine reduction",
    price: 95,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1666014314497-c98c063d0f5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWd5dSUyMGJlZWYlMjBzdGVha3xlbnwxfHx8fDE3NTcyNzk4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "25",
    name: "Alaskan Halibut",
    description: "Pan-seared halibut with lemon beurre blanc, fingerling potatoes, and seasonal vegetables",
    price: 46,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1520583134056-cba33fd93308?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWxpYnV0JTIwZmlzaCUyMHBsYXRlZHxlbnwxfHx8fDE3NTcyNzk4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "26",
    name: "Heritage Pork Tenderloin",
    description: "Sous-vide pork tenderloin with apple gastrique, sweet potato purée, and sage jus",
    price: 39,
    category: "Main Courses",
    dietary: ["Gluten-Free"],
    image: "https://images.unsplash.com/photo-1746718547546-7111b8cc3f7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3JrJTIwdGVuZGVybG9pbiUyMHBsYXRlZHxlbnwxfHx8fDE3NTcyNzk4OTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "27",
    name: "Plant-Based Power Bowl",
    description: "Rainbow quinoa with roasted vegetables, tahini dressing, and hemp hearts",
    price: 29,
    category: "Main Courses",
    dietary: ["Vegan", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1662743086910-38419bbf7f34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdhbiUyMHF1aW5vYSUyMGJvd2x8ZW58MXx8fHwxNzU3Mjc5OTI0fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },

  // Desserts
  {
    id: "13",
    name: "Chocolate Soufflé",
    description: "Warm dark chocolate soufflé with vanilla bean ice cream and raspberry coulis",
    price: 16,
    category: "Desserts",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1511938842055-c59f750525b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBzb3VmZmxlJTIwZGVzc2VydHxlbnwxfHx8fDE3NTcyNzk0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "14",
    name: "Crème Brûlée",
    description: "Classic vanilla custard with caramelized sugar crust and fresh berries",
    price: 14,
    category: "Desserts",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1593469348361-5ca3b78288f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVtZSUyMGJydWxlZSUyMGRlc3NlcnR8ZW58MXx8fHwxNzU3Mjc5NjczfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "15",
    name: "Tiramisu",
    description: "Traditional Italian dessert with espresso-soaked ladyfingers and mascarpone",
    price: 15,
    category: "Desserts",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1743297907361-d64dca3f657d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBwbGF0ZWR8ZW58MXx8fHwxNzU3Mjc5Njc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "28",
    name: "Meyer Lemon Tart",
    description: "Buttery pastry filled with Meyer lemon curd and Italian meringue",
    price: 13,
    category: "Desserts",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1630151318455-b041dcd48d6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW1vbiUyMHRhcnQlMjBkZXNzZXJ0fGVufDF8fHx8MTc1NzI3OTg5Nnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "29",
    name: "Vanilla Bean Panna Cotta",
    description: "Silky vanilla custard with seasonal berry compote and almond tuile",
    price: 12,
    category: "Desserts",
    dietary: ["Vegetarian", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1603236268617-d023914d9416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5uYSUyMGNvdHRhJTIwZGVzc2VydHxlbnwxfHx8fDE3NTcyNzk5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "30",
    name: "Seasonal Fruit Tarte",
    description: "Buttery tart shell with pastry cream and fresh seasonal fruits",
    price: 14,
    category: "Desserts",
    dietary: ["Vegetarian"],
    image: "https://images.unsplash.com/photo-1672276071323-e9b50085b6bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdCUyMHRhcnRlJTIwZGVzc2VydHxlbnwxfHx8fDE3NTcyNzk5MDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },

  // Beverages
  {
    id: "16",
    name: "Craft Cocktails",
    description: "Signature cocktails crafted with premium spirits and fresh ingredients",
    price: 15,
    category: "Beverages",
    dietary: [],
    image: "https://images.unsplash.com/photo-1652677050854-cf617a24b0d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMGNvY2t0YWlsJTIwZHJpbmtzfGVufDF8fHx8MTc1NzI3OTQ1NXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "17",
    name: "Curated Wine Selection",
    description: "Hand-selected wines from renowned vineyards, perfectly paired with your meal",
    price: 18,
    category: "Beverages",
    dietary: ["Vegan"],
    image: "https://images.unsplash.com/photo-1713100585019-16f2132c7828?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5lJTIwc2VsZWN0aW9uJTIwYm90dGxlc3xlbnwxfHx8fDE3NTcyNzk2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "18",
    name: "Artisan Coffee Service",
    description: "Expertly crafted espresso-based drinks with single-origin beans",
    price: 8,
    category: "Beverages",
    dietary: ["Vegan"],
    image: "https://images.unsplash.com/photo-1552017195-09289fb3f1a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZSUyMHNlcnZpY2V8ZW58MXx8fHwxNzU3Mjc5Njg1fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "31",
    name: "Vintage Champagne",
    description: "Premium champagne selection from celebrated French houses",
    price: 35,
    category: "Beverages",
    dietary: ["Vegan"],
    image: "https://images.unsplash.com/photo-1587302648671-bc5f13fab3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFtcGFnbmUlMjBnbGFzc2VzJTIwdG9hc3R8ZW58MXx8fHwxNzU3Mjc5OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: "32",
    name: "Fresh Pressed Juices",
    description: "Cold-pressed seasonal juices and wellness elixirs",
    price: 12,
    category: "Beverages",
    dietary: ["Vegan", "Gluten-Free"],
    image: "https://images.unsplash.com/photo-1658719327859-a45239d1ebd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGp1aWNlJTIwY29ja3RhaWxzfGVufDF8fHx8MTc1NzI3OTkxOHww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [isManagementMode, setIsManagementMode] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Mode Toggle - Fixed position for easy access */}
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-card/95 backdrop-blur-sm border rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Client View</span>
            </div>
            
            <Switch
              checked={isManagementMode}
              onCheckedChange={setIsManagementMode}
            />
            
            <div className="flex items-center gap-2">
              <span className="text-sm">Chef Mode</span>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={isManagementMode ? "p-4 pt-20" : ""}>
        {isManagementMode ? (
          <div className="max-w-7xl mx-auto">
            <MenuManagement 
              menuItems={menuItems}
              onUpdateItems={setMenuItems}
            />
          </div>
        ) : (
          <MenuDisplay menuItems={menuItems} />
        )}
      </div>
    </div>
  );
}