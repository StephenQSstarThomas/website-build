import { create } from 'zustand';
import { 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges, 
  NodeChange, 
  EdgeChange,
  Connection
} from '@xyflow/react';
import { CanvasState, CustomNode, CustomEdge } from '../types';

interface CanvasStore extends CanvasState {
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: CustomNode) => void;
  updateNode: (nodeId: string, updates: Partial<CustomNode>) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (edge: CustomEdge) => void;
  deleteEdge: (edgeId: string) => void;
  setSelectedNodes: (nodeIds: string[]) => void;
  setSelectedEdges: (edgeIds: string[]) => void;
  setCanvasMode: (mode: 'edit' | 'view' | 'generate') => void;
  updateZoom: (zoom: number) => void;
  updatePan: (position: { x: number; y: number }) => void;
  bulkUpdateNodes: (updates: { nodeId: string; updates: Partial<CustomNode> }[]) => void;
  resetCanvas: () => void;
  getCanvasState: () => CanvasState;
}

const initialState: CanvasState = {
  nodes: [],
  edges: [],
  selectedNodes: [],
  selectedEdges: [],
  canvasMode: 'edit',
  zoomLevel: 1,
  panPosition: { x: 0, y: 0 }
};

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  ...initialState,

  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes as any) as CustomNode[]
    });
  },

  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges)
    });
  },

  onConnect: (connection) => {
    set({
      edges: addEdge(connection, get().edges)
    });
  },

  addNode: (node) => {
    set((state) => ({
      nodes: [...state.nodes, node]
    }));
  },

  updateNode: (nodeId, updates) => {
    set((state) => ({
      nodes: state.nodes.map(node => 
        node.id === nodeId ? { ...node, ...updates } : node
      )
    }));
  },

  deleteNode: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter(node => node.id !== nodeId),
      edges: state.edges.filter(edge => 
        edge.source !== nodeId && edge.target !== nodeId
      )
    }));
  },

  addEdge: (edge) => {
    set((state) => ({
      edges: [...state.edges, edge]
    }));
  },

  deleteEdge: (edgeId) => {
    set((state) => ({
      edges: state.edges.filter(edge => edge.id !== edgeId)
    }));
  },

  setSelectedNodes: (nodeIds) => {
    set({ selectedNodes: nodeIds });
  },

  setSelectedEdges: (edgeIds) => {
    set({ selectedEdges: edgeIds });
  },

  setCanvasMode: (mode) => {
    set({ canvasMode: mode });
  },

  updateZoom: (zoom) => {
    set({ zoomLevel: zoom });
  },

  updatePan: (position) => {
    set({ panPosition: position });
  },

  bulkUpdateNodes: (updates) => {
    set((state) => ({
      nodes: state.nodes.map(node => {
        const update = updates.find(u => u.nodeId === node.id);
        return update ? { ...node, ...update.updates } : node;
      })
    }));
  },

  resetCanvas: () => {
    set(initialState);
  },

  getCanvasState: () => {
    const state = get();
    return {
      nodes: state.nodes,
      edges: state.edges,
      selectedNodes: state.selectedNodes,
      selectedEdges: state.selectedEdges,
      canvasMode: state.canvasMode,
      zoomLevel: state.zoomLevel,
      panPosition: state.panPosition
    };
  }
}));