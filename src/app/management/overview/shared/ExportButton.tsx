"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/unified';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  FileJson,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface ExportFormat {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  extension: string;
}

interface ExportButtonProps {
  onExport: (format: string) => Promise<void>;
  formats?: ExportFormat[];
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const defaultFormats: ExportFormat[] = [
  {
    label: 'CSV',
    value: 'csv',
    icon: FileSpreadsheet,
    extension: '.csv'
  },
  {
    label: 'JSON',
    value: 'json',
    icon: FileJson,
    extension: '.json'
  },
  {
    label: 'PDF',
    value: 'pdf',
    icon: FileText,
    extension: '.pdf'
  }
];

export function ExportButton({
  onExport,
  formats = defaultFormats,
  disabled = false,
  className,
  children
}: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleExport = async (format: string) => {
    setIsExporting(true);
    setExportStatus('idle');
    
    try {
      await onExport(format);
      setExportStatus('success');
      
      // Reset success status after 2 seconds
      setTimeout(() => {
        setExportStatus('idle');
      }, 2000);
    } catch (error) {
      setExportStatus('error');
      console.error('Export failed:', error);
      
      // Reset error status after 3 seconds
      setTimeout(() => {
        setExportStatus('idle');
      }, 3000);
    } finally {
      setIsExporting(false);
    }
  };

  const getButtonContent = () => {
    if (isExporting) {
      return (
        <>
          <Download className="h-4 w-4 mr-2 animate-pulse" />
          Exporting...
        </>
      );
    }

    if (exportStatus === 'success') {
      return (
        <>
          <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
          Exported!
        </>
      );
    }

    if (exportStatus === 'error') {
      return (
        <>
          <AlertCircle className="h-4 w-4 mr-2 text-red-500" />
          Export Failed
        </>
      );
    }

    return children || (
      <>
        <Download className="h-4 w-4 mr-2" />
        Export
      </>
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          disabled={disabled || isExporting}
          className={className}
        >
          {getButtonContent()}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {formats.map((format) => {
          const Icon = format.icon;
          return (
            <DropdownMenuItem
              key={format.value}
              onClick={() => handleExport(format.value)}
              disabled={isExporting}
              className="flex items-center"
            >
              <Icon className="h-4 w-4 mr-2" />
              {format.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
