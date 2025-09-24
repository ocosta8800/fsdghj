import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'text';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The visual style of the button.
   * @default 'primary'
   */
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const baseClasses = 'font-bold py-3 px-6 rounded-md transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-sage text-brand-charcoal hover:bg-brand-sage-dark',
  secondary: 'bg-white text-brand-charcoal hover:bg-gray-200 rounded-full',
  text: "p-2 font-semibold text-gray-500 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-brand-sage after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left",
};

/**
 * A reusable button component with consistent styling.
 */
const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
    // A variant of 'text' has different padding, so we adjust base classes.
    const effectiveBaseClasses = variant === 'text' ? 'font-bold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed' : baseClasses;
    
    const classes = `${effectiveBaseClasses} ${variantClasses[variant]} ${className || ''}`;
    
    return (
        <button className={classes.trim()} {...props}>
            {children}
        </button>
    );
};

export default Button;