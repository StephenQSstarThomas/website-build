import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { GroupNodeData } from '../../types';

export function GroupNode({ data, selected }: NodeProps) {
  const {
    label = 'Group',
    backgroundColor = '#f3f4f6',
    borderColor = '#d1d5db',
    borderWidth = 2,
    padding = 16
  } = data as GroupNodeData;

  return (
    <div 
      className={`
        min-w-48 min-h-32 rounded-lg shadow-sm border-dashed relative
        ${selected ? 'ring-2 ring-blue-500' : ''}
        transition-all duration-200 hover:shadow-md
      `}
      style={{
        backgroundColor,
        borderColor,
        borderWidth: `${borderWidth}px`,
        padding: `${padding}px`
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left}
        style={{ top: '20px' }}
      />
      
      <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-sm font-medium text-gray-700 shadow-sm">
        {label}
      </div>
      
      <div className="mt-6 text-center text-gray-400 text-sm">
        Drop child nodes here
      </div>
      
      <Handle 
        type="source" 
        position={Position.Right}
        style={{ top: '20px' }}
      />
    </div>
  );
}