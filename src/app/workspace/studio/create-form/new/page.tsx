'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { ArrowLeft, Save, Send, GripVertical, Settings, Trash, Edit2 } from 'lucide-react';
import Link from 'next/link';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { FieldSettingsPanel } from '@/components/forms/FieldSettingsPanel';
import { Label } from '@/components/ui/unified';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/navigation';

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

export default function FormBuilderPage() {
  const [formTitle, setFormTitle] = useState('Untitled Form');
  const [formDescription, _setFormDescription] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [_isPublishing, setIsPublishing] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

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

  const handlePublish = async () => {
    if (fields.length === 0) {
      toast({
        title: "Cannot publish empty form",
        description: "Please add at least one field to your form before publishing.",
        variant: "destructive",
      });
      return;
    }

    setIsPublishing(true);
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formTitle,
          description: formDescription,
          fields,
          status: 'published',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to publish form');
      }

      const _data = await response.json();
      
      toast({
        title: "Form published successfully",
        description: "Your form is now live and can be accessed by users.",
      });

      // Redirect to the forms overview page
      router.push('/workspace/studio/create-form/forms');
    } catch (error) {
      console.error('Error publishing form:', error);
      toast({
        title: "Error publishing form",
        description: error instanceof Error ? error.message : "There was a problem publishing your form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  const renderFieldPreview = (field: FormField) => {
    switch (field.type) {
      case 'text':
      case 'email':
      case 'phone':
      case 'number':
        return (
          <div>
            <Input
              type={field.type}
              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
              disabled
            />
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'textarea':
        return (
          <div>
            <Textarea
              placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
              disabled
            />
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'dropdown':
        return (
          <div>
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
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'radio':
        return (
          <div>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input type="radio" disabled />
                  <Label>{option}</Label>
                </div>
              ))}
            </div>
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'checkbox':
        return (
          <div>
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input type="checkbox" disabled />
                  <Label>{option}</Label>
                </div>
              ))}
            </div>
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'file':
        return (
          <div>
            <div className="border-2 border-dashed rounded-lg p-4 text-center text-gray-500">
              <p>Drag and drop files here or click to upload</p>
            </div>
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
          </div>
        );
      case 'signature':
        return (
          <div>
            <div className="border rounded-lg p-4 h-32 flex items-center justify-center text-gray-500">
              <p>Signature pad will appear here</p>
            </div>
            {field.required && <span className="text-red-500 text-xs mt-1">* Required</span>}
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
        <div className="flex items-center space-x-2">
          <Link href="/workspace/studio/create-form" className="text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Create New Form</h1>
            <p className="text-sm text-muted-foreground mt-1">Design and customize your form with drag-and-drop fields</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isEditingTitle ? (
              <div className="flex items-center space-x-2">
                <Input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="max-w-xs"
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
              <>
                <h2 className="text-lg font-medium">{formTitle}</h2>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6"
                  onClick={() => setIsEditingTitle(true)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={() => {}}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button onClick={handlePublish}>
              <Send className="mr-2 h-4 w-4" />
              Publish Form
            </Button>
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
    </div>
  );
} 