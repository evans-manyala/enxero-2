"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/unified';
import { Input } from '@/components/ui/unified';
import { Label } from '@/components/ui/unified';
import { Button } from '@/components/ui/unified';
import { Upload, X } from "lucide-react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CompanySettingsPage() {
  const [logo, setLogo] = useState<string | null>(null);
  const [_logoFile, setLogoFile] = useState<File | null>(null);
  const [sameAsCompanyAddress, setSameAsCompanyAddress] = useState(false);

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    setLogoFile(null);
  };

  return (
    <div className="space-y-6">
      <div className="container space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Company Settings</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your company information and details.
            </p>
          </div>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList>
            <TabsTrigger value="general">General Information</TabsTrigger>
            <TabsTrigger value="invoice">Invoice Details</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
                <CardDescription>
                  Update your company's basic information and contact details.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>Company Logo</Label>
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col items-center gap-4">
                      {logo ? (
                        <div className="relative">
                          <Image
                            src={logo}
                            alt="Company Logo"
                            width={200}
                            height={200}
                            className="rounded-lg border object-contain"
                            style={{ maxHeight: "200px", width: "auto" }}
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            onClick={removeLogo}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex h-[200px] w-[200px] items-center justify-center rounded-lg border border-dashed">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                      <div className="flex gap-2">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoChange}
                          className="hidden"
                          id="logo-upload"
                        />
                        <Button
                          variant="outline"
                          onClick={() => document.getElementById("logo-upload")?.click()}
                        >
                          {logo ? "Change Logo" : "Upload Logo"}
                        </Button>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">Logo Requirements:</p>
                      <ul className="text-sm text-muted-foreground">
                        <li>• Maximum file size: 2MB</li>
                        <li>• Recommended dimensions: 200x200 pixels</li>
                        <li>• Supported formats: PNG, JPG, SVG</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="companyId">Company Identifier</Label>
                  <Input id="companyId" value="COMP123456" disabled />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input id="companyName" placeholder="Enter company name" />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="companyShortName">Company Short Name</Label>
                  <Input id="companyShortName" placeholder="Enter short name" />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="streetAddress">Street Address</Label>
                  <Input id="streetAddress" placeholder="Enter street address" />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Enter city" />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="country">Country</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="ca">Canada</SelectItem>
                      {/* Add more countries as needed */}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="Enter phone number" />
                </div>

                <div className="space-y-4">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter email address"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="invoice">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Details</CardTitle>
                <CardDescription>
                  Configure your company's invoicing information.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label htmlFor="taxId">Tax ID</Label>
                  <Input id="taxId" placeholder="Enter tax ID" />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="sameAsCompanyAddress"
                    checked={sameAsCompanyAddress}
                    onCheckedChange={setSameAsCompanyAddress}
                  />
                  <Label htmlFor="sameAsCompanyAddress">
                    Same as company address
                  </Label>
                </div>

                {!sameAsCompanyAddress && (
                  <>
                    <div className="space-y-4">
                      <Label htmlFor="invoiceStreetAddress">Invoicing Street Address</Label>
                      <Input id="invoiceStreetAddress" placeholder="Enter invoicing street address" />
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="invoiceCity">Invoicing City</Label>
                      <Input id="invoiceCity" placeholder="Enter invoicing city" />
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="invoiceCountry">Invoicing Country</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select invoicing country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          {/* Add more countries as needed */}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="invoicePhone">Invoicing Phone Number</Label>
                      <Input id="invoicePhone" type="tel" placeholder="Enter invoicing phone number" />
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="invoiceEmail">Invoicing Email Address</Label>
                      <Input
                        id="invoiceEmail"
                        type="email"
                        placeholder="Enter invoicing email address"
                      />
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
