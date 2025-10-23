import React from 'react';

import type { InputProps } from './Input.types'; 

const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  type = 'text', 
  className = '',
  ...rest 
}) => {
  
  const baseInputClasses = [
    'w-full', 
    'py-2',   
    'px-4',   
    'border', 
    'rounded-lg', 
    'focus:outline-none', 
    'focus:ring-2',       
    'transition duration-150',
    'placeholder-gray-400'
  ];

  
  const errorOrFocusClasses = error 
    ? 'border-red-500 focus:ring-red-500' 
    : 'border-gray-300 focus:ring-blue-500'; 

 
  const finalInputClasses = [...baseInputClasses, errorOrFocusClasses, className].join(' ').trim();

  return (
    <div className="mb-4">
      
      {/* 1. LABEL (Opcional) */}
      {label && (
        <label 
          htmlFor={rest.id || rest.name} 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          {label}
        </label>
      )}

      {/* 2. CAMPO DE INPUT REAL */}
      <input 
        className={finalInputClasses}
        type={type} 
        {...rest} 
      />

      {/* 3. MENSAGEM DE ERRO (Opcional) */}
      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;