"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Building2, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { SearchBar } from '@/components/ui/SearchBar';
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";

// Sample data for blocks
const sampleBlocks = [
  {
    id: "BLK-001",
    name: "Block A",
    type: "Residential",
    accessCode: "1234",
    numberOfFloors: 5,
    completionDate: "2023-01-15",
    notes: "Main residential block"
  },
  {
    id: "BLK-002",
    name: "Block B",
    type: "Commercial",
    accessCode: "5678",
    numberOfFloors: 3,
    completionDate: "2023-03-22",
    notes: "Office spaces and retail"
  },
  {
    id: "BLK-003",
    name: "Block C",
    type: "Mixed Use",
    accessCode: "9012",
    numberOfFloors: 8,
    completionDate: "2023-06-10",
    notes: "Combined residential and commercial"
  },
  {
    id: "BLK-004",
    name: "Block D",
    type: "Industrial",
    accessCode: "3456",
    numberOfFloors: 2,
    completionDate: "2023-09-05",
    notes: "Warehouse and storage facilities"
  }
];

export default function PropertyBlocksPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentBlockId, setCurrentBlockId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(6); // Number of cards per page
  const [blockForm, setBlockForm] = useState({
    name: "",
    type: "",
    accessCode: "",
    numberOfFloors: "",
    completionDate: "",
    notes: ""
  });
  const [blocks, setBlocks] = useState(sampleBlocks);

  // Function to generate the next block ID
  const generateNextBlockId = () => {
    const nextNumber = blocks.length + 1;
    return `BLK-${String(nextNumber).padStart(3, '0')}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBlockForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setBlockForm(prev => ({ ...prev, [name]: value }));
  };

  const openAddDialog = () => {
    setIsEditMode(false);
    setCurrentBlockId(null);
    setBlockForm({
      name: "",
      type: "",
      accessCode: "",
      numberOfFloors: "",
      completionDate: "",
      notes: ""
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (block: typeof blocks[0]) => {
    setIsEditMode(true);
    setCurrentBlockId(block.id);
    setBlockForm({
      name: block.name,
      type: block.type,
      accessCode: block.accessCode || "",
      numberOfFloors: block.numberOfFloors.toString(),
      completionDate: block.completionDate || "",
      notes: block.notes || ""
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!blockForm.name || !blockForm.type || !blockForm.numberOfFloors) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    if (isEditMode && currentBlockId) {
      // Update existing block
      setBlocks(blocks.map(block => 
        block.id === currentBlockId 
          ? {
              ...block,
              name: blockForm.name,
              type: blockForm.type,
              accessCode: blockForm.accessCode,
              numberOfFloors: parseInt(blockForm.numberOfFloors),
              completionDate: blockForm.completionDate,
              notes: blockForm.notes
            }
          : block
      ));
      toast.success("Block updated successfully");
    } else {
      // Generate a new block ID
      const newBlockId = `BLK-${String(blocks.length + 1).padStart(3, '0')}`;
      
      // Create new block
      const newBlock = {
        id: newBlockId,
        name: blockForm.name,
        type: blockForm.type,
        accessCode: blockForm.accessCode,
        numberOfFloors: parseInt(blockForm.numberOfFloors),
        completionDate: blockForm.completionDate,
        notes: blockForm.notes
      };
      
      // Add to blocks list
      setBlocks([...blocks, newBlock]);
      toast.success("Block added successfully");
    }
    
    setIsDialogOpen(false);
    
    // Reset form
    setBlockForm({
      name: "",
      type: "",
      accessCode: "",
      numberOfFloors: "",
      completionDate: "",
      notes: ""
    });
  };

  const handleDeleteBlock = (id: string) => {
    setBlocks(blocks.filter(block => block.id !== id));
    toast.success("Block deleted successfully");
  };

  const getTypeBadge = (type: string) => {
    const variants = {
      "Residential": "bg-blue-500/10 text-blue-500",
      "Commercial": "bg-green-500/10 text-green-500",
      "Industrial": "bg-orange-500/10 text-orange-500",
      "Mixed Use": "bg-purple-500/10 text-purple-500"
    };
    
    return <Badge className={variants[type as keyof typeof variants] || "bg-gray-500/10 text-gray-500"}>{type}</Badge>;
  };

  // Filter blocks based on search query
  const filteredBlocks = blocks.filter((block) => {
    return block.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           block.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
           block.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
           (block.notes && block.notes.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  // Pagination logic for mobile cards
  const _totalPages = Math.ceil(filteredBlocks.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedBlocks = filteredBlocks.slice(startIndex, endIndex);

  // Reset to first page when search query changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  return (
    <div className="space-y-6">


      <Card>
        <CardHeader>
          <div className="text-lg font-semibold">Blocks</div>
          <p className="text-sm text-muted-foreground">View and manage property blocks</p>
        </CardHeader>
        
        {/* Search and Add Block Section */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="flex-1">
              <SearchBar
                placeholder="Search blocks..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={openAddDialog} className="w-full sm:w-auto justify-center">
                    <Building2 className="h-4 w-4 mr-2" />
                    Add Block
                  </Button>
                </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh]">
            <DialogHeader>
              <DialogTitle>{isEditMode ? "Edit Block" : "Add New Block"}</DialogTitle>
              <DialogDescription>
                {isEditMode 
                  ? "Update the details for this property block" 
                  : "Enter the details for the new property block"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto max-h-[calc(90vh-180px)] pr-2">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="blockId">Block ID</Label>
                  <Input
                    id="blockId"
                    value={isEditMode && currentBlockId ? currentBlockId : generateNextBlockId()}
                    disabled
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Block Name <span className="text-primary">*</span></Label>
                  <Input
                    id="name"
                    name="name"
                    value={blockForm.name}
                    onChange={handleInputChange}
                    placeholder="Enter block name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Block Type <span className="text-primary">*</span></Label>
                  <Select
                    value={blockForm.type}
                    onValueChange={(value) => handleSelectChange("type", value)}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select block type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Residential">Residential</SelectItem>
                      <SelectItem value="Commercial">Commercial</SelectItem>
                      <SelectItem value="Industrial">Industrial</SelectItem>
                      <SelectItem value="Mixed Use">Mixed Use</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accessCode">Access Code</Label>
                  <Input
                    id="accessCode"
                    name="accessCode"
                    value={blockForm.accessCode}
                    onChange={handleInputChange}
                    placeholder="Enter access code (optional)"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numberOfFloors">Number of Floors <span className="text-primary">*</span></Label>
                  <Input
                    id="numberOfFloors"
                    name="numberOfFloors"
                    type="number"
                    min="1"
                    value={blockForm.numberOfFloors}
                    onChange={handleInputChange}
                    placeholder="Enter number of floors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="completionDate">Completion Date</Label>
                  <Input
                    id="completionDate"
                    name="completionDate"
                    type="date"
                    value={blockForm.completionDate}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={blockForm.notes}
                    onChange={handleInputChange}
                    placeholder="Enter any additional notes (optional)"
                    rows={4}
                  />
                </div>
              </div>
              <DialogFooter className="sm:justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto">
                  Cancel
                </Button>
                <Button type="submit" className="w-full sm:w-auto">{isEditMode ? "Update Block" : "Add Block"}</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  </div>
  
  <CardContent className="p-4">
          {filteredBlocks.length > 0 ? (
            <>
              {/* Desktop Table View */}
              <div className="hidden lg:block rounded-md border overflow-hidden">
              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                    <DataTable
                      columns={[
                        {
                          key: "id",
                          header: "Block ID",
                        },
                        {
                          key: "name",
                          header: "Name",
                        },
                        {
                          key: "type",
                          header: "Type",
                          cell: (block: typeof blocks[0]) => getTypeBadge(block.type),
                        },
                        {
                          key: "accessCode",
                          header: "Access Code",
                          cell: (block: typeof blocks[0]) => block.accessCode || "-",
                        },
                        {
                          key: "numberOfFloors",
                          header: "Floors",
                        },
                        {
                          key: "completionDate",
                          header: "Completion Date",
                          cell: (block: typeof blocks[0]) => block.completionDate ? new Date(block.completionDate).toLocaleDateString() : "-",
                        },
                        {
                          key: "notes",
                          header: "Notes",
                          cell: (block: typeof blocks[0]) => block.notes || "-",
                        },
                        {
                          key: "actions",
                          header: "",
                          cell: (block: typeof blocks[0]) => (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => openEditDialog(block)}>
                                <Pencil className="h-4 w-4 mr-2" />
                                Edit Block
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem 
                                onClick={() => handleDeleteBlock(block.id)}
                                className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete Block
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        ),
                        },
                      ]}
                      data={filteredBlocks}
                    />
                  </div>
                </div>
                <div className="mb-4" />
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-4">
                {paginatedBlocks.map((block) => (
                  <Card key={block.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{block.name}</h3>
                          {getTypeBadge(block.type)}
                        </div>
                        <p className="text-sm text-muted-foreground font-medium">{block.id}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Access Code:</span>
                          <span className="text-sm font-medium">{block.accessCode || "-"}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Floors:</span>
                          <span className="text-sm font-medium">{block.numberOfFloors}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Completion Date:</span>
                          <span className="text-sm font-medium">
                            {block.completionDate ? new Date(block.completionDate).toLocaleDateString() : "-"}
                          </span>
                        </div>
                        {block.notes && (
                          <div className="pt-2 border-t">
                            <span className="text-sm text-muted-foreground">Notes:</span>
                            <p className="text-sm mt-1">{block.notes}</p>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons at Bottom */}
                      <div className="flex items-center justify-end pt-3 mt-3 border-t">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openEditDialog(block)}>
                              <Pencil className="h-4 w-4 mr-2" />
                              Edit Block
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDeleteBlock(block.id)}
                              className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Block
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardContent>
                  </Card>
                ))}


            </div>
            </>
          ) : (
            <div className="border rounded-lg p-4 sm:p-8 flex items-center justify-center min-h-[300px] bg-muted/20">
              <div className="text-center">
                <Building2 className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground mb-4">
                  {searchQuery ? "No blocks match your search criteria." : "No blocks added yet"}
                </p>
                {!searchQuery && (
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={openAddDialog} className="w-full sm:w-auto justify-center">
                      <Building2 className="h-4 w-4 mr-2" />
                      Add Block
                    </Button>
                  </DialogTrigger>
                  {/* Dialog content is the same as above, no need to duplicate */}
                </Dialog>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 