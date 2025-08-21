import { LLMAction, CustomNode, CustomEdge } from '../types';
import { useCanvasStore } from '../store/canvasStore';
import { useAgentStore } from '../store/agentStore';
import { applyLayout, LayoutOptions } from '../utils/layoutUtils';

export class ReActAgent {
  private llmEndpoint: string;
  private apiKey: string;

  constructor(llmEndpoint: string = '/api/llm', apiKey: string = '') {
    this.llmEndpoint = llmEndpoint;
    this.apiKey = apiKey;
  }

  async processUserInput(userPrompt: string): Promise<void> {
    const { startProcessing, addObservation, completeStep, addError } = useAgentStore.getState();
    const { getCanvasState } = useCanvasStore.getState();

    try {
      const currentState = getCanvasState();
      const perception = this.perceiveEnvironment(currentState, userPrompt);
      
      const reasoning = await this.generateReasoning(perception);
      const action = await this.planAction(reasoning, currentState);

      startProcessing(reasoning, action);

      const executionResult = await this.executeAction(action);
      
      addObservation(
        `Action executed: ${action.type}. Result: ${executionResult.success ? 'Success' : 'Failed'}`,
        executionResult.success ? undefined : `Need to retry: ${executionResult.error}`
      );

      if (executionResult.success) {
        completeStep();
      } else {
        addError(executionResult.error || 'Unknown error occurred');
      }
    } catch (error) {
      addError(error instanceof Error ? error.message : 'Unknown error occurred');
    }
  }

  private perceiveEnvironment(canvasState: any, userPrompt: string): string {
    const nodeCount = canvasState.nodes.length;
    const edgeCount = canvasState.edges.length;
    const nodeTypes = Array.from(new Set(canvasState.nodes.map((n: CustomNode) => n.type)));
    
    const perception = `
CURRENT ENVIRONMENT STATE:
- Total nodes: ${nodeCount}
- Total edges: ${edgeCount}
- Node types present: ${nodeTypes.join(', ') || 'none'}
- Canvas mode: ${canvasState.canvasMode}
- Zoom level: ${canvasState.zoomLevel}

USER REQUEST: ${userPrompt}

EXISTING NODES DETAILS:
${canvasState.nodes.map((node: CustomNode, index: number) => `
${index + 1}. ${node.type} (id: ${node.id})
   Position: (${node.position.x}, ${node.position.y})
   Data: ${JSON.stringify(node.data, null, 2)}
`).join('')}

EXISTING EDGES:
${canvasState.edges.map((edge: CustomEdge, index: number) => `
${index + 1}. ${edge.source} → ${edge.target} (id: ${edge.id})
`).join('')}
    `.trim();

    return perception;
  }

