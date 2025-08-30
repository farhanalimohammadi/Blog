import React from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, Search, AlertCircle, Mail, Lock, User, Calendar } from 'lucide-react';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'search' | 'password' | 'email' | 'username' | 'date';
  size?: 'sm' | 'md' | 'lg';
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    type, 
    label, 
    error, 
    leftIcon, 
    rightIcon, 
    variant = 'default',
    size = 'md',
    helperText,
    id,
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const inputId = React.useId();
    const finalInputId = id || inputId;
    
    const inputType = type === 'password' && showPassword ? 'text' : type;
    
    const sizes = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-11 px-4 text-base',
      lg: 'h-12 px-4 text-lg',
    };
    
    const getDefaultIcon = () => {
      switch (variant) {
        case 'email':
          return <Mail className="h-4 w-4" />;
        case 'password':
          return <Lock className="h-4 w-4" />;
        case 'username':
          return <User className="h-4 w-4" />;
        case 'date':
          return <Calendar className="h-4 w-4" />;
        case 'search':
          return <Search className="h-4 w-4" />;
        default:
          return null;
      }
    };
    
    const defaultIcon = getDefaultIcon();
    const finalLeftIcon = leftIcon || defaultIcon;
    
    const baseClasses = cn(
      'flex w-full rounded-lg border bg-white dark:bg-secondary-800 px-4 py-3 text-sm ring-offset-background',
      'file:border-0 file:bg-transparent file:text-sm file:font-medium',
      'placeholder:text-secondary-500 dark:placeholder:text-secondary-400',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'transition-all duration-200',
      'border-secondary-300 dark:border-secondary-600',
      'text-secondary-900 dark:text-secondary-100',
      sizes[size],
      error && 'border-red-500 focus-visible:ring-red-500',
      className
    );
    
    const handlePasswordToggle = () => {
      setShowPassword(!showPassword);
    };
    
    return (
      <div className="w-full space-y-2">
        {label && (
          <label 
            htmlFor={finalInputId}
            className="text-sm font-semibold text-secondary-900 dark:text-white"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {finalLeftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-500 dark:text-secondary-400">
              {finalLeftIcon}
            </div>
          )}
          
          <input
            type={inputType}
            className={cn(
              baseClasses,
              finalLeftIcon && 'pl-11',
              rightIcon && 'pr-11',
              variant === 'password' && 'pr-12'
            )}
            ref={ref}
            id={finalInputId}
            {...props}
          />
          
          {variant === 'password' && (
            <button
              type="button"
              onClick={handlePasswordToggle}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-500 dark:text-secondary-400 hover:text-secondary-700 dark:hover:text-secondary-200 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          )}
          
          {rightIcon && variant !== 'password' && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-500 dark:text-secondary-400">
              {rightIcon}
            </div>
          )}
        </div>
        
        {helperText && !error && (
          <p className="text-xs text-secondary-600 dark:text-secondary-400">
            {helperText}
          </p>
        )}
        
        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
