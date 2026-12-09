import React from 'react';
import {
  ArrowLeftRight,
  BarChart3,
  FileSpreadsheet,
  Printer,
  ScanBarcode,
  ScanText,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { FeatureItem } from '../data/landingContent';

interface FeatureIconProps {
  iconKey: FeatureItem['iconKey'];
  className?: string;
}

export const FeatureIcon: React.FC<FeatureIconProps> = ({
  iconKey,
  className = 'h-5 w-5',
}) => {
  switch (iconKey) {
    case 'currency':
      return <ArrowLeftRight className={className} aria-hidden="true" />;
    case 'profit':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'pos':
      return <ScanBarcode className={className} aria-hidden="true" />;
    case 'print':
      return <Printer className={className} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'ocr':
      return <ScanText className={className} aria-hidden="true" />;
    case 'roles':
      return <UserCheck className={className} aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
  }
};
