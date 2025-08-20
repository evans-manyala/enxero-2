

1 of 1 error
Next.js (14.2.26) is outdated (learn more)

Unhandled Runtime Error
ReferenceError: isOpen is not defined

Source
src\components\patrol\QRScanner.tsx (32:7) @ isOpen

  30 |       stopScanning();
  31 |     };
> 32 |   }, [isOpen]);
     |       ^
  33 |
  34 |   const startScanning = async () => {
  35 |     try {
Call Stack
Show collapsed frames# Enxero Platform Style Guide

## Core Layout Patterns

### Standard Page Container
```tsx
<div className="space-y-6">
  <div className="container space-y-6">
    {/* Content */}
  </div>
</div>
```

## Form Input Styling

### Standard Input Component
The application uses a standardized Input component with consistent styling across all forms. The base Input component provides:

```tsx
// Standard Input Component (components/ui/input.tsx)
<Input
  placeholder="Enter text..."
  className="w-full"
/>
```

#### Base Styling
- **Height**: `h-10` (40px) for consistent form field height
- **Default Border**: Only bottom border visible (`border-0 border-b border-muted-foreground/50`)
- **Background**: `bg-transparent` for clean appearance
- **Padding**: `px-3 py-2` for comfortable text input
- **Focus State**: Complete green border outline (`focus-visible:border focus-visible:border-primary`)
- **Disabled State**: `disabled:cursor-not-allowed disabled:opacity-50`

#### Visual Behavior
1. **Default State**: Only bottom border visible in muted gray
2. **Focus State**: Complete green border outline with rounded corners on all sides (immediate appearance)
3. **Disabled State**: Reduced opacity and disabled cursor
4. **Error State**: Inherits from form validation styling

### Form Field Pattern
```tsx
// Standard Form Field Structure
<div className="space-y-2">
  <Label htmlFor="fieldName">Field Label</Label>
  <Input
    id="fieldName"
    placeholder="Enter field value..."
    className="w-full"
  />
</div>
```

### Dialog Form Inputs
For inputs within dialogs, use the standard styling without additional border modifications:

```tsx
// Correct - Standard styling
<Input
  id="propertyName"
  placeholder="Enter property name"
  className="w-full"
/>

// Incorrect - Don't add conflicting border styles
<Input
  id="propertyName"
  placeholder="Enter property name"
  className="border-b focus:border-b" // This creates double outlines and conflicts with built-in styling
/>
```

### Dialog Button Styling
Dialog buttons follow specific patterns for consistent layout and spacing:

#### Dialog Footer Button Pattern
```tsx
<DialogFooter className="dark:border-gray-800">
  <Button variant="outline" type="button" onClick={resetForm} className="dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">
    Cancel
  </Button>
  <Button type="submit" className="dark:bg-primary dark:text-white dark:hover:bg-primary/90">
    {editingProperty ? 'Update' : 'Add'} Property
  </Button>
</DialogFooter>
```

#### Button Styling Guidelines
- **Cancel Button**: Always use `variant="outline"` with proper dark mode styling
- **Submit Button**: Use primary styling with dark mode support
- **Spacing**: Buttons are automatically spaced by DialogFooter component
- **Responsive**: Buttons stack on mobile, side-by-side on desktop
- **Dark Mode**: Include proper dark mode classes for both button variants

#### Common Dialog Button Patterns
```tsx
// Standard two-button pattern
<DialogFooter>
  <Button variant="outline" type="button">Cancel</Button>
  <Button type="submit">Save</Button>
</DialogFooter>

// Single button pattern
<DialogFooter>
  <Button type="submit">Confirm</Button>
</DialogFooter>

// Three-button pattern (rare)
<DialogFooter>
  <Button variant="outline" type="button">Reset</Button>
  <Button variant="outline" type="button">Cancel</Button>
  <Button type="submit">Save</Button>
</DialogFooter>
```

### Search Bar Width Specifications
Search bars have specific width constraints for optimal responsive behavior:

#### Standard Search Bar Width
```tsx
<div className="relative w-full max-w-full md:max-w-sm">
  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
  <Input
    placeholder="Search properties..."
    className="pl-8 w-full"
  />
</div>
```

#### Width Guidelines
- **Mobile**: `w-full` - Full width on small screens
- **Desktop**: `max-w-sm` - Constrained width on larger screens
- **Container**: `relative w-full max-w-full md:max-w-sm` for responsive behavior

#### Alternative Search Bar Widths
```tsx
// Flexible width (expands to fill available space)
className="flex-1 max-w-sm"

// Fixed width on larger screens
className="w-full sm:w-[300px]"

// Extra small width
className="w-full max-w-full md:max-w-xs"

// Large width for complex searches
className="w-full max-w-full md:max-w-md"
```

#### Search Bar Best Practices
1. **Responsive Design**: Always use responsive width classes
2. **Icon Positioning**: Use `pl-8` for proper text spacing with search icon
3. **Container Structure**: Wrap in relative container for icon positioning
4. **Consistent Styling**: Use standard Input component without modifications
5. **Accessibility**: Include proper placeholder text and ARIA labels

### Dark Mode Support
For dark mode compatibility, use these patterns:

```tsx
// Dark mode compatible input
<Input
  className="dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:placeholder-gray-500"
  placeholder="Enter text..."
/>

// Disabled input in dark mode
<Input
  disabled
  className="bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
  value="Disabled value"
/>
```

### Search Input Pattern
For search inputs with icons, use this pattern:

```tsx
<div className="relative w-full max-w-full md:max-w-sm">
  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
  <Input
    placeholder="Search..."
    className="pl-8 w-full"
  />
</div>
```

### Form Validation Integration
When using react-hook-form with validation:

```tsx
<FormField
  control={form.control}
  name="fieldName"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Field Label</FormLabel>
      <FormControl>
        <Input placeholder="Enter value..." {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Best Practices

1. **Consistent Styling**: Always use the base Input component without additional border modifications
2. **Proper Spacing**: Use `space-y-2` between label and input
3. **Accessibility**: Always include proper labels and IDs
4. **Responsive Design**: Use `w-full` for full-width inputs
5. **Dark Mode**: Include dark mode classes when needed
6. **Validation**: Use FormField pattern for form validation
7. **Icons**: Position icons absolutely within relative containers

### Focus State Best Practices

#### Preventing Grey Outline Flash
The Input component uses specific techniques to prevent the grey outline flash that occurs when clicking into input fields:

1. **Use `focus-visible` Instead of `focus`**: 
   - `focus-visible` only shows on keyboard navigation and programmatic focus
   - `focus` shows on all focus events (including mouse clicks)
   - This reduces unwanted focus states and improves accessibility

2. **Immediate Style Application**:
   - No transition delays on focus states
   - Green border appears instantly without grey flash
   - Uses `transition-colors` instead of `transition-all` for smoother color changes

3. **Aggressive Browser Default Override**:
   - `focus-visible:outline-none` prevents browser default outlines
   - Custom border styling takes precedence immediately
   - Maintains accessibility while providing desired aesthetics

#### Why Grey Flash Occurs
- Browser default focus styles appear instantly
- Custom styles with transitions create a brief overlap
- `focus-visible` and immediate styling eliminate this conflict

### Common Issues to Avoid

1. **Double Outlines**: Don't add `border-b focus:border-b` to Input components
2. **Conflicting Styles**: Avoid overriding the base Input styling - the component handles bottom border and focus ring automatically
3. **Inconsistent Heights**: Don't modify the `h-10` height
4. **Poor Contrast**: Ensure proper text and border colors for accessibility
5. **Missing Labels**: Always include proper form labels
6. **Grey Flash**: Don't use `focus:` instead of `focus-visible:` for input styling

## Mobile and Small Device Styling

### Responsive Breakpoints
The application uses these consistent breakpoints for responsive design:

```tsx
// Breakpoint Guidelines
xs: < 640px    // Mobile phones
sm: >= 640px   // Small tablets
md: >= 768px   // Tablets
lg: >= 1024px  // Desktop
xl: >= 1280px  // Large desktop
2xl: >= 1536px // Extra large screens
```

### Mobile-First Design Patterns

#### Layout Structure for Small Devices
```tsx
// Mobile-first container pattern
<div className="w-full px-4 sm:px-6 lg:px-8">
  <div className="space-y-4 sm:space-y-6">
    {/* Content */}
  </div>
</div>
```

#### Responsive Grid Layouts
```tsx
// Single column on mobile, multi-column on larger screens
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  {/* Grid items */}
</div>

// Responsive form layout
<div className="grid gap-4 xs:grid-cols-1 sm:grid-cols-2">
  <FormField className="col-span-full sm:col-span-1" />
  <FormField className="col-span-full sm:col-span-1" />
  <FormField className="col-span-full" /> {/* Full width field */}
</div>
```

### Mobile Navigation Patterns

#### Mobile Menu Implementation
```tsx
{/* Mobile Navigation */}
<Sheet>
  <SheetTrigger asChild>
    <Button variant="ghost" className="md:hidden">
      <Menu className="h-5 w-5" />
    </Button>
  </SheetTrigger>
  <SheetContent side="left" className="w-[240px] sm:w-[280px]">
    {/* Mobile nav content */}
  </SheetContent>
</Sheet>

{/* Desktop Navigation */}
<nav className="hidden md:flex">
  {/* Desktop nav content */}
</nav>
```

#### Mobile Header Patterns
```tsx
// Mobile header with hamburger menu
<header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
  <div className="flex h-14 items-center justify-between px-4">
    <div className="flex items-center gap-2">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        {/* Mobile menu content */}
      </Sheet>
      <Logo />
    </div>
    <div className="flex items-center gap-2">
      {/* Mobile actions */}
    </div>
  </div>
</header>
```

### Mobile Form Styling

#### Mobile Form Layout
```tsx
// Mobile-optimized form structure
<form className="space-y-4 sm:space-y-6">
  <div className="space-y-4">
    {/* Single column layout on mobile */}
    <FormField className="w-full" />
    <FormField className="w-full" />
  </div>
  
  {/* Full-width buttons on mobile */}
  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
    <Button className="w-full sm:w-auto">Submit</Button>
    <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
  </div>
</form>
```

#### Mobile Input Styling
```tsx
// Mobile-optimized input
<Input
  className="w-full h-12 sm:h-10 text-base sm:text-sm" // Larger touch target on mobile
  placeholder="Enter text..."
/>

// Mobile search input
<div className="relative w-full">
  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
  <Input
    className="pl-10 h-12 sm:h-10 text-base sm:text-sm"
    placeholder="Search..."
  />
</div>
```

### Mobile Dialog Patterns

#### Mobile Dialog Styling
```tsx
<DialogContent className="w-[95vw] max-w-[600px] max-h-[90vh] sm:w-[90vw]">
  <DialogHeader>
    <DialogTitle className="text-lg sm:text-xl">Dialog Title</DialogTitle>
  </DialogHeader>
  <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
    {/* Scrollable content optimized for mobile */}
  </div>
  <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-4">
    <Button variant="outline" className="w-full sm:w-auto">Cancel</Button>
    <Button className="w-full sm:w-auto">Submit</Button>
  </DialogFooter>
</DialogContent>
```

### Mobile Table Patterns

#### Mobile Table Responsiveness
```tsx
// Mobile-optimized table container
<div className="w-full space-y-4">
  <div className="w-full overflow-auto rounded-md border">
    <div className="min-w-[600px] sm:min-w-[800px]">
      <Table>
        {/* Table content */}
      </Table>
    </div>
  </div>
</div>
```

#### Table-to-Card Conversion for Mobile
For better mobile experience, convert table rows to cards on smaller screens:

```tsx
// Responsive table with card fallback
<div className="w-full space-y-4">
  {/* Desktop Table View */}
  <div className="hidden md:block w-full overflow-auto rounded-md border">
    <div className="min-w-[800px]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell>
                <Button variant="ghost" size="sm">Edit</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>

  {/* Mobile Card View */}
  <div className="md:hidden space-y-4">
    {data.map((item) => (
      <Card key={item.id} className="w-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">{item.name}</CardTitle>
            <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
              {item.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status</span>
            <span className="text-sm font-medium">{item.status}</span>
          </div>
          <div className="flex items-center justify-end space-x-2 pt-2">
            <Button variant="ghost" size="sm">Edit</Button>
            <Button variant="ghost" size="sm">View</Button>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
</div>
```

#### Mobile Card Layout
```tsx
// Mobile card pattern
<Card className="w-full">
  <CardHeader className="pb-3">
    <CardTitle className="text-base sm:text-lg">Card Title</CardTitle>
  </CardHeader>
  <CardContent className="space-y-3 sm:space-y-4">
    {/* Card content */}
  </CardContent>
</Card>
```

#### DataTable Component with Mobile Responsiveness
```tsx
// Enhanced DataTable with mobile card support
export function DataTable<T>({
  data,
  columns,
  pageSize = 10,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Desktop Table View */}
      <div className="hidden md:block w-full overflow-auto rounded-md border">
        <div className="min-w-[800px]">
          <Table>
            <TableHeader>
              <TableRow>
                {columns.map((column) => (
                  <TableHead key={column.key}>{column.header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item, index) => (
                <TableRow key={index}>
                  {columns.map((column) => (
                    <TableCell key={column.key}>
                      {column.cell ? column.cell(item) : item[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {data.map((item, index) => (
          <Card key={index} className="w-full">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                {columns.slice(0, 2).map((column) => (
                  <div key={column.key} className="flex-1">
                    <div className="text-xs text-muted-foreground mb-1">
                      {column.header}
                    </div>
                    <div className="text-sm font-medium">
                      {column.cell ? column.cell(item) : item[column.key]}
                    </div>
                  </div>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {columns.slice(2, -1).map((column) => (
                <div key={column.key} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{column.header}</span>
                  <span className="text-sm font-medium">
                    {column.cell ? column.cell(item) : item[column.key]}
                  </span>
                </div>
              ))}
              {columns.slice(-1).map((column) => (
                <div key={column.key} className="flex items-center justify-end space-x-2 pt-2">
                  {column.cell ? column.cell(item) : item[column.key]}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={data.length}
        />
      )}
    </div>
  );
}
```

#### Mobile Table-to-Card Conversion Benefits

**Why Convert Tables to Cards on Mobile:**
1. **Better Touch Experience**: Cards provide larger touch targets than table rows
2. **Improved Readability**: Vertical layout is easier to scan on narrow screens
3. **Reduced Horizontal Scrolling**: Eliminates the need for horizontal table scrolling
4. **Better Information Hierarchy**: Cards can prioritize important information
5. **Enhanced Visual Appeal**: Cards look more modern and app-like on mobile

**Best Practices for Mobile Card Conversion:**
1. **Prioritize Key Information**: Show most important data in card header
2. **Consistent Spacing**: Use `space-y-4` between cards for consistent rhythm
3. **Action Placement**: Position actions at the bottom of cards for easy access
4. **Status Indicators**: Use badges and colors to highlight status information
5. **Responsive Breakpoints**: Use `md:hidden` and `hidden md:block` for clean switching

**Card Layout Guidelines:**
- **Header**: Primary information (name, title) + status badge
- **Content**: Secondary information in key-value pairs
- **Actions**: Bottom-aligned action buttons
- **Spacing**: Consistent `space-y-3` within cards

### Mobile Button Patterns

#### Mobile Button Sizing
```tsx
// Mobile-optimized buttons
<Button className="h-12 sm:h-9 px-6 sm:px-4 text-base sm:text-sm">
  Primary Action
</Button>

// Full-width buttons on mobile
<Button className="w-full sm:w-auto h-12 sm:h-9">
  Mobile Full Width
</Button>

// Icon buttons on mobile
<Button variant="ghost" size="icon" className="h-12 w-12 sm:h-9 sm:w-9">
  <Icon className="h-6 w-6 sm:h-4 sm:w-4" />
</Button>
```

### Mobile Typography

#### Mobile Text Sizing
```tsx
// Mobile typography patterns
<h1 className="text-xl sm:text-2xl font-bold">Page Title</h1>
<h2 className="text-lg sm:text-xl font-semibold">Section Title</h2>
<p className="text-sm sm:text-base">Body text</p>
<span className="text-xs sm:text-sm">Small text</span>
```

### Mobile Spacing Guidelines

#### Mobile Spacing Patterns
```tsx
// Mobile spacing
className="space-y-3 sm:space-y-4"     // Vertical spacing
className="gap-2 sm:gap-4"             // Grid gaps
className="p-3 sm:p-4"                 // Padding
className="m-2 sm:m-4"                 // Margins
className="px-3 sm:px-4 lg:px-6"       // Horizontal padding
```

### Mobile Touch Targets

#### Minimum Touch Target Sizes
```tsx
// Minimum 44px touch targets for mobile
<Button className="h-12 sm:h-9 min-w-[44px]">Button</Button>
<Input className="h-12 sm:h-10" />     // Larger input height on mobile
<Icon className="h-6 w-6 sm:h-4 sm:w-4" /> // Larger icons on mobile
```

### Mobile Performance Considerations

#### Mobile Optimization
```tsx
// Lazy loading for mobile
<Image
  src="/image.jpg"
  alt="Description"
  loading="lazy"
  className="w-full h-auto"
/>

// Mobile-friendly animations
className="transition-all duration-200 ease-in-out" // Smooth but not heavy

// Mobile viewport optimization
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

### Mobile Testing Guidelines

#### Mobile Testing Checklist
1. **Touch Targets**: All interactive elements should be at least 44px
2. **Text Readability**: Minimum 16px font size for body text
3. **Spacing**: Adequate spacing between interactive elements
4. **Navigation**: Easy access to main navigation
5. **Forms**: Optimized for mobile input methods
6. **Performance**: Fast loading on slower connections
7. **Orientation**: Works in both portrait and landscape

### Common Mobile Issues to Avoid

1. **Fixed Widths**: Don't use fixed pixel widths on mobile
2. **Small Touch Targets**: Avoid elements smaller than 44px
3. **Horizontal Scrolling**: Prevent horizontal overflow
4. **Heavy Animations**: Avoid complex animations on mobile
5. **Poor Contrast**: Ensure text is readable on small screens
6. **Missing Breakpoints**: Always test on actual mobile devices

## Responsive Design Patterns

### 1. Layout Structure
Every page should follow these responsive patterns:

#### Dashboard Layout
```tsx
{/* Main Layout Structure */}
<div className="min-h-screen bg-background">
  {/* Header */}
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
    {/* Header content */}
  </header>

  {/* Main Content with Sidebar */}
  <div className="flex h-[calc(100vh-3.5rem)]">
    {/* Sidebar */}
    <aside className={`
      transition-all duration-200
      bg-background border-r
      ${sidebarCollapsed ? 'w-16' : 'w-64'}
      hidden md:flex flex-col
      fixed top-14 bottom-0
    `}>
      {/* Sidebar content */}
    </aside>

    {/* Main Content */}
    <main className={`
      flex-1 overflow-auto
      ${sidebarCollapsed ? 'md:pl-16' : 'md:pl-64'}
      w-full
    `}>
      {children}
    </main>
  </div>
</div>
```

Key points:
- Fixed header with backdrop blur
- Collapsible sidebar that hides on mobile
- Dynamic padding based on sidebar state
- Proper viewport height calculations
- Smooth transitions for sidebar

#### Page Container
```tsx
{/* Page Container */}
<div className="h-full w-full">
  <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
    {/* Content Container */}
    <div className="w-full py-6">
      <div className="space-y-6">
        {/* Content sections */}
      </div>
    </div>
  </div>
</div>
```

Key points:
- **Responsive padding**: `px-4 sm:px-6 lg:px-8` for adaptive spacing
- **Mobile-first**: 16px padding maximizes content space on small screens
- **Progressive enhancement**: Padding scales up with screen size
- **Full width utilization**: `max-w-full` ensures optimal space usage
- **Consistent vertical rhythm**: `space-y-6` for uniform spacing
- **No horizontal overflow**: Proper responsive design prevents overflow

### 2. Content Sections

#### Responsive Header
```tsx
<div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
  <div>
    <h1 className="text-2xl font-bold tracking-tight">Page Title</h1>
    <p className="text-sm text-muted-foreground mt-1">Page Description</p>
  </div>
  <Button>Primary Action</Button>
</div>
```

#### Responsive Grid Layout
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  {/* Grid items */}
</div>
```

#### Responsive Form Layout
```tsx
<div className="grid gap-4 xs:grid-cols-1 sm:grid-cols-2">
  <FormField className="col-span-full sm:col-span-1" />
  <FormField className="col-span-full sm:col-span-1" />
  <FormField className="col-span-full" /> {/* Full width field */}
</div>
```

### 3. Table Responsiveness

#### Scrollable Table Pattern
```tsx
// DataTable Component
<div className="w-full space-y-4">
  <div className="w-full overflow-auto rounded-md border">
    <div className="min-w-[800px]">
      <Table>
        {/* Table content */}
      </Table>
    </div>
  </div>
  <Pagination />
</div>

// Usage in Page
<div className="w-full">
  <DataTable data={data} columns={columns} />
</div>
```

Key implementation points:
1. Container Structure:
   - Outer container: Full width, no overflow
   - Scroll container: `overflow-auto` with border
   - Content wrapper: Minimum width to prevent squishing
   - Table: Standard table structure

2. Best Practices:
   - Contained horizontal scrolling
   - Mobile-first approach
   - Proper minimum widths
   - Clean table structure

3. Common Issues to Avoid:
   - Multiple scroll containers
   - Fixed widths on mobile
   - Nested overflow properties
   - Interfering parent styles

### 4. Dialog Responsiveness
```tsx
<DialogContent className="w-[90vw] max-w-[600px] max-h-[90vh]">
  <DialogHeader>
    <DialogTitle>Dialog Title</DialogTitle>
  </DialogHeader>
  <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
    {/* Scrollable content */}
  </div>
</DialogContent>
```

### 5. Responsive Navigation
```tsx
{/* Mobile Navigation */}
<Sheet>
  <SheetTrigger asChild>
    <Button variant="ghost" className="md:hidden">
      <Menu className="h-5 w-5" />
    </Button>
  </SheetTrigger>
  <SheetContent side="left" className="w-[240px] sm:w-[280px]">
    {/* Mobile nav content */}
  </SheetContent>
</Sheet>

{/* Desktop Navigation */}
<nav className="hidden md:flex">
  {/* Desktop nav content */}
</nav>
```

### 6. Breakpoint Guidelines
Use these consistent breakpoints:
- xs: < 640px (Mobile)
- sm: >= 640px (Small tablets)
- md: >= 768px (Tablets)
- lg: >= 1024px (Desktop)
- xl: >= 1280px (Large desktop)
- 2xl: >= 1536px (Extra large screens)

Common patterns:
```tsx
// Mobile-first approach
className="flex-col md:flex-row"          // Stack on mobile, row on tablet+
className="w-full md:w-auto"             // Full width on mobile, auto on tablet+
className="px-4 sm:px-6 lg:px-8"         // Increasing padding at breakpoints
className="hidden md:block"              // Hide on mobile, show on tablet+
className="md:hidden"                    // Show on mobile, hide on tablet+
```

## Cards and Sections

### Stats Card
```tsx
<Card>
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium">Card Title</CardTitle>
    <Icon className="h-4 w-4 text-muted-foreground" />
  </CardHeader>
  <CardContent>
    <div className="text-2xl font-bold">Value</div>
    <p className="text-xs text-muted-foreground">Description</p>
  </CardContent>
</Card>
```

### Data Table Card
```tsx
<Card>
  <CardHeader>
    <div className="text-lg font-semibold">Section Title</div>
    <p className="text-sm text-muted-foreground">Description</p>
  </CardHeader>
  <CardContent>
    <DataTable columns={columns} data={data} />
  </CardContent>
</Card>
```

### Card with Search Bar Pattern
For cards that include search functionality and action buttons, use this standardized pattern with proper spacing between the card header and search section:

```tsx
<Card>
  <CardHeader>
    <div className="text-lg font-semibold">Section Title</div>
    <p className="text-sm text-muted-foreground">Description text</p>
  </CardHeader>
  
  {/* Search and Filters Section */}
  <div className="px-6 pb-6">
    <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
      <div className="flex-1">
        <SearchBar
          placeholder="Search items..."
          value={searchQuery}
          onChange={setSearchQuery}
        />
      </div>
      <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
        <Button className="w-full sm:w-auto">
          <Icon className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>
    </div>
  </div>
  
  <CardContent>
    {/* Table or content goes here */}
  </CardContent>
</Card>
```

#### Card Header and Search Bar Spacing Guidelines:
1. **CardHeader**: Contains only the title and description
2. **Search Section**: Positioned between CardHeader and CardContent with `px-6 pb-6` padding
3. **Visual Separation**: Creates clear visual hierarchy: Header → Search → Content
4. **Responsive Layout**: Search bar and buttons stack on mobile, side-by-side on desktop
5. **Consistent Spacing**: Uses the same horizontal padding as card content
6. **Search-to-Table Margin**: The `pb-6` (1.5rem) padding on the search section creates proper spacing between the search bar and the table/content below

#### Alternative Search Section Patterns:
```tsx
// With additional filters
<div className="px-6 pb-6">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
    <div className="flex flex-col sm:flex-row gap-4 flex-1">
      <SearchBar
        placeholder="Search items..."
        value={searchQuery}
        onChange={setSearchQuery}
      />
      <Select value={filter} onValueChange={setFilter}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Items</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <Button className="w-full sm:w-auto">
      <Icon className="h-4 w-4 mr-2" />
      Add Item
    </Button>
  </div>
</div>

// With multiple action buttons
<div className="px-6 pb-6">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
    <div className="flex-1">
      <SearchBar
        placeholder="Search items..."
        value={searchQuery}
        onChange={setSearchQuery}
      />
    </div>
    <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
      <Button variant="outline" className="w-full sm:w-auto">
        <Download className="h-4 w-4 mr-2" />
        Export
      </Button>
      <Button className="w-full sm:w-auto">
        <Plus className="h-4 w-4 mr-2" />
        Add Item
      </Button>
    </div>
  </div>
</div>
```

#### Key Benefits of This Pattern:
1. **Clear Visual Hierarchy**: Separates header content from search functionality
2. **Consistent Spacing**: Maintains uniform padding across all card sections
3. **Responsive Design**: Adapts gracefully from mobile to desktop layouts
4. **Flexible Layout**: Supports various combinations of search, filters, and actions
5. **Maintainable Structure**: Easy to modify and extend without breaking layout

#### Card Header Typography Guidelines:
- **Title**: Use `text-lg font-semibold` for card section titles
- **Description**: Use `text-sm text-muted-foreground` for card descriptions
- **Alternative**: For stats cards, use `text-sm font-medium` for smaller titles
- **Consistency**: Apply this typography pattern across all card headers in the application

## Tables

The application supports two distinct table patterns for different use cases:

### 1. Traditional DataTable Component
For complex data tables with many columns, sorting, and pagination, use the DataTable component with horizontal scrolling.

#### DataTable Implementation with Conditional Pagination
For tables that may overflow on smaller screens, use this pattern to ensure proper horizontal scrolling and conditional pagination:

```tsx
// DataTable Component (components/ui/data-table.tsx)
export function DataTable<T>({
  data,
  columns,
  pageSize = 10,
  className,
}: DataTableProps<T>) {
  return (
    <div className={cn("w-full space-y-4", className)}>
      <div className="w-full overflow-auto rounded-md border">
        <div className="min-w-[800px]">
          <Table>
            <TableHeader>
              {/* ... header content ... */}
            </TableHeader>
            <TableBody>
              {/* ... body content ... */}
            </TableBody>
          </Table>
        </div>
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          pageSize={pageSize}
          totalItems={filteredData.length}
        />
      )}
    </div>
  );
}

// Usage in Page Component
<div className="w-full">
  <DataTable
    data={data}
    columns={columns}
  />
</div>
```

#### Traditional Table Key Implementation Points:
1. **Table Container Structure**:
   - Outer div: `w-full space-y-4` for full width and spacing
   - Scroll container: `w-full overflow-auto rounded-md border` for horizontal scrolling
   - Inner div: `min-w-[800px]` to prevent table from becoming too narrow
   - Remove any overflow handling from parent containers

2. **Conditional Pagination**:
   - Show pagination only when `totalPages > 1`
   - Prevents unnecessary pagination controls for small datasets
   - Improves user experience by hiding pagination when not needed
   - Default page size is 10 items per page

3. **Best Practices**:
   - Keep scrolling contained to the table area only
   - Set appropriate minimum width based on content
   - Use the DataTable component directly without additional overflow wrappers
   - Ensure parent containers don't interfere with scrolling behavior
   - Only show pagination when there are multiple pages

4. **Common Issues to Avoid**:
   - Don't add overflow properties to parent containers
   - Don't wrap DataTable in additional border/rounded containers
   - Don't set fixed widths on parent containers
   - Don't add horizontal padding that might interfere with scrolling
   - Don't show pagination for single-page datasets

#### Traditional Table Use Cases:
- Property lists with many columns
- Complex user management tables
- Any data table that might have many columns
- Tables with variable data sizes
- Tables requiring sorting and complex filtering

### 2. Card-Based Table Pattern
For simpler data displays with fewer columns and better mobile experience, use the card-based table pattern.

#### Card-Based Table Implementation
```tsx
// Card-Based Table Component (e.g., UserList.tsx)
export function UserList({ users = [], isLoading = false }: UserListProps) {
  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button size="sm">
            <UserPlus className="h-4 w-4 mr-2" />
            Add User
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Card List */}
      <div className="space-y-2">
        {filteredUsers.map(user => (
          <Card key={user.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src={`https://avatar.vercel.sh/${user.id}`} />
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {getRoleBadge(user.role)}
                  {getStatusBadge(user.status)}
                  
                  {user.lastLoginAt && (
                    <div className="text-xs text-muted-foreground">
                      Last login: {user.lastLoginAt.toLocaleDateString()}
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredUsers.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground">
              {searchQuery || roleFilter !== 'all' 
                ? 'No users match your filters'
                : 'No users found'
              }
            </div>
            <Button className="mt-4">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
```

#### Card-Based Table Key Implementation Points:
1. **Card Structure**:
   - Each row is a separate `Card` component
   - Use `space-y-2` for consistent spacing between cards
   - Add `hover:shadow-md transition-shadow` for interactive feedback
   - Use `p-4` for consistent card padding

2. **Layout Pattern**:
   - Left side: Avatar + user information (name, email)
   - Right side: Badges + metadata + action buttons
   - Use `flex items-center justify-between` for main layout
   - Use `space-x-4` for left side spacing and `space-x-2` for right side

3. **Search and Filtering**:
   - Place search and filters in a flex container above the card list
   - Use `justify-between` to separate filters from action buttons
   - Keep search input width reasonable (`w-64` for search, `w-48` for filters)

4. **Action Buttons**:
   - Group action buttons together on the right side
   - Use `variant="ghost" size="sm"` for inline actions
   - Include primary actions (Add, Export) in the header area

5. **Empty State**:
   - Provide a centered empty state card when no results
   - Include contextual messaging based on active filters
   - Offer primary action button in empty state

#### Card-Based Table Use Cases:
- User lists with simple information
- Contact lists
- Simple data displays with 3-5 key fields
- Mobile-first experiences
- Lists where each item has distinct visual identity
- Tables where horizontal scrolling would be problematic

#### Card-Based Table Benefits:
- **Better Mobile Experience**: No horizontal scrolling needed
- **Visual Hierarchy**: Each item is clearly separated
- **Rich Content**: Can include avatars, badges, and complex layouts
- **Touch Friendly**: Larger touch targets for mobile
- **Flexible Layout**: Easy to add/remove fields without breaking layout

#### When to Choose Each Pattern:

**Use Traditional DataTable when:**
- You have 6+ columns of data
- Users need to compare data across rows
- Sorting and complex filtering is required
- Data is primarily tabular in nature
- Screen real estate is limited

**Use Card-Based Table when:**
- You have 3-5 key fields per item
- Each item has a distinct visual identity (avatars, images)
- Mobile experience is a priority
- Data is more object-oriented than tabular
- You want to emphasize individual items over comparison

### Column Definition Pattern
```tsx
const columns = [
  {
    id: "columnName",
    accessorKey: "fieldName",
    header: () => <div className="font-medium">Header Text</div>,
    cell: ({ row }) => (
      // Cell content
    )
  }
];
```

### Table Actions
The standard pattern for table actions is a single dropdown button that reveals available actions when clicked. This provides a clean interface and works well on both desktop and mobile.

#### Standard Action Button Pattern
```tsx
{
  key: "actions",
  header: "",
  cell: (item) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleViewDetails(item)}>
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleEdit(item)}>
          <Pencil className="h-4 w-4 mr-2" />
          Edit {itemType}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={() => handleDelete(item.id)}
          className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete {itemType}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

#### Action Button Guidelines
- **Single Button**: Use one `MoreHorizontal` icon button instead of multiple action buttons
- **Icon Spacing**: Include `mr-2` for proper icon-to-text spacing
- **Visual Hierarchy**: Use `DropdownMenuSeparator` before destructive actions
- **Destructive Styling**: Apply red styling to delete actions with `!important` classes
- **Consistent Actions**: Order actions as: View Details → Edit → Delete
- **Responsive**: Works on both desktop tables and mobile card views

#### Required Imports
```tsx
import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
```

#### Mobile Card Actions
For mobile card views, use the same dropdown pattern:
```tsx
{/* Action Buttons at Bottom */}
<div className="flex items-center justify-end pt-3 mt-3 border-t">
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon" className="h-8 w-8">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem onClick={() => handleEdit(item)}>
        <Pencil className="h-4 w-4 mr-2" />
        Edit {itemType}
      </DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem 
        onClick={() => handleDelete(item.id)}
        className="!text-red-600 hover:!text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20 font-medium focus:!text-red-700 focus:bg-red-50"
      >
        <Trash2 className="h-4 w-4 mr-2" />
        Delete {itemType}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</div>
```

## Forms and Dialogs

### Dialog Structure
```tsx
<Dialog>
  <DialogTrigger>Trigger Button</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    <Form>
      <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
        {/* Form Fields */}
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Submit</Button>
        </DialogFooter>
      </form>
    </Form>
  </DialogContent>
</Dialog>
```

### Long Forms in Dialogs
For forms with many fields, use the following pattern:
```tsx
<DialogContent className="sm:max-w-[600px] max-h-[90vh]">
  <DialogHeader>
    <DialogTitle>Form Title</DialogTitle>
    <DialogDescription>Form description</DialogDescription>
  </DialogHeader>
  <Form>
    <form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
      {/* Grid layout for form fields */}
      <div className="grid gap-4 md:grid-cols-2">
        <FormField ... />
        <FormField ... />
        {/* More fields */}
      </div>
      <DialogFooter>
        <Button variant="outline">Cancel</Button>
        <Button>Submit</Button>
      </DialogFooter>
    </form>
  </Form>
</DialogContent>
```

Key points for long forms:
1. Set max height on dialog content: `max-h-[90vh]`
2. Make form scrollable: `overflow-y-auto`
3. Calculate form height: `max-h-[calc(90vh-140px)]`
4. Add right padding for scrollbar: `pr-2`
5. Use grid layout for fields: `grid gap-4 md:grid-cols-2`
6. Keep footer fixed at bottom: `DialogFooter`

### Dialog Form Field Alignment
```tsx
// Correct - Vertical alignment
<form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
  <div className="space-y-4">
    <FormField ... />
    <FormField ... />
    <FormField ... />
  </div>
</form>

// Incorrect - Grid layout
<form className="space-y-6 overflow-y-auto max-h-[calc(90vh-140px)] pr-2">
  <div className="grid gap-4 md:grid-cols-2">
    <FormField ... />
    <FormField ... />
    <FormField ... />
  </div>
</form>
```

### Form Field Pattern
```tsx
<FormField
  control={form.control}
  name="fieldName"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Label</FormLabel>
      <FormControl>
        <Input/Select {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

## Status Indicators

### Badge Styling
```tsx
<Badge className={
  status === "Active" ? "bg-green-500/10 text-green-500" :
  status === "Pending" ? "bg-yellow-500/10 text-yellow-500" :
  status === "Inactive" ? "bg-gray-500/10 text-gray-500" :
  "bg-red-500/10 text-red-500"
}>
  {status}
</Badge>
```

## Navigation

### Breadcrumbs
```tsx
<Breadcrumbs
  items={[
    {
      label: "Parent",
      href: "/parent",
    },
    {
      label: "Current",
      href: "/parent/current",
    },
  ]}
/>
```

## Common Components

### Search Input

#### Standard Search Bar Implementation
The search bar should follow this consistent pattern across all pages:

```tsx
<div className="relative w-full max-w-full md:max-w-sm">
  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
  <Input
    placeholder="Search properties..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
  />
</div>
```

#### Container Structure
```tsx
// Responsive container with proper width constraints
<div className="relative w-full max-w-full md:max-w-sm">
  {/* Search icon and input */}
</div>

// Alternative responsive patterns
className="relative w-full max-w-full md:max-w-sm"  // Standard
className="flex-1 max-w-sm"                        // Flexible width
className="w-full sm:w-[300px]"                    // Fixed width on larger screens
className="w-full max-w-full md:max-w-xs"          // Extra small width
className="w-full max-w-full md:max-w-md"          // Large width for complex searches
```

#### Search Icon Positioning
```tsx
// Standard positioning
<Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />

// Alternative positioning for different input heights
<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
```

#### Input Styling
```tsx
// Standard styling with focus states
className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"

// Key styling elements:
// - pl-8: Left padding to avoid icon overlap
// - border-0: Remove default borders
// - border-b-2: Only show bottom border
// - border-muted-foreground/50: Muted gray bottom border
// - focus:border-primary: Green borders on focus
// - focus:border-2: Set border thickness
// - focus:border-2: Set border thickness
// - focus:ring-2 focus:ring-primary/20: Subtle green ring
// - transition-colors duration-200: Smooth color transitions
```

#### Visual Behavior
1. **Default State**: Only bottom border visible in muted gray
2. **Focus State**: All borders appear in green with subtle ring
3. **Responsive**: Full width on mobile, max-width on larger screens
4. **Accessibility**: Proper focus indicators and keyboard navigation

#### Layout Integration
```tsx
// Common layout patterns
<div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
  <div className="flex-1">
    {/* Search bar */}
  </div>
  <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
    {/* Action buttons */}
  </div>
</div>
```

#### Best Practices
1. **Consistent Positioning**: Always use absolute positioning for search icon
2. **Proper Spacing**: Use `pl-8` to prevent text overlap with icon
3. **Responsive Design**: Adapt width based on screen size
4. **Focus States**: Ensure proper focus indicators for accessibility
5. **Smooth Transitions**: Use `transition-all duration-200` for smooth state changes
6. **Color Consistency**: Use primary green color for focus states
7. **Icon Sizing**: Standard 16x16px (h-4 w-4) for search icons
8. **Muted Colors**: Use `text-muted-foreground` for icons and borders

### Action Buttons
```tsx
// Primary Action
<Button>Primary Action</Button>

// Secondary Action
<Button variant="outline">Secondary Action</Button>

// Icon Button
<Button variant="ghost" size="icon">
  <Icon className="h-4 w-4" />
</Button>
```

## Spacing Guidelines

### Page Layout Pattern
Every page should follow this consistent layout structure with responsive spacing:

```tsx
// Layout component (e.g., property-management/layout.tsx)
<div className="h-full w-full">
  <div className="mx-auto max-w-full px-8 sm:px-10 lg:px-14">
    {children}
  </div>
</div>

// Page component (e.g., property-management/page.tsx)
<div className="py-10">
  <div className="space-y-6">
    {/* Content */}
  </div>
</div>
```

Key Implementation Points:
1. Layout Component:
   - Uses responsive padding: `px-8 sm:px-10 lg:px-14` for generous spacing
   - Mobile: 32px padding (generous content space)
   - Small screens: 40px padding (balanced spacing)
   - Large screens: 56px padding (excellent visual breathing room)
   - `max-w-full` ensures full width utilization
   - `mx-auto` centers content horizontally

2. Page Component:
   - Uses `py-10` for generous vertical spacing (40px top/bottom)
   - Wraps content in `space-y-6` for consistent vertical rhythm
   - No additional horizontal padding (provided by layout)

3. Content Structure:
   - Header section should be first child
   - Stats/summary cards should follow header
   - Main content (tables, forms, etc.) should be last

4. Responsive Benefits:
   - **Mobile-first**: 16px padding maximizes screen real estate on small devices
   - **Progressive enhancement**: Padding scales up with screen size
   - **Optimal spacing**: Each breakpoint provides appropriate visual breathing room
   - **Consistent rhythm**: Maintains design consistency across all screen sizes

This responsive pattern is implemented across all major sections including:
- Property Management
- Tenant Management
- Worker Management
- Shift Management

## Detailed Page Structure Templates

### Property Management Page Structure
```tsx
// Layout: src/app/workspace/property-management/layout.tsx
export default function PropertyManagementLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full w-full">
      <div className="mx-auto max-w-full px-8 sm:px-10 lg:px-14">
        {children}
      </div>
    </div>
  );
}

// Page: src/app/workspace/property-management/page.tsx
export default function PropertiesPage() {
  return (
    <div className="py-10">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage your property portfolio</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Active Properties</div>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProperties}</div>
              <p className="text-xs text-muted-foreground">Total active properties in the system</p>
            </CardContent>
          </Card>
          {/* Additional stat cards... */}
        </div>

        {/* Main Content Section */}
        <Card className="shadow-lg">
          <CardHeader>
            <div className="text-lg font-semibold">Properties List</div>
            <p className="text-sm text-muted-foreground">A list of all properties in your portfolio</p>
          </CardHeader>
          
          {/* Search and Filters */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <SearchBar
                  placeholder="Search properties..."
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              </div>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto">
                      <Building className="h-4 w-4 mr-2" />
                      Add Property
                    </Button>
                  </DialogTrigger>
                  {/* Dialog content... */}
                </Dialog>
              </div>
            </div>
          </div>
          
          {/* DataTable or Content */}
          <CardContent className="p-4">
            {/* Table or list content */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

### Tenant Management Page Structure
```tsx
// Layout: Same as Property Management
// Page: src/app/workspace/property-management/tenants/page.tsx
export default function TenantManagement() {
  return (
    <div className="py-10">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Tenant Management</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage and monitor tenant information
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium">Total Tenants</div>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredTenants.length}</div>
              <p className="text-xs text-muted-foreground">Active and pending tenants</p>
            </CardContent>
          </Card>
          {/* Additional stat cards... */}
        </div>

        {/* Main Content Section */}
        <Card className="shadow-lg">
          <CardHeader>
            <div className="text-lg font-semibold">Tenants List</div>
            <p className="text-sm text-muted-foreground">View and manage all tenants</p>
          </CardHeader>
          <CardContent className="p-4">
            {/* Search and Filter */}
            <div className="px-6 pb-6">
              <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 mb-4">
                <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
                  <div className="relative w-full max-w-full md:max-w-sm">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search tenants..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-8 border-0 border-b-2 border-muted-foreground/50 focus:border-primary focus:border-2 focus:rounded-md focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto">
                      <UserPlus className="h-4 w-4 mr-1" />
                      Add Tenant
                    </Button>
                  </DialogTrigger>
                  {/* Dialog content... */}
                </Dialog>
              </div>
            </div>
            
            {/* DataTable Component */}
            <DataTable
              data={filteredTenants}
              columns={columns}
              pageSize={10}
              searchKey="name"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

### Key Structural Elements

#### 1. Layout Component Structure
```tsx
// Always use this pattern for section layouts
<div className="h-full w-full">
  <div className="mx-auto max-w-full px-8 sm:px-10 lg:px-14">
    {children}
  </div>
</div>
```

#### 2. Page Component Structure
```tsx
// Always use this pattern for page components
<div className="py-10">
  <div className="space-y-6">
    {/* Header Section */}
    {/* Stats Cards */}
    {/* Main Content Section */}
  </div>
</div>
```

#### 3. Header Section Pattern
```tsx
<div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
  <div>
    <h1 className="text-2xl font-bold tracking-tight">Page Title</h1>
    <p className="text-sm text-muted-foreground mt-1">Page description</p>
  </div>
</div>
```

#### 4. Stats Cards Pattern
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  <Card className="shadow-lg">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="text-sm font-medium">Card Title</div>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">Description</p>
    </CardContent>
  </Card>
</div>
```

#### 5. Main Content Section Pattern
```tsx
<Card className="shadow-lg">
  <CardHeader>
    <div className="text-lg font-semibold">Section Title</div>
    <p className="text-sm text-muted-foreground">Section description</p>
  </CardHeader>
  <CardContent className="p-4">
    {/* Search and Filter */}
    <div className="px-6 pb-6">
      {/* Search content */}
    </div>
    {/* Main content (table, list, etc.) */}
  </CardContent>
</Card>
```

#### 6. Search Section Pattern
```tsx
<div className="px-6 pb-6">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
    <div className="flex-1">
      {/* Search input */}
    </div>
    <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
      {/* Action buttons */}
    </div>
  </div>
</div>
```

### Common Spacing Classes
- Page container: `space-y-6`
- Card content: `space-y-4`
- Form fields: `space-y-6`
- Grid gaps: `gap-4`
- Section spacing: `space-y-6`

### Content Margins
- **Responsive horizontal margins**: `px-8 sm:px-10 lg:px-14`
  - Mobile: 32px (generous content space)
  - Small screens: 40px (balanced spacing)
  - Large screens: 56px (excellent visual breathing room)
- **Vertical spacing**: `py-10` (40px) for consistent top/bottom margins
- **Auto centering**: `mx-auto` for horizontal centering

### Container Width
- Use `max-w-full` for full width utilization
- Use `max-w-sm` for search inputs
- Use `max-w-md` for forms
- Use `max-w-lg` for larger content areas

### Responsive Spacing Best Practices

#### Breakpoint-Specific Spacing
```tsx
// Responsive padding patterns
className="px-4 sm:px-6 lg:px-8"     // Standard page padding
className="py-4 sm:py-6 lg:py-8"     // Responsive vertical padding
className="p-4 sm:p-6 lg:p-8"        // Responsive all-around padding

// Responsive margins
className="mx-4 sm:mx-6 lg:mx-8"     // Responsive horizontal margins
className="my-4 sm:my-6 lg:my-8"     // Responsive vertical margins
```

#### Spacing Guidelines by Screen Size
- **Mobile (< 640px)**: 16px spacing (maximizes content space)
- **Small screens (≥ 640px)**: 24px spacing (balanced spacing)
- **Large screens (≥ 1024px)**: 32px spacing (better visual breathing room)

#### When to Use Responsive vs Fixed Spacing
- **Use responsive spacing** for:
  - Page containers and layouts
  - Main content areas
  - Navigation elements
  - Form containers

- **Use fixed spacing** for:
  - Component internals (buttons, inputs)
  - Card content
  - Form fields
  - Icon spacing

## Typography

### Font Family
- The primary font family is **Work Sans**, with a fallback to system fonts.

### Headings
- Page title: `text-2xl font-bold tracking-tight`
- Section title: `text-lg font-semibold`
- Card title: `text-2xl font-semibold leading-none tracking-tight`

### Text
- Description: `text-sm text-muted-foreground`
- Card value: `text-2xl font-bold`
- Card description: `text-xs text-muted-foreground`

## Icons

### Icon Sizes
- Header icons: `h-4 w-4`
- Button icons: `h-4 w-4`
- Table icons: `h-4 w-4`
- Profile icons: `h-5 w-5`

## Colors

### Status Colors
- Success/Active: `bg-green-500/10 text-green-500`
- Warning/Pending: `bg-yellow-500/10 text-yellow-500`
- Error/Destructive: `bg-red-500/10 text-red-500`
- Inactive: `bg-gray-500/10 text-gray-500`

### Text Colors
- Primary text: Default
- Secondary text: `text-muted-foreground`
- Disabled text: `text-muted-foreground`

## Best Practices

1. **Consistent Layout**
   - Always use the standard page container structure
   - Maintain consistent header section with title, description, and action
   - Use cards for content sections

2. **Form Handling**
   - Use react-hook-form for all forms
   - Implement proper form validation
   - Use consistent form field structure

3. **Data Tables**
   - Use TanStack Table for all data tables
   - Implement consistent column definitions
   - Include proper action menus

4. **Status Indicators**
   - Use badges for status display
   - Maintain consistent color coding
   - Include appropriate icons

5. **Navigation**
   - Use breadcrumbs for hierarchical navigation
   - Maintain consistent button placement
   - Use appropriate button variants

6. **Responsive Design**
   - Use grid layouts for responsive cards
   - Implement proper spacing on mobile
   - Use appropriate container widths

7. **Accessibility**
   - Include proper ARIA labels
   - Maintain keyboard navigation
   - Use semantic HTML elements

8. **Performance**
   - Implement proper loading states
   - Use pagination for large datasets
   - Optimize form submissions

This style guide should be followed for all new pages and components to maintain consistency across the application. 