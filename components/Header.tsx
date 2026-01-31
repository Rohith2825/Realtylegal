"use client";

import React from 'react';
import StaggeredMenu, { StaggeredMenuItem, StaggeredMenuSocialItem } from './StaggeredMenu';

export default function Header() {
    const menuItems: StaggeredMenuItem[] = [
        { label: 'Home', ariaLabel: 'Go to Home section', link: '#home' },
        { label: 'Services', ariaLabel: 'Go to Services section', link: '#services' },
        { label: 'Compliance', ariaLabel: 'Go to Compliance section', link: '#compliance' },
        { label: 'Clients', ariaLabel: 'Go to Clients section', link: '#clients' },
        { label: 'Contact', ariaLabel: 'Go to Contact section', link: '#contact' },
    ];

    const socialItems: StaggeredMenuSocialItem[] = [
        { label: 'LinkedIn', link: 'https://linkedin.com' },
        { label: 'Twitter', link: 'https://twitter.com' },
        { label: 'Facebook', link: 'https://facebook.com' },
    ];

    return (
        <StaggeredMenu
            position="right"
            colors={['#f5f2ec', '#faf8f5', '#fdfcfb']} // Cream colors matching the design system
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            logoUrl="/next.svg" // Replace with your actual logo path
            menuButtonColor="#2a2a2a" // Charcoal color
            openMenuButtonColor="#2a2a2a" // Charcoal color
            accentColor="#b8954d" // Gold color
            changeMenuColorOnOpen={false}
            closeOnClickAway={true}
            isFixed={true}
        />
    );
}
