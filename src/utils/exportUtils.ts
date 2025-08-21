import { CanvasState } from '../types';

export interface ExportOptions {
  includeMetadata?: boolean;
  compress?: boolean;
}

export interface ImportResult {
  success: boolean;
  data?: CanvasState;
  error?: string;
}

export function exportToJSON(canvasState: CanvasState, options: ExportOptions = {}): string {
  const exportData = {
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    ...(options.includeMetadata && {
      metadata: {
        nodeCount: canvasState.nodes.length,
        edgeCount: canvasState.edges.length,
        nodeTypes: Array.from(new Set(canvasState.nodes.map(n => n.type)))
      }
    }),
    canvas: {
      nodes: canvasState.nodes,
      edges: canvasState.edges,
      canvasMode: canvasState.canvasMode,
      zoomLevel: canvasState.zoomLevel,
      panPosition: canvasState.panPosition
    }
  };

  const jsonString = JSON.stringify(exportData, null, options.compress ? 0 : 2);
  return jsonString;
}

export function downloadJSON(canvasState: CanvasState, filename: string = 'illustration.json') {
  const jsonData = exportToJSON(canvasState, { includeMetadata: true });
  const blob = new Blob([jsonData], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importFromJSON(jsonString: string): ImportResult {
  try {
    const data = JSON.parse(jsonString);
    
    if (!data.canvas) {
      return {
        success: false,
        error: 'Invalid file format: missing canvas data'
      };
    }

    const canvasState: CanvasState = {
      nodes: data.canvas.nodes || [],
      edges: data.canvas.edges || [],
      selectedNodes: [],
      selectedEdges: [],
      canvasMode: data.canvas.canvasMode || 'edit',
      zoomLevel: data.canvas.zoomLevel || 1,
      panPosition: data.canvas.panPosition || { x: 0, y: 0 }
    };

    if (!Array.isArray(canvasState.nodes) || !Array.isArray(canvasState.edges)) {
      return {
        success: false,
        error: 'Invalid file format: nodes and edges must be arrays'
      };
    }

    return {
      success: true,
      data: canvasState
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to parse JSON'
    };
  }
}

export async function exportToHTML(canvasState: CanvasState): Promise<string> {
  const svgContent = await renderCanvasToSVG(canvasState);
  
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Scientific Illustration</title>
    <style>
        body {
            margin: 0;
            padding: 20px;
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
        }
        .illustration-container {
            background: white;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            padding: 20px;
            max-width: 100%;
            overflow: auto;
        }
        .illustration-title {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 20px;
            color: #333;
        }
        .illustration-svg {
            max-width: 100%;
            height: auto;
        }
        .export-info {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            color: #666;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="illustration-container">
        <div class="illustration-title">Scientific Illustration</div>
        <div class="illustration-svg">
            ${svgContent}
        </div>
        <div class="export-info">
            Exported on ${new Date().toLocaleString()} | ${canvasState.nodes.length} nodes, ${canvasState.edges.length} connections
        </div>
    </div>
</body>
</html>`;

  return html;
}

export function downloadHTML(canvasState: CanvasState, filename: string = 'illustration.html') {
  exportToHTML(canvasState).then(htmlContent => {
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}

async function renderCanvasToSVG(canvasState: CanvasState): Promise<string> {
  const width = 1200;
  const height = 800;
  
  let svgContent = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`;
  
  svgContent += '<defs>';
  svgContent += '<marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">';
  svgContent += '<polygon points="0 0, 10 3.5, 0 7" fill="#666" />';
  svgContent += '</marker>';
  svgContent += '</defs>';

  svgContent += '<rect width="100%" height="100%" fill="#f9fafb"/>';

  canvasState.edges.forEach(edge => {
    const sourceNode = canvasState.nodes.find(n => n.id === edge.source);
    const targetNode = canvasState.nodes.find(n => n.id === edge.target);
    
    if (sourceNode && targetNode) {
      const x1 = sourceNode.position.x + 75;
      const y1 = sourceNode.position.y + 25;
      const x2 = targetNode.position.x + 75;
      const y2 = targetNode.position.y + 25;
      
      svgContent += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#666" stroke-width="2" marker-end="url(#arrowhead)"/>`;
    }
  });

  canvasState.nodes.forEach(node => {
    const x = node.position.x;
    const y = node.position.y;
    
    switch (node.type) {
      case 'textNode':
        const textData = node.data as any;
        svgContent += `
          <rect x="${x}" y="${y}" width="150" height="50" fill="white" stroke="#d1d5db" stroke-width="2" rx="6"/>
          <text x="${x + 75}" y="${y + 30}" text-anchor="middle" fill="${textData.color || '#000'}" font-size="${textData.fontSize || 14}">
            ${textData.text || 'Text Node'}
          </text>
        `;
        break;
        
      case 'iconNode':
        svgContent += `
          <rect x="${x}" y="${y}" width="80" height="80" fill="white" stroke="#d1d5db" stroke-width="2" rx="6"/>
          <circle cx="${x + 40}" cy="${y + 40}" r="20" fill="#e5e7eb"/>
          <text x="${x + 40}" y="${y + 45}" text-anchor="middle" font-size="12" fill="#666">Icon</text>
        `;
        break;
        
      case 'chartNode':
        svgContent += `
          <rect x="${x}" y="${y}" width="200" height="120" fill="white" stroke="#d1d5db" stroke-width="2" rx="6"/>
          <rect x="${x + 10}" y="${y + 30}" width="180" height="80" fill="#f3f4f6" stroke="#d1d5db"/>
          <text x="${x + 100}" y="${y + 20}" text-anchor="middle" font-size="14" font-weight="bold">Chart</text>
        `;
        break;
        
      case 'groupNode':
        svgContent += `
          <rect x="${x}" y="${y}" width="200" height="150" fill="#f9fafb" stroke="#d1d5db" stroke-width="2" stroke-dasharray="5,5" rx="6"/>
          <text x="${x + 10}" y="${y + 20}" font-size="12" font-weight="bold" fill="#666">${(node.data as any).label || 'Group'}</text>
        `;
        break;
        
      default:
        svgContent += `
          <rect x="${x}" y="${y}" width="120" height="60" fill="white" stroke="#d1d5db" stroke-width="2" rx="6"/>
          <text x="${x + 60}" y="${y + 35}" text-anchor="middle" font-size="12">${node.type}</text>
        `;
    }
  });

  svgContent += '</svg>';
  return svgContent;
}