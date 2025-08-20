"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useTheme } from "next-themes";
import { useToast } from "@/components/ui/use-toast";
import { ColorPicker } from "@/components/theme/ColorPicker";
import { ThemePreview } from "@/components/theme/ThemePreview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const defaultTheme = {
  primaryColor: "#0f172a",
  secondaryColor: "#e2e8f0",
};

export default function ThemeSettingsPage() {
  const { theme, setTheme } = useTheme();
  const [primaryColor, setPrimaryColor] = useState("#000000");
  const [secondaryColor, setSecondaryColor] = useState("#ffffff");
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    try {
      setIsSaving(true);
      // TODO: Implement API call to save theme settings
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulated API call

      toast({
        title: "Theme settings saved",
        description: "Your theme changes have been applied successfully.",
      });
    } catch {
      toast({
        title: "Error saving theme",
        description: "There was a problem saving your theme settings.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setPrimaryColor(defaultTheme.primaryColor);
    setSecondaryColor(defaultTheme.secondaryColor);
    toast({
      title: "Theme reset",
      description: "Theme settings have been reset to default values.",
    });
  };

  const handlePrimaryColorChange = (color: string) => {
    setPrimaryColor(color);
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Theme Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Customize your application's theme colors and preview changes in real-time.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Theme Mode</CardTitle>
                <CardDescription>
                  Choose between light, dark, or system theme.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={theme}
                  onValueChange={(value) => setTheme(value)}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light">Light</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dark" id="dark" />
                    <Label htmlFor="dark">Dark</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="system" id="system" />
                    <Label htmlFor="system">System</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Color Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Tabs defaultValue="colors">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="colors">Colors</TabsTrigger>
                    <TabsTrigger value="presets">Presets</TabsTrigger>
                  </TabsList>
                  <TabsContent value="colors" className="space-y-4 pt-4">
                    <ColorPicker
                      label="Primary Color"
                      value={primaryColor}
                      onChange={handlePrimaryColorChange}
                    />
                    <ColorPicker
                      label="Secondary Color"
                      value={secondaryColor}
                      onChange={setSecondaryColor}
                    />
                  </TabsContent>
                  <TabsContent value="presets" className="pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#0f172a");
                          setSecondaryColor("#e2e8f0");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#0f172a]" />
                          <div className="text-xs">Default</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#1e40af");
                          setSecondaryColor("#bfdbfe");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#1e40af]" />
                          <div className="text-xs">Blue</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#064e3b");
                          setSecondaryColor("#d1fae5");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#064e3b]" />
                          <div className="text-xs">Forest</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#0c4a6e");
                          setSecondaryColor("#bae6fd");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#0c4a6e]" />
                          <div className="text-xs">Ocean</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#166534");
                          setSecondaryColor("#bbf7d0");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#166534]" />
                          <div className="text-xs">Green</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#9333ea");
                          setSecondaryColor("#e9d5ff");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#9333ea]" />
                          <div className="text-xs">Purple</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#be123c");
                          setSecondaryColor("#fecdd3");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#be123c]" />
                          <div className="text-xs">Ruby</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#854d0e");
                          setSecondaryColor("#fef3c7");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#854d0e]" />
                          <div className="text-xs">Amber</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#0f766e");
                          setSecondaryColor("#ccfbf1");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#0f766e]" />
                          <div className="text-xs">Teal</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#6b21a8");
                          setSecondaryColor("#f3e8ff");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#6b21a8]" />
                          <div className="text-xs">Violet</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#831843");
                          setSecondaryColor("#fce7f3");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#831843]" />
                          <div className="text-xs">Rose</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#3730a3");
                          setSecondaryColor("#e0e7ff");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#3730a3]" />
                          <div className="text-xs">Indigo</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#115e59");
                          setSecondaryColor("#cffafe");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#115e59]" />
                          <div className="text-xs">Cyan</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#713f12");
                          setSecondaryColor("#fef9c3");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#713f12]" />
                          <div className="text-xs">Bronze</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#881337");
                          setSecondaryColor("#ffe4e6");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#881337]" />
                          <div className="text-xs">Crimson</div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-20"
                        onClick={() => {
                          setPrimaryColor("#365314");
                          setSecondaryColor("#ecfccb");
                        }}
                      >
                        <div className="space-y-2 w-full">
                          <div className="h-8 rounded bg-[#365314]" />
                          <div className="text-xs">Lime</div>
                        </div>
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="flex items-center gap-4">
                  <Button
                    onClick={handleSave}
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    disabled={isSaving}
                  >
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <ThemePreview
            primaryColor={primaryColor}
            secondaryColor={secondaryColor}
          />
        </div>
      </div>
    </div>
  );
}
