import React, { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { MenuItem } from "./MenuItemCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { categories as CATEGORY_LIST } from "./data/categories";

interface AddItemDialogProps {
  onAddItem: (item: Omit<MenuItem, 'id'>) => void;
  editItem?: MenuItem;
  onEditComplete?: () => void;
  trigger?: React.ReactNode;
}

const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"];

export function AddItemDialog({ onAddItem, editItem, onEditComplete, trigger }: AddItemDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(editItem?.name || "");
  const [description, setDescription] = useState(editItem?.description || "");
  const [price, setPrice] = useState(editItem?.price?.toString() || "");
  const [category, setCategory] = useState(editItem?.category || "");
  const [dietary, setDietary] = useState<string[]>(editItem?.dietary || []);
  const [image, setImage] = useState(editItem?.image || "");

  // Auto-open and prefill when an edit item is supplied
  useEffect(() => {
    if (editItem) {
      setName(editItem.name || "");
      setDescription(editItem.description || "");
      setPrice(editItem.price?.toString() || "");
      setCategory(editItem.category || "");
      setDietary(editItem.dietary || []);
      setImage(editItem.image || "");
      setOpen(true);
    }
  }, [editItem]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !category) return;

    const itemData = {
      name,
      description,
      price: parseFloat(price),
      category,
      dietary,
      image: image || undefined,
    };

    onAddItem(itemData);
    
    if (editItem) {
      onEditComplete?.();
    }
    
    // Reset form
    setName("");
    setDescription("");
    setPrice("");
    setCategory("");
    setDietary([]);
    setImage("");
    setOpen(false);
  };

  const toggleDietary = (option: string) => {
    setDietary(prev => 
      prev.includes(option) 
        ? prev.filter(d => d !== option)
        : [...prev, option]
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add a new dish
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editItem ? "Update this dish" : "Add a new dish"}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2">Dish name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Pan-Seared Salmon"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell guests what makes it special — ingredients, technique, flavors…"
              required
              rows={3}
            />
          </div>

          <div>
            <label className="block mb-2">Price (USD)</label>
            <Input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g., 18.00"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Course</label>
            <Select value={category} onValueChange={(v) => setCategory(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORY_LIST.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block mb-2">Image URL (optional)</label>
            <Input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste a delicious image link — optional"
            />
          </div>

          <div>
            <label className="block mb-2">Dietary info</label>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map((option) => (
                <Badge
                  key={option}
                  variant={dietary.includes(option) ? "default" : "outline"}
                  className="cursor-pointer select-none"
                  onClick={() => toggleDietary(option)}
                >
                  {option}
                  {dietary.includes(option) && (
                    <X className="h-3 w-3 ml-1" />
                  )}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => { setOpen(false); onEditComplete?.(); }} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editItem ? "Save changes" : "Add to menu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}