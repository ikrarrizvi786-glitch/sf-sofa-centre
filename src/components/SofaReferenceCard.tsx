import React from 'react';
import { TransformationItem } from '../types';
import { RealisticTransformationVisualizer } from './RealisticTransformationVisualizer';

interface SofaReferenceCardProps {
  item: TransformationItem;
  index: number;
}

export const SofaReferenceCard: React.FC<SofaReferenceCardProps> = ({ index }) => {
  return (
    <div className="w-full">
      <RealisticTransformationVisualizer index={index} viewType="full" />
    </div>
  );
};
