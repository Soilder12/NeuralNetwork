export enum ModuleType {
  HOME = 'HOME',
  NEURON = 'NEURON', // Single Neuron (Weights/Bias)
  NETWORK = 'NETWORK', // Layers & Feature Extraction
  DEEP_LEARNING = 'DEEP_LEARNING', // Depth concept (Legos)
  BLACK_BOX = 'BLACK_BOX' // Limitations
}

export interface NeuronInput {
  id: string;
  label: string;
  value: number; // 0 or 1 usually, or range 0-1
  weight: number; // -1 to 1
}
