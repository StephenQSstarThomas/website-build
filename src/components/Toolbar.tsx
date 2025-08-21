import React, { useRef } from 'react';
import { 
  Upload, 
  FileJson, 
  Globe, 
  RotateCcw, 
  Layout,
  Grid,
  Circle,
  Play
} from 'lucide-react';
import { useCanvasStore } from '../store/canvasStore';
import { downloadJSON, downloadHTML, importFromJSON } from '../utils/exportUtils';
import { applyLayout, arrangeNodesInGrid, arrangeNodesInCircle } from '../utils/layoutUtils';
import { loadDemoData } from '../utils/demoData';

export function Toolbar() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    getCanvasState,
    resetCanvas,
    nodes,
    edges,
    bulkUpdateNodes
  } = useCanvasStore();

  const handleExportJSON = () => {
    downloadJSON(getCanvasState());
  };

  const handleExportHTML = () => {
    downloadHTML(getCanvasState());
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const result = importFromJSON(content);
      
      if (result.success && result.data) {
        const { nodes: importedNodes, edges: importedEdges, ...otherState } = result.data;
        
        resetCanvas();
        
        importedNodes.forEach(node => {
          useCanvasStore.getState().addNode(node);
        });
        
        importedEdges.forEach(edge => {
          useCanvasStore.getState().addEdge(edge);
        });
        
        useCanvasStore.setState(otherState);
      } else {
        alert(`Import failed: ${result.error}`);
      }
    };
    reader.readAsText(file);
    
    event.target.value = '';
  };

  const handleAutoLayout = async () => {
    if (nodes.length === 0) return;
    
    try {
      const layoutResult = await applyLayout(nodes, edges, {
        algorithm: 'layered',
        direction: 'RIGHT'
      });
      
      bulkUpdateNodes(
        layoutResult.nodes.map(node => ({
          nodeId: node.id,
          updates: { position: node.position }
        }))
      );
    } catch (error) {
      console.error('Layout failed:', error);
    }
  };

  const handleGridLayout = () => {
    if (nodes.length === 0) return;
    
    const gridNodes = arrangeNodesInGrid(nodes, 3);
    bulkUpdateNodes(
      gridNodes.map(node => ({
        nodeId: node.id,
        updates: { position: node.position }
      }))
    );
  };

  const handleCircularLayout = () => {
    if (nodes.length === 0) return;
    
    const circularNodes = arrangeNodesInCircle(nodes, 200);
    bulkUpdateNodes(
      circularNodes.map(node => ({
        nodeId: node.id,
        updates: { position: node.position }
      }))
    );
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear the canvas? This cannot be undone.')) {
      resetCanvas();
    }
  };

  return (
    <>
      <div className="bg-white border-b shadow-sm px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-gray-800">
            LLM Illustration Generator
          </h1>
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
            Beta
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-1 mr-4">
            <span className="text-sm text-gray-600">Layout:</span>
            <button
              onClick={handleAutoLayout}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Auto Layout"
            >
              <Layout className="w-4 h-4" />
            </button>
            <button
              onClick={handleGridLayout}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Grid Layout"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={handleCircularLayout}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Circular Layout"
            >
              <Circle className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-1 mr-4">
            <span className="text-sm text-gray-600">Export:</span>
            <button
              onClick={handleExportJSON}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Export as JSON"
            >
              <FileJson className="w-4 h-4" />
            </button>
            <button
              onClick={handleExportHTML}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Export as HTML"
            >
              <Globe className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={loadDemoData}
              className="px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"
              title="Load Demo Data"
            >
              <Play className="w-4 h-4" />
              Demo
            </button>
            <button
              onClick={handleImport}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              title="Import JSON"
            >
              <Upload className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
              title="Clear Canvas"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
    </>
  );
}