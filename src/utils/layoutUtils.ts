import ELK from 'elkjs/lib/elk.bundled.js';
import { CustomNode, CustomEdge } from '../types';

const elk = new ELK();

export interface LayoutOptions {
  algorithm?: 'layered' | 'force' | 'mrtree' | 'radial' | 'disco';
  direction?: 'RIGHT' | 'LEFT' | 'UP' | 'DOWN';
  spacing?: {
    nodeNode?: number;
    edgeNode?: number;
    edgeEdge?: number;
  };
  nodeSize?: {
    width: number;
    height: number;
  };
}

const defaultLayoutOptions: LayoutOptions = {
  algorithm: 'layered',
  direction: 'RIGHT',
  spacing: {
    nodeNode: 50,
    edgeNode: 20,
    edgeEdge: 10
  },
  nodeSize: {
    width: 150,
    height: 50
  }
};

function getNodeDimensions(node: CustomNode): { width: number; height: number } {
  switch (node.type) {
    case 'textNode':
      const text = (node.data as any).text || '';
      const fontSize = (node.data as any).fontSize || 14;
      return {
        width: Math.max(100, text.length * fontSize * 0.6),
        height: Math.max(40, fontSize * 2)
      };
    case 'iconNode':
      const size = (node.data as any).size || 24;
      return {
        width: size + 24,
        height: size + 24
      };
    case 'chartNode':
      return {
        width: (node.data as any).width || 300,
        height: (node.data as any).height || 200
      };
    case 'model3DNode':
      return {
        width: 256,
        height: 192
      };
    case 'groupNode':
      return {
        width: 200,
        height: 150
      };
    default:
      return { width: 150, height: 50 };
  }
}

export async function applyLayout(
  nodes: CustomNode[],
  edges: CustomEdge[],
  options: LayoutOptions = {}
): Promise<{ nodes: CustomNode[]; edges: CustomEdge[] }> {
  const layoutOptions = { ...defaultLayoutOptions, ...options };

  const elkNodes = nodes.map(node => {
    const dimensions = getNodeDimensions(node);
    return {
      ...node,
      width: dimensions.width,
      height: dimensions.height
    };
  });

  const elkEdges = edges.map(edge => ({
    id: edge.id,
    sources: [edge.source],
    targets: [edge.target]
  }));

  const graph = {
    id: 'root',
    layoutOptions: {
      'elk.algorithm': layoutOptions.algorithm || 'layered',
      'elk.direction': layoutOptions.direction || 'RIGHT',
      'elk.spacing.nodeNode': (layoutOptions.spacing?.nodeNode || 50).toString(),
      'elk.spacing.edgeNode': (layoutOptions.spacing?.edgeNode || 20).toString(),
      'elk.spacing.edgeEdge': (layoutOptions.spacing?.edgeEdge || 10).toString(),
      'elk.layered.spacing.nodeNodeBetweenLayers': '50',
      'elk.padding': '[top=25,left=25,bottom=25,right=25]'
    },
    children: elkNodes,
    edges: elkEdges
  };

  try {
    const layoutedGraph = await elk.layout(graph);
    
    const layoutedNodes = nodes.map(node => {
      const layoutedNode = layoutedGraph.children?.find(n => n.id === node.id);
      if (layoutedNode) {
        return {
          ...node,
          position: {
            x: layoutedNode.x || 0,
            y: layoutedNode.y || 0
          }
        };
      }
      return node;
    });

    return {
      nodes: layoutedNodes,
      edges
    };
  } catch (error) {
    console.error('Layout failed:', error);
    return { nodes, edges };
  }
}

export function arrangeNodesInGrid(
  nodes: CustomNode[],
  columns: number = 3,
  spacing: { x: number; y: number } = { x: 200, y: 150 }
): CustomNode[] {
  return nodes.map((node, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    
    return {
      ...node,
      position: {
        x: col * spacing.x,
        y: row * spacing.y
      }
    };
  });
}

export function arrangeNodesInCircle(
  nodes: CustomNode[],
  radius: number = 200,
  centerX: number = 300,
  centerY: number = 300
): CustomNode[] {
  const totalNodes = nodes.length;
  const angleStep = (2 * Math.PI) / totalNodes;
  
  return nodes.map((node, index) => {
    const angle = index * angleStep;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    return {
      ...node,
      position: { x, y }
    };
  });
}