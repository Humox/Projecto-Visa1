import { Building2, Compass, Layers, Pipette, Wrench } from 'lucide-react';
import type { ServiceItem } from '../types';

interface ServiceIconProps {
  icon: ServiceItem['icon'];
  className?: string;
}

export function ServiceIcon({ icon, className = 'w-6 h-6' }: ServiceIconProps) {
  switch (icon) {
    case 'foundation':
      return <Building2 className={className} aria-hidden="true" />;
    case 'architecture':
      return <Compass className={className} aria-hidden="true" />;
    case 'plumbing':
      return <Pipette className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'precision_manufacturing':
      return <Wrench className={className} aria-hidden="true" />;
  }
}
