import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { EChartsOption } from 'echarts';
import { BarChartProps } from '@/types/ui/charts';

export const BarChart: React.FC<BarChartProps> = ({
  data,
  height = 400,
  width = '100%',
  barColor = '#8884d8',
  gridColor = '#e0e0e0',
  textColor = '#333',
  xAxisLabel,
  yAxisLabel,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  xAxisRotation = 0,
  yAxisTickCount = 0,
  animationDuration = 1000,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      // Initialize chart
      chartInstance.current = echarts.init(chartRef.current);

      const resizeObserver = new ResizeObserver(() => {
        if (chartInstance.current && chartRef.current) {
          const containerWidth = chartRef.current.offsetWidth;
          const numberOfBars = data.length;
          // Simple calculation for bar width and gap based on container width and number of bars
          const calculatedBarWidth = numberOfBars > 0 ? Math.max(10, containerWidth / (numberOfBars * 1.5)) : 20; // Ensure min width
          const calculatedBarGap = numberOfBars > 1 ? `${Math.max(10, (containerWidth - (calculatedBarWidth * numberOfBars)) / (numberOfBars - 1))}px` : '0%';

          const updatedOption: EChartsOption = {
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
                type: 'shadow'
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
              nameGap: 35,
              nameTextStyle: {
                color: textColor,
                fontSize: 12,
                padding: [10, 0, 0, 0],
                fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                fontWeight: 500
              },
              axisLabel: {
                color: textColor,
                fontSize: 11,
                fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                interval: 0,
                rotate: xAxisRotation,
                margin: 15,
                fontWeight: 400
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
                padding: [0, 0, 0, 0],
                fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                fontWeight: 500
              },
              axisLabel: {
                color: textColor,
                fontSize: 11,
                fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                margin: 15,
                fontWeight: 400
              },
              splitLine: {
                show: showGrid,
                lineStyle: {
                  color: gridColor,
                  type: 'dashed'
                }
              },
              splitNumber: yAxisTickCount || undefined
            },
            series: [
              {
                name: 'Value',
                type: 'bar',
                data: data.map(item => item.value),
                color: barColor,
                barWidth: calculatedBarWidth,
                barGap: calculatedBarGap,
                itemStyle: {
                  borderRadius: [4, 4, 0, 0]
                },
                label: {
                  show: true,
                  position: 'top',
                  fontSize: 11,
                  fontFamily: 'Work Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                  color: textColor,
                  fontWeight: 500
                }
              }
            ]
          };

          chartInstance.current.setOption(updatedOption);
          chartInstance.current.resize();
        }
      });

      resizeObserver.observe(chartRef.current);

      return () => {
        if (chartInstance.current) {
          chartInstance.current.dispose();
        }
        resizeObserver.disconnect();
      };
    }
  }, [data, height, width, barColor, gridColor, textColor, 
      xAxisLabel, yAxisLabel, showGrid, showLegend, showTooltip, 
      xAxisRotation, yAxisTickCount, animationDuration]);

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
];

<BarChart
  data={data}
  barColor="#4CAF50"
  xAxisLabel="Months"
  yAxisLabel="Values"
  height={400}
  showGrid={true}
  showLegend={true}
  showTooltip={true}
  onClick={(params) => console.log('Bar clicked:', params)}
/>
*/ 