import { CustomNode, CustomEdge } from '../types';

export const sampleNodes: CustomNode[] = [
  {
    id: 'text-1',
    type: 'textNode',
    position: { x: 100, y: 100 },
    data: {
      text: 'Neural Network Architecture',
      fontSize: 18,
      color: '#1f2937',
      fontWeight: 'bold',
      textAlign: 'center'
    }
  },
  {
    id: 'group-1',
    type: 'groupNode',
    position: { x: 50, y: 200 },
    data: {
      label: 'Input Layer',
      backgroundColor: '#e0f2fe',
      borderColor: '#0288d1',
      padding: 20
    }
  },
  {
    id: 'icon-1',
    type: 'iconNode',
    position: { x: 100, y: 260 },
    data: {
      iconName: 'Database',
      library: 'lucide',
      size: 32,
      color: '#0288d1'
    }
  },
  {
    id: 'text-2',
    type: 'textNode',
    position: { x: 80, y: 320 },
    data: {
      text: 'Input Data\n(784 features)',
      fontSize: 12,
      color: '#374151',
      textAlign: 'center'
    }
  },
  {
    id: 'group-2',
    type: 'groupNode',
    position: { x: 300, y: 200 },
    data: {
      label: 'Hidden Layers',
      backgroundColor: '#f3e5f5',
      borderColor: '#8e24aa',
      padding: 20
    }
  },
  {
    id: 'icon-2',
    type: 'iconNode',
    position: { x: 350, y: 260 },
    data: {
      iconName: 'Brain',
      library: 'lucide',
      size: 32,
      color: '#8e24aa'
    }
  },
  {
    id: 'text-3',
    type: 'textNode',
    position: { x: 320, y: 320 },
    data: {
      text: 'Dense Layer\n(128 neurons)',
      fontSize: 12,
      color: '#374151',
      textAlign: 'center'
    }
  },
  {
    id: 'chart-1',
    type: 'chartNode',
    position: { x: 550, y: 180 },
    data: {
      chartType: 'bar',
      title: 'Accuracy Metrics',
      width: 250,
      height: 150,
      chartData: [
        { name: 'Training', value: 0.95 },
        { name: 'Validation', value: 0.87 },
        { name: 'Test', value: 0.84 }
      ]
    }
  }
];

export const sampleEdges: CustomEdge[] = [
  {
    id: 'edge-1',
    source: 'icon-1',
    target: 'icon-2',
    type: 'default'
  },
  {
    id: 'edge-2',
    source: 'icon-2',
    target: 'chart-1',
    type: 'default'
  }
];

export const chartSamples = {
  neuralNetworkPerformance: [
    { name: 'Epoch 1', training: 0.45, validation: 0.42 },
    { name: 'Epoch 2', training: 0.67, validation: 0.62 },
    { name: 'Epoch 3', training: 0.82, validation: 0.79 },
    { name: 'Epoch 4', training: 0.91, validation: 0.85 },
    { name: 'Epoch 5', training: 0.95, validation: 0.87 }
  ],
  dataDistribution: [
    { name: 'Class A', value: 45, color: '#0088FE' },
    { name: 'Class B', value: 30, color: '#00C49F' },
    { name: 'Class C', value: 25, color: '#FFBB28' }
  ],
  processingMetrics: [
    { name: 'Preprocessing', time: 120 },
    { name: 'Feature Extraction', time: 340 },
    { name: 'Model Training', time: 2400 },
    { name: 'Evaluation', time: 180 }
  ]
};

export function loadDemoData() {
  const { addNode, addEdge, resetCanvas } = require('../store/canvasStore').useCanvasStore.getState();
  
  resetCanvas();
  
  sampleNodes.forEach(node => addNode(node));
  sampleEdges.forEach(edge => addEdge(edge));
}