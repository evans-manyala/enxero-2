"use client";

import { Responsive, WidthProvider } from 'react-grid-layout';
import { ReactNode } from 'react';

interface Layout {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface GridLayoutWrapperProps {
  children: ReactNode;
  className?: string;
  layouts: {
    lg: Layout[];
  };
  breakpoints: {
    lg: number;
    md: number;
    sm: number;
    xs: number;
    xxs: number;
  };
  cols: {
    lg: number;
    md: number;
    sm: number;
    xs: number;
    xxs: number;
  };
  rowHeight: number;
  isDraggable: boolean;
  isResizable: boolean;
  onLayoutChange: (layout: Layout[]) => void;
  margin: [number, number];
  containerPadding: [number, number];
}

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function GridLayoutWrapper({
  children,
  ...props
}: GridLayoutWrapperProps) {
  return (
    <ResponsiveGridLayout {...props}>
      {children}
    </ResponsiveGridLayout>
  );
} 