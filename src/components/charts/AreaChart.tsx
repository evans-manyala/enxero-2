import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { AreaChartProps } from '@/types/ui/charts';

export const AreaChart: React.FC<AreaChartProps> = ({
  data,
  height = 400,
  width = '100%',
  lineWidth = 2,
  showSymbol = true,
  lineColor = '#8884d8',
  areaColor = 'rgba(136, 132, 216, 0.2)',
  gridColor = '#e0e0e0',
  textColor = '#666',
  xAxisLabel,
  yAxisLabel,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  opacity = 0.6,
  smooth = true,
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
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          confine: true,
          textStyle: {
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontSize: 12,
            fontWeight: 400
          }
        },
        grid: {
          show: showGrid,
          borderColor: gridColor,
          containLabel: true,
          left: '5%',
          right: '5%',
          top: '10%',
          bottom: '15%'
        },
        xAxis: {
          type: 'category',
          data: data.map(item => item.name),
          name: xAxisLabel,
          nameLocation: 'middle',
          nameGap: 45,
          nameTextStyle: {
            color: textColor,
            fontSize: 12,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 500,
            padding: [10, 0, 0, 0]
          },
          axisLabel: {
            color: textColor,
            fontSize: 11,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 400,
            interval: 0,
            rotate: 90,
            margin: 15
          },
          axisTick: {
            alignWithLabel: true
          }
        },
        yAxis: {
          type: 'value',
          name: yAxisLabel,
          nameLocation: 'middle',
          nameGap: 35,
          nameTextStyle: {
            color: textColor,
            fontSize: 12,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 500,
            padding: [0, 0, 0, 0]
          },
          axisLabel: {
            color: textColor,
            fontSize: 11,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 400,
            margin: 15
          },
          splitLine: {
            show: showGrid,
            lineStyle: {
              color: gridColor,
              type: 'dashed'
            }
          }
        },
        series: [{
          data: data.map(item => item.value),
          type: 'line',
          symbol: showSymbol ? 'circle' : 'none',
          symbolSize: 6,
          lineStyle: {
            width: lineWidth,
            type: 'solid',
            color: lineColor
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: areaColor },
              { offset: 1, color: 'rgba(255, 255, 255, 0)' }
            ]),
            opacity
          },
          smooth,
          label: {
            show: true,
            position: 'top',
            fontSize: 11,
            color: textColor,
            fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            fontWeight: 500
          }
        }]
      };

      // Set chart options
      chartInstance.current.setOption(option);

      // Add event listeners
      if (onClick) {
        chartInstance.current.on('click', onClick);
      }
      if (onMouseEnter) {
        chartInstance.current.on('mouseover', onMouseEnter);
      }
      if (onMouseLeave) {
        chartInstance.current.on('mouseout', onMouseLeave);
      }
    }

    // Cleanup
    return () => {
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
    };
  }, [data, height, width, lineWidth, showSymbol, lineColor, areaColor, gridColor, textColor, 
      xAxisLabel, yAxisLabel, showGrid, showLegend, showTooltip, opacity, smooth, 
      animationDuration, onClick, onMouseEnter, onMouseLeave]);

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
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 500 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 800 }
];

<AreaChart
  data={data}
  lineColor="#4CAF50"
  areaColor="rgba(76, 175, 80, 0.2)"
  xAxisLabel="Months"
  yAxisLabel="Values"
  height={400}
  showGrid={true}
  showLegend={true}
  showTooltip={true}
  smooth={true}
  opacity={0.6}
  onClick={(params) => console.log('Area clicked:', params)}
/>
*/ 