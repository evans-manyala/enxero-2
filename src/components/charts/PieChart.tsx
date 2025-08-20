import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { PieChartProps, PieChartData } from '@/types/ui/charts';

export const PieChart: React.FC<PieChartProps> = ({
  data,
  height = 400,
  width = '100%',
  radius = '50%',
  innerRadius = '0%',
  colors = [
    '#8884d8',
    '#82ca9d',
    '#ffc658',
    '#ff8042',
    '#0088fe',
    '#00c49f',
    '#ffbb28',
    '#ff8042'
  ],
  textColor = '#666',
  fontFamily = 'Arial',
  showLabels = true,
  labelPosition = 'outside',
  showLegend = true,
  legendPosition = 'bottom',
  showTooltip = true,
  animationDuration = 1000,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const resizeTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (chartRef.current) {
      // Initialize chart
      chartInstance.current = echarts.init(chartRef.current);

      // Set chart options
      const option: EChartsOption = {
        animationDuration,
        animationEasing: 'cubicInOut',
        animationThreshold: 2000,
        renderer: 'canvas',
        textStyle: {
          fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
          fontWeight: 400
        },
        tooltip: {
          show: showTooltip,
          trigger: 'item',
          confine: true,
          textStyle: {
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontSize: 12,
            fontWeight: 400
          }
        },
        legend: {
          show: showLegend,
          orient: 'horizontal',
          bottom: 0,
          textStyle: {
            color: textColor,
            fontSize: 11,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 400
          }
        },
        series: [{
          type: 'pie',
          radius: radius,
          center: ['50%', '50%'],
          data: data.map((item, index) => ({
            name: item.name,
            value: item.value,
            itemStyle: {
              color: colors[index % colors.length]
            }
          })),
          label: {
            show: showLabels,
            position: labelPosition,
            color: textColor,
            fontSize: 11,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 500,
            formatter: '{b}: {c} ({d}%)'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 12,
              fontWeight: 500
            }
          }
        }]
      };

      // Set chart options
      chartInstance.current.setOption(option);

      // Add event listeners
      if (onClick) {
        chartInstance.current.on('click', (params) => onClick(params.data as PieChartData));
      }
      if (onMouseEnter) {
        chartInstance.current.on('mouseover', (params) => onMouseEnter(params.data as PieChartData));
      }
      if (onMouseLeave) {
        chartInstance.current.on('mouseout', (params) => onMouseLeave(params.data as PieChartData));
      }
    }

    // Cleanup
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
    };
  }, [data, height, width, radius, innerRadius, colors, textColor, 
      showLabels, labelPosition, showLegend, legendPosition, showTooltip, 
      animationDuration, onClick, onMouseEnter, onMouseLeave, fontFamily]);

  // Handle resize with debounce
  useEffect(() => {
    const handleResize = () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      resizeTimeoutRef.current = setTimeout(() => {
        if (chartInstance.current) {
          chartInstance.current.resize({
            animation: {
              duration: 300,
              easing: 'cubicInOut'
            }
          });
        }
      }, 50); // 50ms debounce
    };

    // Create ResizeObserver to watch for container size changes
    const resizeObserver = new ResizeObserver(handleResize);
    if (chartRef.current) {
      resizeObserver.observe(chartRef.current);
    }

    // Also listen for window resize
    window.addEventListener('resize', handleResize);

    return () => {
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div 
      ref={chartRef} 
      style={{ 
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        position: 'relative',
        transition: 'all 0.3s ease-in-out'
      }} 
    />
  );
};

// Example usage:
/*
const data = [
  { name: 'Category A', value: 400 },
  { name: 'Category B', value: 300 },
  { name: 'Category C', value: 300 },
  { name: 'Category D', value: 200 }
];

<PieChart
  data={data}
  height={400}
  showLabels={true}
  labelPosition="outside"
  showLegend={true}
  legendPosition="bottom"
  showTooltip={true}
  onClick={(params) => console.log('Pie clicked:', params)}
/>
*/ 