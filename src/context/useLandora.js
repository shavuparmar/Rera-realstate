import { createContext, useContext } from 'react';

export const LandoraContext = createContext(null);

export function useLandora() {
  const ctx = useContext(LandoraContext);
  if (!ctx) {
    throw new Error('useLandora must be used inside a LandoraProvider');
  }
  return ctx;
}
