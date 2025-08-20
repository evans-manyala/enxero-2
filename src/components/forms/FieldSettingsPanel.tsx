import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Switch } from '@/components/ui/switch';
import { X, Save } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { FieldSettingsPanelProps } from '@/types/ui/forms';

export function FieldSettingsPanel({
  field,
  onUpdate,
  onClose,
  open,
}: FieldSettingsPanelProps) {
  if (!field) return null;

  const handleRequiredChange = (checked: boolean) => {
    onUpdate(field.id, { required: checked });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Field Settings</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Basic Settings */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="label">Label</Label>
              <Input
                id="label"
                value={field.label}
                onChange={(e) => onUpdate(field.id, { label: e.target.value })}
              />
            </div>

            {field.type === 'submit' && (
              <div>
                <Label htmlFor="buttonType">Button Type</Label>
                <Select
                  value={field.buttonType || 'submit'}
                  onValueChange={(value: 'submit' | 'reset' | 'button') =>
                    onUpdate(field.id, { buttonType: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select button type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="submit">Submit</SelectItem>
                    <SelectItem value="reset">Reset</SelectItem>
                    <SelectItem value="button">Button</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div>
              <Label htmlFor="placeholder">Placeholder</Label>
              <Input
                id="placeholder"
                value={field.placeholder || ''}
                onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="required"
                checked={field.required}
                onCheckedChange={handleRequiredChange}
              />
              <Label htmlFor="required">Required Field</Label>
            </div>
          </div>

          {/* Options for Select/Radio/Checkbox Fields */}
          {(field.type === 'dropdown' ||
            field.type === 'radio' ||
            field.type === 'checkbox') && (
            <div className="space-y-4">
              <h4 className="font-medium">Options</h4>
              <div className="space-y-2">
                {field.options?.map((option, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...(field.options || [])];
                        newOptions[index] = e.target.value;
                        onUpdate(field.id, { options: newOptions });
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        const newOptions = field.options?.filter((_, i) => i !== index);
                        onUpdate(field.id, { options: newOptions });
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    const newOptions = [...(field.options || []), 'New Option'];
                    onUpdate(field.id, { options: newOptions });
                  }}
                >
                  Add Option
                </Button>
              </div>
            </div>
          )}

          {/* Advanced Settings */}
          <div className="space-y-4">
            <h4 className="font-medium">Advanced</h4>
            <div>
              <Label htmlFor="tooltip">Tooltip</Label>
              <Input
                id="tooltip"
                value={field.tooltip || ''}
                onChange={(e) => onUpdate(field.id, { tooltip: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="defaultValue">Default Value</Label>
              <Input
                id="defaultValue"
                value={field.defaultValue || ''}
                onChange={(e) => onUpdate(field.id, { defaultValue: e.target.value })}
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={onClose}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 