  private async generateReasoning(perception: string): Promise<string> {
    const prompt = `
You are an intelligent GUI agent that can create and modify interactive scientific illustrations. 

Based on the current environment state and user request below, provide your reasoning about what needs to be done:

${perception}

Provide a clear, step-by-step reasoning about:
1. What the user wants to accomplish
2. What changes need to be made to the current canvas
3. Which actions you should take (CREATE_NODE, UPDATE_NODE, DELETE_NODE, CREATE_EDGE, DELETE_EDGE, APPLY_LAYOUT, or BULK_UPDATE)
4. Why this approach is optimal

Keep your reasoning concise but thorough.
    `;

    try {
      const response = await this.callLLM(prompt);
      return response.trim();
    } catch (error) {
      return `Error generating reasoning: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  }

  private async planAction(reasoning: string, currentState: any): Promise<LLMAction> {
    const prompt = `
Based on your reasoning: "${reasoning}"

Generate a specific action to execute. You can use these action types:
- CREATE_NODE: Create a new node
- UPDATE_NODE: Modify an existing node
- DELETE_NODE: Remove a node
- CREATE_EDGE: Create a connection between nodes
- DELETE_EDGE: Remove a connection
- APPLY_LAYOUT: Apply automatic layout
- BULK_UPDATE: Update multiple nodes at once

For CREATE_NODE, provide payload with: { type, position, data }
For UPDATE_NODE, provide payload with: { nodeId, updates }
For DELETE_NODE, provide payload with: { nodeId }
For CREATE_EDGE, provide payload with: { source, target, type }
For DELETE_EDGE, provide payload with: { edgeId }
For APPLY_LAYOUT, provide payload with: { algorithm, direction, spacing }
For BULK_UPDATE, provide payload with: { updates: [{ nodeId, updates }] }

Available node types: textNode, iconNode, chartNode, model3DNode, groupNode

Respond with only a JSON object in this format:
{
  "type": "ACTION_TYPE",
  "payload": { ... },
  "metadata": {
    "reasoning": "brief explanation",
    "confidence": 0.95
  }
}
    `;

    try {
      const response = await this.callLLM(prompt);
      const cleanResponse = response.replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(cleanResponse) as LLMAction;
    } catch (error) {
      console.error('Error parsing LLM action response:', error);
      return {
        type: 'CREATE_NODE',
        payload: {
          type: 'textNode',
          position: { x: 100, y: 100 },
          data: { text: 'Error: Could not parse action', fontSize: 14, color: '#ff0000' }
        },
        metadata: {
          reasoning: 'Fallback action due to parsing error',
          confidence: 0.1
        }
      };
    }
  }

  private async executeAction(action: LLMAction): Promise<{ success: boolean; error?: string }> {
    const {
      addNode,
      updateNode,
      deleteNode,
      addEdge,
      deleteEdge,
      bulkUpdateNodes,
      nodes,
      edges
    } = useCanvasStore.getState();

    try {
      switch (action.type) {
        case 'CREATE_NODE':
          const newNode: CustomNode = {
            id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            type: action.payload.type,
            position: action.payload.position,
            data: action.payload.data
          };
          addNode(newNode);
          return { success: true };

        case 'UPDATE_NODE':
          updateNode(action.payload.nodeId, action.payload.updates);
          return { success: true };

        case 'DELETE_NODE':
          deleteNode(action.payload.nodeId);
          return { success: true };

        case 'CREATE_EDGE':
          const newEdge: CustomEdge = {
            id: `edge-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            source: action.payload.source,
            target: action.payload.target,
            type: action.payload.type || 'default'
          };
          addEdge(newEdge);
          return { success: true };

        case 'DELETE_EDGE':
          deleteEdge(action.payload.edgeId);
          return { success: true };

        case 'APPLY_LAYOUT':
          const layoutOptions: LayoutOptions = action.payload;
          const layoutResult = await applyLayout(nodes, edges, layoutOptions);
          bulkUpdateNodes(
            layoutResult.nodes.map(node => ({
              nodeId: node.id,
              updates: { position: node.position }
            }))
          );
          return { success: true };

        case 'BULK_UPDATE':
          bulkUpdateNodes(action.payload.updates);
          return { success: true };

        default:
          return { success: false, error: `Unknown action type: ${action.type}` };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown execution error'
      };
    }
  }

  private async callLLM(prompt: string): Promise<string> {
    if (this.llmEndpoint.startsWith('/api/')) {
      try {
        const response = await fetch(this.llmEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(this.apiKey && { 'Authorization': `Bearer ${this.apiKey}` })
          },
          body: JSON.stringify({ prompt, model: 'gpt-4' })
        });

        if (!response.ok) {
          throw new Error(`LLM API error: ${response.status}`);
        }

        const data = await response.json();
        return data.response || data.choices?.[0]?.message?.content || 'No response';
      } catch (error) {
        console.error('LLM API call failed:', error);
        throw error;
      }
    } else {
      return this.simulateLLMResponse(prompt);
    }
  }

  private simulateLLMResponse(prompt: string): string {
    if (prompt.includes('Generate a specific action')) {
      return `{
  "type": "CREATE_NODE",
  "payload": {
    "type": "textNode",
    "position": { "x": 100, "y": 100 },
    "data": { "text": "Sample Text Node", "fontSize": 16, "color": "#000000" }
  },
  "metadata": {
    "reasoning": "Creating a sample text node as demonstration",
    "confidence": 0.8
  }
}`;
    }
    
    return "I understand the request and will create appropriate nodes and connections based on the scientific illustration requirements.";
  }
}