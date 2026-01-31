import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
    title?: string;
}

export default function Card({ children, className = '', icon, title }: CardProps) {
    return (
        <div className={`p-6 bg-cream-50 border border-cream-200 rounded-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
            {icon && (
                <div className="mb-4 text-gold-500">
                    {icon}
                </div>
            )}
            {title && (
                <h3 className="text-xl font-heading font-semibold text-charcoal-900 mb-3">
                    {title}
                </h3>
            )}
            <div className="text-charcoal-700">
                {children}
            </div>
        </div>
    );
}
