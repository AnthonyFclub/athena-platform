import React from 'react';
import Link from 'next/link';

interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
    fullWidth?: boolean;
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    href,
    onClick,
    type = 'button',
    className = '',
    disabled = false,
    fullWidth = false,
}: ButtonProps) {
    // Base styles
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

    // Variant styles
    const variantStyles = {
        primary: 'bg-gradient-to-r from-[#F4C2C2] to-[#E5C977] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 focus:ring-[#D4AF37]',
        secondary: 'bg-white text-[#2D2D2D] border-2 border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white hover:-translate-y-0.5 focus:ring-[#D4AF37]',
        outline: 'bg-transparent text-[#2D2D2D] border-2 border-[#F4C2C2] hover:bg-[#F4C2C2] hover:text-white hover:-translate-y-0.5 focus:ring-[#F4C2C2]',
        ghost: 'bg-transparent text-[#2D2D2D] hover:bg-[#FAF0E6] focus:ring-[#F4C2C2]',
    };

    // Size styles
    const sizeStyles = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    // Width style
    const widthStyle = fullWidth ? 'w-full' : '';

    // Disabled styles
    const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '';

    // Combine all styles
    const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyle} ${disabledStyles} ${className}`;

    // If href is provided, render as Link
    if (href) {
        return (
            <Link href={href} className={combinedStyles}>
                {children}
            </Link>
        );
    }

    // Otherwise render as button
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedStyles}
        >
            {children}
        </button>
    );
}
