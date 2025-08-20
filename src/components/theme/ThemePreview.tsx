"use client";

import { Button } from '@/components/ui/unified';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/unified';
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { cn } from "@/lib/utils";

interface ThemePreviewProps {
  primaryColor: string;
  secondaryColor: string;
  className?: string;
}

function calculateContrastRatio(color1: string, color2: string): number {
  // Convert hex to RGB
  const hex1 = color1.replace("#", "");
  const hex2 = color2.replace("#", "");
  
  const rgb1 = {
    r: parseInt(hex1.substr(0, 2), 16),
    g: parseInt(hex1.substr(2, 2), 16),
    b: parseInt(hex1.substr(4, 2), 16),
  };
  
  const rgb2 = {
    r: parseInt(hex2.substr(0, 2), 16),
    g: parseInt(hex2.substr(2, 2), 16),
    b: parseInt(hex2.substr(4, 2), 16),
  };

  // Calculate relative luminance
  const getLuminance = (r: number, g: number, b: number) => {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return Math.round(ratio * 100) / 100;
}

export function ThemePreview({
  primaryColor,
  secondaryColor,
  className,
}: ThemePreviewProps) {
  const contrastRatio = calculateContrastRatio(primaryColor, secondaryColor);
  const isAccessible = contrastRatio >= 4.5;

  return (
    <div className={cn("space-y-6", className)}>
      <Card>
        <CardHeader>
          <CardTitle>Theme Preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Color Combination Preview */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Color Combination</h3>
            <div className="grid grid-cols-2 gap-4">
              <div
                className="h-24 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: primaryColor }}
              >
                <span className="text-white font-medium">Primary Color</span>
              </div>
              <div
                className="h-24 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: secondaryColor }}
              >
                <span
                  className="font-medium"
                  style={{ color: primaryColor }}
                >
                  Secondary Color
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={isAccessible ? "default" : "destructive"}>
                Contrast Ratio: {contrastRatio}
              </Badge>
              {!isAccessible && (
                <Badge variant="destructive">
                  Poor Contrast - Should be at least 4.5
                </Badge>
              )}
            </div>
          </div>

          {/* UI Elements Preview */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">UI Elements</h3>
            <div className="grid gap-4">
              <div className="flex items-center gap-4">
                <Button
                  style={{
                    backgroundColor: primaryColor,
                    color: secondaryColor,
                  }}
                >
                  Primary Button
                </Button>
                <Button
                  variant="outline"
                  style={{
                    borderColor: primaryColor,
                    color: primaryColor,
                  }}
                >
                  Outline Button
                </Button>
              </div>
              <div className="flex items-center gap-4">
                <Badge
                  style={{
                    backgroundColor: primaryColor,
                    color: secondaryColor,
                  }}
                >
                  Badge
                </Badge>
                <div className="flex items-center gap-2">
                  <Switch id="preview-switch" />
                  <Label htmlFor="preview-switch">Switch</Label>
                </div>
              </div>
              <div>
                <Input
                  placeholder="Input field"
                  className={cn(
                    "max-w-sm focus:ring-1",
                    `border-[${primaryColor}] focus:border-[${primaryColor}] focus:ring-[${primaryColor}]`
                  )}
                  style={{
                    borderColor: primaryColor,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Typography Preview */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Typography</h3>
            <div className="space-y-2">
              <h1
                className="text-2xl font-bold"
                style={{ color: primaryColor }}
              >
                Heading 1
              </h1>
              <h2
                className="text-xl font-semibold"
                style={{ color: primaryColor }}
              >
                Heading 2
              </h2>
              <p style={{ color: primaryColor }}>
                Regular paragraph text with the primary color.
              </p>
              <p
                className="text-sm"
                style={{ color: secondaryColor }}
              >
                Small text with the secondary color.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 