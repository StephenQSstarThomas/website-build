import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { TextNodeData } from '../../types';

export function TextNode({ data, selected }: NodeProps) {
  const {
    text,
    fontSize = 14,
    color = '#000000',
    fontWeight = 'normal',
    textAlign = 'left'
  } = data as TextNodeData;

  return (
    <div className={`
      px-4 py-2 bg-white border-2 rounded-md shadow-sm min-w-32
      ${selected ? 'border-blue-500' : 'border-gray-300'}
      hover:shadow-md transition-shadow
    `}>
      <Handle type="target" position={Position.Left} />
      
      <div 
        className="text-node-content"
        style={{
          fontSize: `${fontSize}px`,
          color,
          fontWeight,
          textAlign,
          whiteSpace: 'pre-wrap'
        }}
      >
        {text || 'Text Node'}
      </div>
      
      <Handle type="source" position={Position.Right} />
    </div>
  );
}