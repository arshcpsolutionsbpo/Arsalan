import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  withIcon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', withIcon = false, className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold rounded-full transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900";
  
  const variants = {
    primary: "bg-gradient-to-r from-gold-500 to-gold-600 text-slate-950 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] focus:ring-gold-500",
    outline: "border border-gold-500 text-gold-500 hover:bg-gold-500/10 focus:ring-gold-500"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {withIcon && <ArrowRight className="ml-2 w-5 h-5" />}
    </button>
  );
};

export default Button;