import { Node, Edge } from '@xyflow/react';

export interface TextNodeData extends Record<string, unknown> {
  text: string;
  fontSize: number;
  color: string;
  fontWeight?: 'normal' | 'bold' | 'light';
  textAlign?: 'left' | 'center' | 'right';
}

export interface IconNodeData extends Record<string, unknown> {
  iconName: string;
  library: 'lucide' | 'custom';
  sourceUrl?: string;
  size?: number;
  color?: string;
}

export interface ChartNodeData extends Record<string, unknown> {
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  chartData: Record<string, any>[];
  width?: number;
  height?: number;
  title?: string;
}

export interface Model3DNodeData extends Record<string, unknown> {
  modelUrl: string;
  cameraPosition: [number, number, number];
  interactive: boolean;
  scale?: [number, number, number];
  rotation?: [number, number, number];
}

export interface GroupNodeData extends Record<string, unknown> {
  label: string;
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
  padding?: number;
}

export type CustomNodeData = 
  | TextNodeData 
  | IconNodeData 
  | ChartNodeData 
  | Model3DNodeData 
  | GroupNodeData;

export type CustomNode = Node<CustomNodeData, string>;
export type CustomEdge = Edge;

export interface CanvasState {
  nodes: CustomNode[];
  edges: CustomEdge[];
  selectedNodes: string[];
  selectedEdges: string[];
  canvasMode: 'edit' | 'view' | 'generate';
  zoomLevel: number;
  panPosition: { x: number; y: number };
}

export interface LLMAction {
  type: 'CREATE_NODE' | 'UPDATE_NODE' | 'DELETE_NODE' | 'CREATE_EDGE' | 'DELETE_EDGE' | 'APPLY_LAYOUT' | 'BULK_UPDATE';
  payload: any;
  metadata?: {
    reasoning?: string;
    confidence?: number;
  };
}

export interface ReActStep {
  thought: string;
  action: LLMAction;
  observation?: string;
  nextThought?: string;
}

export interface AgentState {
  currentStep: ReActStep | null;
  stepHistory: ReActStep[];
  isProcessing: boolean;
  lastError?: string;
}