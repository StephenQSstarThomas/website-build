import React, { useState } from 'react';
import { Send, Brain, Eye, Zap } from 'lucide-react';
import { useAgentStore } from '../store/agentStore';
import { ReActAgent } from '../services/reactAgent';

const agent = new ReActAgent();

export function AgentInterface() {
  const [userInput, setUserInput] = useState('');
  const { currentStep, isProcessing, lastError, stepHistory } = useAgentStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isProcessing) return;

    const prompt = userInput.trim();
    setUserInput('');
    
    try {
      await agent.processUserInput(prompt);
    } catch (error) {
      console.error('Agent processing error:', error);
    }
  };

  return (
    <div className="w-80 bg-white border-l shadow-lg flex flex-col h-full">
      <div className="p-4 border-b bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-600" />
          AI Agent
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Describe what you want to create or modify
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {stepHistory.map((step, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-3">
            <div className="flex items-start gap-2 mb-2">
              <Eye className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">{step.thought}</div>
            </div>
            
            <div className="flex items-start gap-2 mb-2">
              <Zap className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                Action: <span className="font-medium">{step.action.type}</span>
              </div>
            </div>
            
            {step.observation && (
              <div className="text-xs text-gray-500 mt-2 pl-6">
                {step.observation}
              </div>
            )}
          </div>
        ))}

        {currentStep && (
          <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
            <div className="flex items-start gap-2 mb-2">
              <Eye className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">{currentStep.thought}</div>
            </div>
            
            <div className="flex items-start gap-2 mb-2">
              <Zap className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                Executing: <span className="font-medium">{currentStep.action.type}</span>
              </div>
            </div>
            
            {currentStep.observation && (
              <div className="text-xs text-gray-500 mt-2 pl-6">
                {currentStep.observation}
              </div>
            )}
            
            {isProcessing && (
              <div className="text-xs text-blue-600 mt-2 pl-6 flex items-center gap-1">
                <div className="animate-spin w-3 h-3 border border-blue-600 border-t-transparent rounded-full"></div>
                Processing...
              </div>
            )}
          </div>
        )}

        {lastError && (
          <div className="bg-red-50 rounded-lg p-3 border-l-4 border-red-400">
            <div className="text-sm text-red-700">
              <strong>Error:</strong> {lastError}
            </div>
          </div>
        )}

        {!isProcessing && stepHistory.length === 0 && !lastError && (
          <div className="text-center text-gray-500 py-8">
            <Brain className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="text-sm">
              Start by describing what you want to create.<br />
              For example: "Create a neural network diagram" or "Add a flowchart showing data processing"
            </p>
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Describe what you want to create..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={isProcessing || !userInput.trim()}
            className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}