import type { CameraPreset, CrystalStructure } from '../types/crystal';

export interface StructureCapabilities {
  bodyDiagonal: boolean;
  faceDiagonal: boolean;
  projection: boolean;
  cameraPresets: CameraPreset[];
  displayCells: Array<'conventional' | 'hex-prism'>;
}

export function getCapabilities(s: CrystalStructure): StructureCapabilities {
  if (s.crystalSystem === 'cubic') {
    return {
      bodyDiagonal: true,
      faceDiagonal: true,
      projection: true,
      cameraPresets: ['textbook', 'a', 'b', 'c', '110', '111'],
      displayCells: ['conventional'],
    };
  }
  if (s.crystalSystem === 'hexagonal') {
    return {
      bodyDiagonal: false,
      faceDiagonal: false,
      projection: false,
      cameraPresets: ['textbook', 'a', 'c', '100', '001'],
      displayCells: ['conventional', 'hex-prism'],
    };
  }
  // tetragonal / orthorhombic: basic view only
  return {
    bodyDiagonal: false,
    faceDiagonal: false,
    projection: false,
    cameraPresets: ['textbook', 'a', 'b', 'c'],
    displayCells: ['conventional'],
  };
}
