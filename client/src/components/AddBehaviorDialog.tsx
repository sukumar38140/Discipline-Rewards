import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";

interface AddBehaviorDialogProps {
  onAdd: (behavior: {
    name: string;
    points: number;
    type: string;
    category: string;
  }) => void;
}

export function AddBehaviorDialog({ onAdd }: AddBehaviorDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [points, setPoints] = useState("");
  const [type, setType] = useState<string>("positive");
  const [category, setCategory] = useState<string>("academic");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !points) return;
    
    onAdd({
      name,
      points: parseInt(points),
      type,
      category,
    });
    
    setName("");
    setPoints("");
    setType("positive");
    setCategory("academic");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" data-testid="button-add-behavior">
          <Plus className="h-5 w-5 mr-2" />
          Add Behavior
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Log a Behavior</DialogTitle>
          <DialogDescription>
            Track a positive or negative behavior and update your points.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Behavior Name</Label>
            <Input
              id="name"
              placeholder="e.g., Completed homework"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-testid="input-behavior-name"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger id="type" data-testid="select-behavior-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="positive">Positive (+)</SelectItem>
                  <SelectItem value="negative">Negative (-)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="points">Points</Label>
              <Input
                id="points"
                type="number"
                placeholder="50"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                data-testid="input-behavior-points"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" data-testid="select-behavior-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="academic">Academic</SelectItem>
                <SelectItem value="chores">Chores</SelectItem>
                <SelectItem value="personal">Personal</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button type="submit" className="w-full" data-testid="button-submit-behavior">
            Log Behavior
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
