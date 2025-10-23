import React from 'react';

export type InputType = 'text' | 'email' | 'password' | 'number';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  
  value: string | number; 
  
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void; 

  
  label?: string; 
  
  error?: string; 
  
  type?: InputType;
  
   className?: string;
}