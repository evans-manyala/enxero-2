'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { ArrowLeft, Save, GripVertical, Settings, Trash, Pen } from 'lucide-react';
import Link from 'next/link';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { FieldSettingsPanel } from '@/components/forms/FieldSettingsPanel';
import { Label } from '@/components/ui/unified';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
  tooltip?: string;
  defaultValue?: string;
  buttonType?: 'submit' | 'reset' | 'button';
}

const fieldTypes = [
  { id: 'text', label: 'Text Input', icon: '📝' },
  { id: 'number', label: 'Number', icon: '🔢' },
  { id: 'email', label: 'Email', icon: '📧' },
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'date', label: 'Date Picker', icon: '📅' },
  { id: 'textarea', label: 'Text Area', icon: '📄' },
  { id: 'dropdown', label: 'Dropdown', icon: '⬇️' },
  { id: 'radio', label: 'Radio Buttons', icon: '⭕' },
  { id: 'checkbox', label: 'Checkboxes', icon: '☑️' },
  { id: 'file', label: 'File Upload', icon: '📎' },
  { id: 'signature', label: 'Signature', icon: '✍️' },
  { id: 'submit', label: 'Button', icon: '▶️' },
];

// Mock data for the form being edited
const mockFormData = {
  id: '1',
  title: 'Employee Onboarding Form',
  description: 'Please fill out this form to complete your onboarding process.',
  fields: [
    {
      id: '1',
      type: 'text',
      label: 'Full Name',
      required: true,
      placeholder: 'Enter your full name',
    },
    {
      id: '2',
      type: 'email',
      label: 'Email Address',
      required: true,
      placeholder: 'Enter your email address',
    },
    {
      id: '3',
      type: 'phone',
      label: 'Phone Number',
      required: true,
      placeholder: 'Enter your phone number',
    },
    {
      id: '4',
      type: 'dropdown',
      label: 'Department',
      required: true,
      options: ['Engineering', 'Marketing', 'Sales', 'HR'],
    },
    {
      id: '5',
      type: 'date',
      label: 'Start Date',
      required: true,
    },
    {
      id: '6',
      type: 'textarea',
      label: 'Additional Information',
      required: false,
      placeholder: 'Any additional information you would like to share',
    },
  ],
};

