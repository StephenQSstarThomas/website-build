import { create } from 'zustand';
import { AgentState, ReActStep, LLMAction } from '../types';

interface AgentStore extends AgentState {
  startProcessing: (thought: string, action: LLMAction) => void;
  addObservation: (observation: string, nextThought?: string) => void;
  completeStep: () => void;
  addError: (error: string) => void;
  clearError: () => void;
  reset: () => void;
  getHistory: () => ReActStep[];
}

const initialState: AgentState = {
  currentStep: null,
  stepHistory: [],
  isProcessing: false,
  lastError: undefined
};

export const useAgentStore = create<AgentStore>((set, get) => ({
  ...initialState,

  startProcessing: (thought, action) => {
    const step: ReActStep = {
      thought,
      action
    };
    
    set({
      currentStep: step,
      isProcessing: true,
      lastError: undefined
    });
  },

  addObservation: (observation, nextThought) => {
    const currentStep = get().currentStep;
    if (currentStep) {
      set({
        currentStep: {
          ...currentStep,
          observation,
          nextThought
        }
      });
    }
  },

  completeStep: () => {
    const currentStep = get().currentStep;
    if (currentStep) {
      set((state) => ({
        currentStep: null,
        isProcessing: false,
        stepHistory: [...state.stepHistory, currentStep]
      }));
    }
  },

  addError: (error) => {
    set({
      lastError: error,
      isProcessing: false
    });
  },

  clearError: () => {
    set({
      lastError: undefined
    });
  },

  reset: () => {
    set(initialState);
  },

  getHistory: () => {
    return get().stepHistory;
  }
}));