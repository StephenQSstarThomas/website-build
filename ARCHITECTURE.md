# LLM-Powered Scientific Illustration Generator

A sophisticated React-based application that uses Large Language Models (LLMs) to create interactive scientific illustrations through natural language commands. Built with a ReAct (Reasoning and Action) agent framework for intelligent diagram generation and manipulation.

## 🏗️ Architecture Overview

This project implements a **dynamic GUI agent** that can perceive, reason about, and modify its own visual environment. The system follows a **ReAct cognitive architecture** that interleaves reasoning with actions.

### Core Components

1. **ReAct Agent Framework** (`src/services/reactAgent.ts`)
   - Implements the Reasoning and Action cognitive loop
   - Processes natural language commands
   - Plans and executes canvas modifications

2. **Interactive Canvas** (`src/components/IllustrationCanvas.tsx`)
   - Built on React Flow for node-based interactions
   - Supports custom node types and hierarchical structures
   - Real-time state synchronization with Zustand

3. **Custom Node Types** (`src/components/nodes/`)
   - **TextNode**: Formattable text elements
   - **IconNode**: Lucide icons and custom SVGs
   - **ChartNode**: Data visualizations with Recharts
   - **Model3DNode**: 3D model rendering with React Three Fiber
   - **GroupNode**: Container nodes for hierarchical organization

4. **State Management** (`src/store/`)
   - **CanvasStore**: Manages nodes, edges, and canvas state
   - **AgentStore**: Tracks agent reasoning steps and processing state

5. **Layout Engine** (`src/utils/layoutUtils.ts`)
   - Automatic layout with ElkJS algorithms
   - Grid and circular arrangement utilities
   - Hierarchical node positioning

## 🚀 Key Features

### Intelligent Generation
- **Natural Language Input**: Describe what you want to create in plain English
- **Multi-step Reasoning**: The agent breaks down complex requests into actionable steps
- **Context Awareness**: Understands current canvas state when making modifications

### Advanced Visualization
- **Node-Based Interface**: Drag-and-drop editing with React Flow
- **Multimodal Content**: Text, icons, charts, and 3D models
- **Hierarchical Organization**: Group nodes for complex structures
- **Automatic Layouts**: Smart positioning algorithms

### Export & Import
- **JSON Export/Import**: Save and load complete canvas states
- **HTML Export**: Generate standalone, viewable files
- **Portable Format**: Share illustrations across systems

## 🛠️ Technology Stack

| Technology | Purpose | Why Chosen |
|------------|---------|------------|
| **React** | UI Framework | Industry standard for component-based UIs |
| **React Flow** | Interactive Canvas | Best-in-class node-based editor |
| **Zustand** | State Management | Lightweight, React Flow recommended |
| **ElkJS** | Layout Engine | Powerful graph layout algorithms |
| **Tailwind CSS** | Styling | Utility-first, maintainable styles |
| **Recharts** | Data Visualization | React-native charting library |
| **React Three Fiber** | 3D Rendering | Declarative Three.js wrapper |
| **Lucide React** | Icons | High-quality, customizable icons |

## 📁 Project Structure

```
src/
├── components/
│   ├── nodes/                 # Custom node type implementations
│   │   ├── TextNode.tsx
│   │   ├── IconNode.tsx
│   │   ├── ChartNode.tsx
│   │   ├── Model3DNode.tsx
│   │   └── GroupNode.tsx
│   ├── IllustrationCanvas.tsx # Main React Flow canvas
│   ├── AgentInterface.tsx     # Natural language input UI
│   └── Toolbar.tsx           # Export/import controls
├── store/
│   ├── canvasStore.ts        # Canvas state management
│   └── agentStore.ts         # Agent state tracking
├── services/
│   └── reactAgent.ts         # ReAct agent implementation
├── utils/
│   ├── layoutUtils.ts        # Automatic layout algorithms
│   ├── exportUtils.ts        # Export/import functionality
│   └── demoData.ts          # Sample data for demonstration
└── types/
    └── index.ts              # TypeScript type definitions
```

## 🎯 Usage Examples

### Creating Scientific Diagrams
```
"Create a neural network architecture diagram with input, hidden, and output layers"
```

### Adding Data Visualizations
```
"Add a bar chart showing model accuracy across different epochs"
```

### Organizing Complex Structures
```
"Group the preprocessing steps into a container and connect it to the model training section"
```

### Layout Management
```
"Arrange all nodes in a hierarchical layout flowing from left to right"
```

## 🔄 ReAct Cognitive Loop

The agent follows a continuous **Perception → Planning → Action** cycle:

1. **Perception**: Analyzes current canvas state and user input
2. **Planning**: Generates step-by-step reasoning about required changes
3. **Action**: Executes specific operations (CREATE_NODE, APPLY_LAYOUT, etc.)

### Supported Actions
- `CREATE_NODE`: Add new nodes with specific types and data
- `UPDATE_NODE`: Modify existing node properties
- `DELETE_NODE`: Remove nodes and associated connections
- `CREATE_EDGE`: Connect nodes with arrows
- `APPLY_LAYOUT`: Apply automatic layout algorithms
- `BULK_UPDATE`: Update multiple nodes simultaneously

## 🎨 Node Type Specifications

### TextNode
```typescript
{
  text: string;
  fontSize: number;
  color: string;
  fontWeight?: 'normal' | 'bold' | 'light';
  textAlign?: 'left' | 'center' | 'right';
}
```

### IconNode
```typescript
{
  iconName: string;           // Lucide icon name
  library: 'lucide' | 'custom';
  sourceUrl?: string;         // For custom icons
  size?: number;
  color?: string;
}
```

### ChartNode
```typescript
{
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter';
  chartData: Record<string, any>[];
  width?: number;
  height?: number;
  title?: string;
}
```

### Model3DNode
```typescript
{
  modelUrl: string;           // GLTF/GLB model URL
  cameraPosition: [number, number, number];
  interactive: boolean;
  scale?: [number, number, number];
  rotation?: [number, number, number];
}
```

### GroupNode
```typescript
{
  label: string;
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
  padding?: number;
}
```

## 🚧 Development Status

This implementation provides a complete foundation for the LLM-powered illustration generator as specified in the architectural blueprint. All core systems are functional:

✅ **Completed Features**
- React Flow canvas with custom nodes
- Zustand state management
- ElkJS automatic layout
- ReAct agent framework
- Export/import functionality
- Multimodal visualization support

🔄 **Integration Notes**
- LLM integration currently uses mock responses
- For production use, connect to actual LLM APIs (OpenAI GPT-4, Anthropic Claude, etc.)
- 3D model loading requires GLTF/GLB files
- Chart data should be provided in the specified formats

## 🎬 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Try the Demo**
   - Click "Demo" button to load sample data
   - Use the agent interface to describe modifications
   - Experiment with layout and export features

## 🔮 Future Enhancements

- **Real LLM Integration**: Connect to production LLM APIs
- **Advanced 3D Support**: Enhanced 3D model manipulation
- **Collaborative Features**: Multi-user editing
- **Template Library**: Pre-built scientific diagram templates
- **Animation Support**: Animated transitions and presentations

This implementation demonstrates a sophisticated approach to AI-powered content generation, combining modern web technologies with advanced agent architectures to create an intelligent, interactive illustration system.