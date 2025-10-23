export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  
  children: React.ReactNode; 
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}