export default function FormEditorPage({ params }: { params: { id: string } }) {
  const [formTitle, setFormTitle] = useState('Untitled Form');
  const [fields, setFields] = useState<FormField[]>([]);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const { toast } = useToast();

  // Load form data when the component mounts
  useEffect(() => {
    // In a real application, you would fetch the form data from an API
    // For now, we'll use the mock data
    setFormTitle(mockFormData.title);
    setFields(mockFormData.fields);
  }, [params.id]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(fields);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setFields(items);
  };

  const addField = (type: string) => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type,
      label: type === 'submit' ? 'Button' : `New ${type} Field`,
      required: false,
      options: type === 'dropdown' || type === 'radio' || type === 'checkbox' ? ['Option 1', 'Option 2'] : undefined,
      buttonType: type === 'submit' ? 'submit' : undefined,
    };
    setFields([...fields, newField]);
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setFields(prevFields => 
      prevFields.map(field => 
        field.id === fieldId ? { ...field, ...updates } : field
      )
    );
    
    // If we're updating the selected field, update its state as well
    if (selectedField?.id === fieldId) {
      setSelectedField(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteField = (fieldId: string) => {
    setFields(fields.filter(field => field.id !== fieldId));
    setSelectedField(null);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);

    try {
      // In a real application, you would save the form data to an API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Success",
        description: "Your changes have been saved.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to save form. Please try again.';
      setError(errorMessage);
      toast({
        title: "Error saving form",
        description: errorMessage,
        variant: "destructive",
      });
      console.error('Error saving form:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const renderFieldPreview = (field: FormField) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'number':
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder}
            disabled
          />
        );
      case 'textarea':
        return (
          <Textarea
            placeholder={field.placeholder}
            disabled
          />
        );
      case 'dropdown':
        return (
          <Select disabled>
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || `Select ${field.label.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option, index) => (
                <SelectItem key={index} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="radio" disabled />
                <Label>{option}</Label>
              </div>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div className="space-y-2">
            {field.options?.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input type="checkbox" disabled />
                <Label>{option}</Label>
              </div>
            ))}
          </div>
        );
      case 'file':
        return (
          <div className="border-2 border-dashed rounded-lg p-4 text-center text-gray-500">
            <p>Drag and drop files here or click to upload</p>
          </div>
        );
      case 'signature':
        return (
          <div className="border rounded-lg p-4 h-32 flex items-center justify-center text-gray-500">
            <p>Signature pad will appear here</p>
          </div>
        );
      case 'submit':
        return (
          <Button 
            className="w-full h-9" 
            disabled
            variant={field.buttonType === 'reset' ? 'outline' : 'default'}
          >
            {field.label || (field.buttonType === 'submit' ? 'Submit' : field.buttonType === 'reset' ? 'Reset' : 'Button')}
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link href="/workspace/studio/create-form/forms">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="relative flex-1">
              {isEditingTitle ? (
                <div className="flex items-center space-x-2">
                  <Input
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="text-lg font-medium"
                    autoFocus
                  />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setIsEditingTitle(false)}
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <h2 className="text-lg font-medium">{formTitle}</h2>
                  <Button variant="ghost" size="icon" onClick={() => setIsEditingTitle(true)}>
                    <Pen className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Field Toolbox */}
          <div className="col-span-3">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Field Toolbox</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {fieldTypes.map((type) => (
                    <Button
                      key={type.id}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => addField(type.id)}
                    >
                      <span className="mr-2">{type.icon}</span>
                      {type.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form Preview Canvas */}
          <div className="col-span-9">
            <Card>
              <CardHeader>
                <CardTitle>Form Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <DragDropContext onDragEnd={handleDragEnd}>
                  <Droppable droppableId="form-fields">
                    {(provided) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className="space-y-4 min-h-[200px]"
                      >
                        {fields.length === 0 ? (
                          <div className="flex flex-col items-center justify-center py-12 text-center">
                            <p className="text-muted-foreground mb-4">No fields added yet</p>
                            <p className="text-sm text-muted-foreground">Drag and drop fields from the toolbox or click on them to add</p>
                          </div>
                        ) : (
                          fields.map((field, index) => (
                            <Draggable
                              key={field.id}
                              draggableId={field.id}
                              index={index}
                            >
                              {(provided) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  className={`p-4 border rounded-lg ${
                                    selectedField?.id === field.id
                                      ? 'border-blue-500 bg-blue-50'
                                      : 'border-gray-200'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <div {...provided.dragHandleProps}>
                                      <GripVertical className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <div className="flex-1">
                                      <Input
                                        value={field.label}
                                        onChange={(e) =>
                                          updateField(field.id, { label: e.target.value })
                                        }
                                        className="font-medium"
                                      />
                                    </div>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => setSelectedField(field)}
                                    >
                                      <Settings className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      onClick={() => deleteField(field.id)}
                                    >
                                      <Trash className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  <div className="pl-6">
                                    {renderFieldPreview(field)}
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))
                        )}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Field Settings Panel */}
      <FieldSettingsPanel
        field={selectedField}
        onUpdate={updateField}
        onClose={() => setSelectedField(null)}
        open={!!selectedField}
      />

      {/* Save Changes Button */}
      <div className="flex justify-end mt-6">
        <Button variant="outline" onClick={handleSave} disabled={isSaving} size="lg" className="shadow-lg">
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      {/* Display error message if present */}
      {error && (
        <div className="bg-destructive/15 text-destructive px-4 py-3 rounded-md">
          {error}
        </div>
      )}
    </div>
  );
} 