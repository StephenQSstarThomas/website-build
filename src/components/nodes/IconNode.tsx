import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import * as LucideIcons from 'lucide-react';
import { IconNodeData } from '../../types';

export function IconNode({ data, selected }: NodeProps) {
  const {
    iconName,
    library = 'lucide',
    sourceUrl,
    size = 24,
    color = '#000000'
  } = data as IconNodeData;

  const renderIcon = () => {
    if (library === 'lucide') {
      const IconComponent = (LucideIcons as any)[iconName];
      if (IconComponent) {
        return <IconComponent size={size} color={color} />;
      }
      return <LucideIcons.HelpCircle size={size} color={color} />;
    }
    
    if (library === 'custom' && sourceUrl) {
      return (
        <img 
          src={sourceUrl} 
          alt={iconName} 
          style={{ width: size, height: size }}
          className="object-contain"
        />
      );
    }
    
    return <LucideIcons.HelpCircle size={size} color={color} />;
  };

  return (
    <div className={`
      p-3 bg-white border-2 rounded-md shadow-sm
      ${selected ? 'border-blue-500' : 'border-gray-300'}
      hover:shadow-md transition-shadow flex items-center justify-center
    `}>
      <Handle type="target" position={Position.Left} />
      
      <div className="flex items-center justify-center">
        {renderIcon()}
      </div>
      
      <Handle type="source" position={Position.Right} />
    </div>
  );
}