import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { MenuItem } from "./MenuItemCard";

// Minimal local stubs for ui components to avoid missing-module/type declaration errors.
// These are lightweight placeholders you can replace with your real ui components later.
export const Dialog = ({ open, onOpenChange, children }: any) => <div>{children}</div>;
export const DialogTrigger = ({ asChild, children }: any) => <>{children}</>;
export const DialogContent = ({ children, className }: any) => <div className={className}>{children}</div>;
export const DialogHeader = ({ children }: any) => <div>{children}</div>;
export const DialogTitle = ({ children }: any) => <h2>{children}</h2>;

export const Button = ({ children, ...props }: any) => <button {...props}>{children}</button>;
export const Input = (props: any) => <input {...props} />;
export const Textarea = (props: any) => <textarea {...props} />;

export const Select = ({ children }: any) => <div>{children}</div>;
export const SelectTrigger = ({ children }: any) => <div>{children}</div>;
export const SelectValue = ({ placeholder }: any) => <span>{placeholder}</span>;
export const SelectContent = ({ children }: any) => <div>{children}</div>;
export const SelectItem = ({ children, ...props }: any) => <div {...props}>{children}</div>;

export const Badge = ({ children, className, onClick }: any) => <span className={className} onClick={onClick}>{children}</span>;

interface AddItemDialogProps {
  onAddItem: (item: Omit<MenuItem, 'id'>) => void;
  editItem?: MenuItem;
  onEditComplete?: () => void;
  trigger?: React.ReactNode;
}

const categories = ["Appetizers", "Main Courses", "Desserts", "Beverages"];
const dietaryOptions = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Keto", "Paleo"];

export function AddItemDialog({ onAddItem, editItem, onEditComplete, trigger }: AddItemDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(editItem?.name || "");
  const [description, setDescription] = useState(editItem?.description || "");
  const [price, setPrice] = useState(editItem?.price?.toString() || "");
  const [category, setCategory] = useState(editItem?.category || "");
  const [dietary, setDietary] = useState<string[]>(editItem?.dietary || []);
  const [image, setImage] = useState(editItem?.image || "");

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
            Add Menu Item
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editItem ? "Edit Menu Item" : "Add New Menu Item"}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2">Dish Name</label>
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
              placeholder="Describe the dish, ingredients, and preparation..."
              required
              rows={3}
            />
          </div>

          <div>
            <label className="block mb-2">Price ($)</label>
            <Input
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Category</label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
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
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="block mb-2">Dietary Information</label>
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
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {editItem ? "Update" : "Add"} Item
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}