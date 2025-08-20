"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Upload, File, X, Ruler } from "lucide-react";
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function PropertyPlanimetryPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<string>("");
  const [floorPlans, setFloorPlans] = useState<Array<{id: string, name: string, type: string, url: string, floor: string}>>([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [floorMeasurements, setFloorMeasurements] = useState({
    totalArea: "",
    length: "",
    width: "",
    height: "",
    units: "m"
  });
  const [unitMeasurements, setUnitMeasurements] = useState<Array<{
    id: string,
    name: string,
    area: string,
    rooms: string,
    bathrooms: string
  }>>([]);
  const [newUnit, setNewUnit] = useState({
    name: "",
    area: "",
    rooms: "",
    bathrooms: ""
  });
  const [activeTab, setActiveTab] = useState("file");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      
      // Determine file type
      if (file.type === "image/svg+xml") {
        setFileType("svg");
      } else if (file.type === "application/pdf") {
        setFileType("pdf");
      } else if (file.type.startsWith("image/")) {
        setFileType("jpg");
      } else {
        setFileType("");
      }
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast.error("Please select a file to upload");
      return;
    }

    // In a real application, you would upload the file to a server here
    // For now, we'll simulate a successful upload
    const newFloorPlan = {
      id: Math.random().toString(36).substring(2, 9),
      name: selectedFile.name,
      type: fileType,
      url: URL.createObjectURL(selectedFile),
      floor: "Ground Floor" // This would come from the floor select input in a real app
    };

    setFloorPlans([...floorPlans, newFloorPlan]);
    setSelectedFile(null);
    setFileType("");
    setShowUploadForm(false);
    toast.success("Floor plan uploaded successfully");
  };

  const _handleDelete = (id: string) => {
    setFloorPlans(floorPlans.filter(plan => plan.id !== id));
    toast.success("Floor plan deleted successfully");
  };

  const handleAddUnit = () => {
    if (!newUnit.name || !newUnit.area) {
      toast.error("Unit name and area are required");
      return;
    }
    
    const unitId = Math.random().toString(36).substring(2, 9);
    setUnitMeasurements([...unitMeasurements, { ...newUnit, id: unitId }]);
    setNewUnit({ name: "", area: "", rooms: "", bathrooms: "" });
    toast.success("Unit added successfully");
  };

  const handleRemoveUnit = (id: string) => {
    setUnitMeasurements(unitMeasurements.filter(unit => unit.id !== id));
    toast.success("Unit removed successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Property Planimetry</h1>
          <p className="text-sm text-muted-foreground/90 mt-1">View and manage floor plans and layouts</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <Button 
            variant="outline" 
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="justify-center dark:border-border/40 dark:hover:bg-accent/40"
          >
            <Upload className="h-4 w-4 mr-2" />
            File Upload
          </Button>
          <Button 
            className="justify-center"
          >
            Change planimetry
          </Button>
        </div>
      </div>

      {showUploadForm && (
        <Card className="dark:border-border/40">
          <CardHeader>
            <CardTitle>Upload New Floor Plan</CardTitle>
            <CardDescription className="dark:text-muted-foreground/90">Upload a new floor plan in SVG, PDF, or JPG format</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="file" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 dark:bg-background/95">
                <TabsTrigger value="file" className="dark:data-[state=active]:bg-accent/40">File Upload</TabsTrigger>
                <TabsTrigger value="measurements" className="dark:data-[state=active]:bg-accent/40">Measurements</TabsTrigger>
              </TabsList>
              
              <TabsContent value="file" className="space-y-4 pt-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="file">Select File</Label>
                    <Input 
                      id="file" 
                      type="file" 
                      accept=".svg,.pdf,.jpg,.jpeg,.png" 
                      onChange={handleFileChange}
                      className="dark:border-border/40 dark:bg-background/95"
                    />
                    <p className="text-xs text-muted-foreground/90">
                      Supported formats: SVG, PDF, JPG, PNG
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="floor">Floor</Label>
                    <Select>
                      <SelectTrigger className="dark:border-border/40 dark:bg-background/95">
                        <SelectValue placeholder="Select floor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basement">Basement</SelectItem>
                        <SelectItem value="ground">Ground Floor</SelectItem>
                        <SelectItem value="1">1st Floor</SelectItem>
                        <SelectItem value="2">2nd Floor</SelectItem>
                        <SelectItem value="3">3rd Floor</SelectItem>
                        <SelectItem value="4">4th Floor</SelectItem>
                        <SelectItem value="5">5th Floor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button 
                  className="mt-4 dark:hover:bg-primary/90" 
                  onClick={handleUpload}
                  disabled={!selectedFile}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Floor Plan
                </Button>
              </TabsContent>
              
              <TabsContent value="measurements" className="space-y-6 pt-4">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Floor Measurements</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="totalArea">Total Floor Area</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="totalArea" 
                          placeholder="Enter total area" 
                          value={floorMeasurements.totalArea}
                          onChange={(e) => setFloorMeasurements({...floorMeasurements, totalArea: e.target.value})}
                          className="dark:border-border/40 dark:bg-background/95"
                        />
                        <Select 
                          value={floorMeasurements.units} 
                          onValueChange={(value) => setFloorMeasurements({...floorMeasurements, units: value})}
                        >
                          <SelectTrigger className="w-20 dark:border-border/40 dark:bg-background/95">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="m">m²</SelectItem>
                            <SelectItem value="ft">ft²</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="length">Floor Length</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="length" 
                          placeholder="Enter length" 
                          value={floorMeasurements.length}
                          onChange={(e) => setFloorMeasurements({...floorMeasurements, length: e.target.value})}
                          className="dark:border-border/40 dark:bg-background/95"
                        />
                        <Select 
                          value={floorMeasurements.units} 
                          onValueChange={(value) => setFloorMeasurements({...floorMeasurements, units: value})}
                        >
                          <SelectTrigger className="w-20 dark:border-border/40 dark:bg-background/95">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="m">m</SelectItem>
                            <SelectItem value="ft">ft</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="width">Floor Width</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="width" 
                          placeholder="Enter width" 
                          value={floorMeasurements.width}
                          onChange={(e) => setFloorMeasurements({...floorMeasurements, width: e.target.value})}
                          className="dark:border-border/40 dark:bg-background/95"
                        />
                        <Select 
                          value={floorMeasurements.units} 
                          onValueChange={(value) => setFloorMeasurements({...floorMeasurements, units: value})}
                        >
                          <SelectTrigger className="w-20 dark:border-border/40 dark:bg-background/95">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="m">m</SelectItem>
                            <SelectItem value="ft">ft</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="height">Floor Height</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="height" 
                          placeholder="Enter height" 
                          value={floorMeasurements.height}
                          onChange={(e) => setFloorMeasurements({...floorMeasurements, height: e.target.value})}
                          className="dark:border-border/40 dark:bg-background/95"
                        />
                        <Select 
                          value={floorMeasurements.units} 
                          onValueChange={(value) => setFloorMeasurements({...floorMeasurements, units: value})}
                        >
                          <SelectTrigger className="w-20 dark:border-border/40 dark:bg-background/95">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="m">m</SelectItem>
                            <SelectItem value="ft">ft</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Separator className="dark:bg-border/40" />
                
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">Unit Measurements</h3>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleAddUnit}
                      disabled={!newUnit.name || !newUnit.area}
                      className="dark:border-border/40 dark:hover:bg-accent/40"
                    >
                      <Ruler className="h-4 w-4 mr-2" />
                      Add Unit
                    </Button>
                  </div>
                  
                  {unitMeasurements.length > 0 ? (
                    <div className="space-y-4 overflow-x-auto">
                      <div className="min-w-[600px]">
                        <div className="grid grid-cols-5 gap-4 font-medium text-sm pb-2 border-b dark:border-border/40">
                          <div>Unit Name</div>
                          <div>Area</div>
                          <div>Rooms</div>
                          <div>Bathrooms</div>
                          <div>Actions</div>
                        </div>
                        <div className="space-y-2 pt-2">
                          {unitMeasurements.map((unit) => (
                            <div key={unit.id} className="grid grid-cols-5 gap-4 items-center py-2">
                              <div>{unit.name}</div>
                              <div>{unit.area} {floorMeasurements.units === 'm' ? 'm²' : 'ft²'}</div>
                              <div>{unit.rooms}</div>
                              <div>{unit.bathrooms}</div>
                              <div>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => handleRemoveUnit(unit.id)}
                                  className="dark:hover:bg-accent/40"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-4 border rounded-md bg-muted/10 dark:border-border/40 dark:bg-accent/20">
                      <p className="text-muted-foreground/90">No units added yet</p>
                    </div>
                  )}
                  
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="unitName">Unit Name</Label>
                      <Input 
                        id="unitName" 
                        placeholder="e.g. Unit 101" 
                        value={newUnit.name}
                        onChange={(e) => setNewUnit({...newUnit, name: e.target.value})}
                        className="dark:border-border/40 dark:bg-background/95"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unitArea">Area</Label>
                      <div className="flex gap-2">
                        <Input 
                          id="unitArea" 
                          placeholder="Enter area" 
                          value={newUnit.area}
                          onChange={(e) => setNewUnit({...newUnit, area: e.target.value})}
                          className="dark:border-border/40 dark:bg-background/95"
                        />
                        <div className="w-10 flex items-center justify-center text-sm text-muted-foreground/90">
                          {floorMeasurements.units === 'm' ? 'm²' : 'ft²'}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rooms">Rooms</Label>
                      <Input 
                        id="rooms" 
                        placeholder="Number of rooms" 
                        value={newUnit.rooms}
                        onChange={(e) => setNewUnit({...newUnit, rooms: e.target.value})}
                        className="dark:border-border/40 dark:bg-background/95"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bathrooms">Bathrooms</Label>
                      <Input 
                        id="bathrooms" 
                        placeholder="Number of bathrooms" 
                        value={newUnit.bathrooms}
                        onChange={(e) => setNewUnit({...newUnit, bathrooms: e.target.value})}
                        className="dark:border-border/40 dark:bg-background/95"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end pt-4">
                  <Button 
                    onClick={() => toast.success("Measurements saved successfully")}
                    className="dark:hover:bg-primary/90"
                  >
                    Save Measurements
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 