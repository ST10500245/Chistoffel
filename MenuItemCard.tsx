import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  dietary: string[];
  image?: string;
}

interface MenuItemCardProps {
  item: MenuItem;
  isEditing?: boolean;
  onEdit?: (item: MenuItem) => void;
  onDelete?: (id: string) => void;
}

export function MenuItemCard({ item, isEditing = false, onEdit, onDelete }: MenuItemCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      {item.image && (
        <div className="aspect-video overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <h3 className="line-clamp-1">{item.name}</h3>
            {item.category ? (
              <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                {item.category}
              </Badge>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">${item.price}</span>
            {isEditing && (
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEdit?.(item)}
                  className="h-8 w-8 p-0"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                 variant="ghost"
                  onClick={() => onDelete?.(item.id)}
                  className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
              </Button>
              </div>
            )}
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {item.description}
        </p>
        
        {item.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.dietary.map((diet) => (
              <Badge key={diet} variant="secondary" className="text-xs">
                {diet}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}