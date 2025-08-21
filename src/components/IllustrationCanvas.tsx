import React, { useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  NodeChange,
  EdgeChange,
  Connection,
  Panel,
  ReactFlowProvider
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useCanvasStore } from '../store/canvasStore';
import { TextNode } from './nodes/TextNode';
import { IconNode } from './nodes/IconNode';
import { ChartNode } from './nodes/ChartNode';
import { Model3DNode } from './nodes/Model3DNode';
import { GroupNode } from './nodes/GroupNode';

const nodeTypes = {
  textNode: TextNode,
  iconNode: IconNode,
  chartNode: ChartNode,
  model3DNode: Model3DNode,
  groupNode: GroupNode,
};

function FlowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    canvasMode,
    zoomLevel,
    panPosition,
    updateZoom,
    updatePan
  } = useCanvasStore();

  const onNodeChange = useCallback((changes: NodeChange[]) => {
    onNodesChange(changes);
  }, [onNodesChange]);

  const onEdgeChange = useCallback((changes: EdgeChange[]) => {
    onEdgesChange(changes);
  }, [onEdgesChange]);

  const onConnectionChange = useCallback((connection: Connection) => {
    onConnect(connection);
  }, [onConnect]);

  const onMoveEnd = useCallback((event: any, viewport: any) => {
    updateZoom(viewport.zoom);
    updatePan({ x: viewport.x, y: viewport.y });
  }, [updateZoom, updatePan]);

  return (
    <div className="h-screen w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodeChange}
        onEdgesChange={onEdgeChange}
        onConnect={onConnectionChange}
        onMoveEnd={onMoveEnd}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50"
        defaultViewport={{ x: panPosition.x, y: panPosition.y, zoom: zoomLevel }}
      >
        <Background />
        <Controls />
        <MiniMap />
        <Panel position="top-left">
          <div className="bg-white p-2 rounded shadow-md">
            <span className={`text-sm font-medium ${
              canvasMode === 'edit' ? 'text-green-600' : 
              canvasMode === 'generate' ? 'text-blue-600' : 
              'text-gray-600'
            }`}>
              Mode: {canvasMode.toUpperCase()}
            </span>
          </div>
        </Panel>
        <Panel position="top-right">
          <div className="bg-white p-2 rounded shadow-md">
            <span className="text-sm text-gray-600">
              Nodes: {nodes.length} | Edges: {edges.length}
            </span>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
}

export function IllustrationCanvas() {
  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
}