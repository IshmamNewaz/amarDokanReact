import React, { createContext, useContext, ReactNode } from 'react';
import { useLoved as useLovedState, LovedItem } from '../hooks/useLoved';

interface LovedContextType {
  items: LovedItem[];
  addItem: (product: LovedItem) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: LovedItem) => void;
  isLoved: (productId: string) => boolean;
}

const LovedContext = createContext<LovedContextType | undefined>(undefined);

export const LovedProvider = ({ children }: { children: ReactNode }) => {
  const loved = useLovedState();
  return <LovedContext.Provider value={loved}>{children}</LovedContext.Provider>;
};

export const useLoved = () => {
  const context = useContext(LovedContext);
  if (context === undefined) {
    throw new Error('useLoved must be used within a LovedProvider');
  }
  return context;
};
