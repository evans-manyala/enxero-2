'use client';

import { Responsive, WidthProvider } from "react-grid-layout";
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

interface LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface ResponsiveGridProps {
  layouts: {
    lg: LayoutItem[];
  };
  breakpoints: { [key: string]: number };
  cols: { [key: string]: number };
  rowHeight: number;
  isDraggable: boolean;
  isResizable: boolean;
  onLayoutChange: (layout: LayoutItem[]) => void;
  children: React.ReactNode;
}

export default function ResponsiveGrid({
  layouts,
  breakpoints,
  cols,
  rowHeight,
  isDraggable,
  isResizable,
  onLayoutChange,
  children
}: ResponsiveGridProps) {
  return (
    <ResponsiveGridLayout
      className="layout"
      layouts={layouts}
      breakpoints={breakpoints}
      cols={cols}
      rowHeight={rowHeight}
      isDraggable={isDraggable}
      isResizable={isResizable}
      onLayoutChange={onLayoutChange}
    >
      {children}
    </ResponsiveGridLayout>
  );
} 