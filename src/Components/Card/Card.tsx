import React from 'react';
import type { CardProps, CardElevation, CardPadding } from './Card.types'; 

const getElevationClass = (elevation: CardElevation): string => {
  switch (elevation) {
    case 'low':
      return 'shadow-md'; 
    case 'medium':
      return 'shadow-xl'; 
    case 'high':
      return 'shadow-2xl'; 
    default:
      return 'shadow-lg'; 
  }
};

const getPaddingClass = (padding: CardPadding): string => {
  switch (padding) {
    case 'small':
      return 'p-3'; 
    case 'medium':
      return 'p-6'; 
    case 'large':
      return 'p-10'; 
    default:
      return 'p-5';
  }
};

const Card: React.FC<CardProps> = ({ 
  children, 
  elevation = 'medium',  
  padding = 'medium',   
  className = '', 
}) => {
  
  const baseClasses = 'bg-white rounded-lg';
  
  const elevationClass = getElevationClass(elevation);
  const paddingClass = getPaddingClass(padding);
  
  const finalClasses = `${baseClasses} ${elevationClass} ${paddingClass} ${className}`;

  return (
    <div className={finalClasses}>
      {children}
    </div>
  );
};

export default Card;