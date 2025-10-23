import React from 'react';
import type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types'; 

const getVariantClasses = (variant: ButtonVariant): string => {
  switch (variant) {
    case 'primary':
    
      return 'bg-blue-600 text-white hover:bg-blue-700'; 
    case 'secondary':
     
      return 'bg-gray-500 text-white hover:bg-gray-600';
    case 'danger':
      
      return 'bg-red-600 text-white hover:bg-red-700';
    default:
      return 'bg-blue-600 text-white hover:bg-blue-700'; 
  }
};

const getSizeClasses = (size: ButtonSize): string => {
  switch (size) {
    case 'small':
      
      return 'py-1.5 px-3 text-sm';
    case 'large':

      return 'py-3 px-6 text-lg';
    case 'medium':
    default:
      
      return 'py-2 px-4 text-base';
  }
};

const Button: React.FC<ButtonProps> = ({ 
  children,
  variant = 'primary', 
  size = 'medium',     
  disabled,
  className = '', 
  ...rest 
}) => {
  
 const baseClasses = 'font-semibold rounded-md transition duration-150 ease-in-out focus:outline-none';
  
 const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  const finalClasses = [
    baseClasses,
    getVariantClasses(variant),
    getSizeClasses(size),
    disabledClasses,
    className, 
  ].join(' ').trim();

  return (
    <button 
      className={finalClasses} 
      disabled={disabled}
      type="button" 
      {...rest} 
    >
      {children}
    </button>
  );
};

export default Button;