// Pricing.jsx — Page component that assembles pricing cards with plan data.

import { useEffect, useState } from 'react';
import PricingCard from '../components/PricingCard/PricingCard';

function Pricing() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const savedTheme = window.localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

        setTheme(initialTheme);
        document.documentElement.setAttribute('data-theme', initialTheme);
    }, []);

    const toggleTheme = () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        document.documentElement.setAttribute('data-theme', nextTheme);
        window.localStorage.setItem('theme', nextTheme);
    };

    const hobbyPlan = {
        title: 'Hobby',
        priceAmount: 'Free',
        pricePeriod: null,
        includesText: 'Includes:',
        features: ['No credit card required', 'Limited Agent requests', 'Limited Tab completions'],
        buttonText: 'Download',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Pro',
        priceAmount: '$20',
        pricePeriod: '/mo.',
        includesText: 'Everything in Hobby, plus:',
        features: [
            'Extended limits on Agent',
            'Unlimited Tab completions',
            'Background Agents',
            'Maximum context windows',
        ],
        buttonText: 'Get Pro',
        buttonVariant: 'primary',
    };

    return (
        <>
            <p className="fixed top-4 left-1/2 -translate-x-1/2 text-sm text-text-secondary bg-card px-4 py-2 rounded-lg shadow-sm">
                <strong className="text-text-primary">React App</strong> — running with Vite + Tailwind Tokens
            </p>
            <button
                type="button"
                onClick={toggleTheme}
                className="fixed top-4 right-4 text-sm text-text-primary bg-card border border-text-secondary/30 px-3 py-2 rounded-lg cursor-pointer hover:bg-btn-secondary transition-colors duration-200"
            >
                Switch to {theme === 'dark' ? 'Light' : 'Dark'} theme
            </button>

            <div className="flex gap-6 justify-center items-start">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} />
            </div>
        </>
    );
}

export default Pricing;
