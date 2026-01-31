import React from 'react';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function SectionHeading({ title, subtitle, className = '' }: SectionHeadingProps) {
    return (
        <div className={`text-center mb-12 ${className}`}>
            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-charcoal-900 mb-4">
                {title}
            </h2>
            {subtitle && (
                <p className="text-lg text-charcoal-700 max-w-3xl mx-auto">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
