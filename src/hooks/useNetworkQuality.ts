import { useState, useEffect, useCallback } from 'react';
import { ConnectionQuality, NetworkState } from '../types';

const qualityThresholds: Record<ConnectionQuality, { latency: number; packetLoss: number }> = {
  excelente: { latency: 50, packetLoss: 0 },
  buena: { latency: 150, packetLoss: 2 },
  regular: { latency: 300, packetLoss: 5 },
  mala: { latency: 500, packetLoss: 15 },
  sin_conexion: { latency: 9999, packetLoss: 100 }
};

function getRandomVariation(value: number, variation: number): number {
  return value + (Math.random() * variation * 2 - variation);
}

export function useNetworkQuality(initialQuality: ConnectionQuality = 'buena') {
  const [quality, setQuality] = useState<ConnectionQuality>(initialQuality);
  const [networkState, setNetworkState] = useState<NetworkState>(() => {
    const thresholds = qualityThresholds[initialQuality];
    return {
      quality: initialQuality,
      latency: getRandomVariation(thresholds.latency, thresholds.latency * 0.2),
      packetLoss: getRandomVariation(thresholds.packetLoss, thresholds.packetLoss * 0.3)
    };
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const thresholds = qualityThresholds[quality];
      setNetworkState({
        quality,
        latency: getRandomVariation(thresholds.latency, thresholds.latency * 0.15),
        packetLoss: getRandomVariation(thresholds.packetLoss, thresholds.packetLoss * 0.25)
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [quality]);

  const setConnectionQuality = useCallback((newQuality: ConnectionQuality) => {
    setQuality(newQuality);
  }, []);

  return { networkState, setConnectionQuality, quality };
}

export function getConnectionColor(quality: ConnectionQuality): string {
  switch (quality) {
    case 'excelente':
      return '#22c55e';
    case 'buena':
      return '#84cc16';
    case 'regular':
      return '#eab308';
    case 'mala':
      return '#f97316';
    case 'sin_conexion':
      return '#ef4444';
  }
}

export function getConnectionLabel(quality: ConnectionQuality): string {
  switch (quality) {
    case 'excelente':
      return 'Excelente';
    case 'buena':
      return 'Buena';
    case 'regular':
      return 'Regular';
    case 'mala':
      return 'Mala';
    case 'sin_conexion':
      return 'Sin conexión';
  }
}