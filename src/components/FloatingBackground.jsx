
import React, { useState } from 'react';

const symbols = [
    '∑', '∫', 'π', '∞', '√', '≈', '±', '∂', 'α', 'β', 'γ', 'λ', 'Σ', 'Δ', '∇', '∈', '∉', '⊂', '⊃',
    'A', 'B', 'X', 'Y', 'Z', '0', '1',
    'function', 'const', 'let', 'var', 'class', '=>', '{}', '[]', '<>', '/>', 'async', 'await'
];

const FloatingBackground = () => {
    const [elements] = useState(() => {
        const newElements = [];
        const count = 30; // Number of floating elements

        for (let i = 0; i < count; i++) {
            newElements.push({
                id: i,
                symbol: symbols[Math.floor(Math.random() * symbols.length)],
                left: Math.random() * 100,
                animationDuration: Math.random() * 15 + 10, // 10-25s
                opacity: Math.random() * 0.3 + 0.1, // 0.1 - 0.4
                fontSize: Math.floor(Math.random() * 20) + 14, // 14px - 34px
                delay: Math.random() * 5
            });
        }
        return newElements;
    });

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {elements.map((el) => (
                <div
                    key={el.id}
                    className="absolute text-slate-500 font-code animate-float whitespace-nowrap"
                    style={{
                        left: `${el.left}%`,
                        top: '100%',
                        opacity: el.opacity,
                        fontSize: `${el.fontSize}px`,
                        animationDuration: `${el.animationDuration}s`,
                        animationDelay: `${el.delay}s`
                    }}
                >
                    {el.symbol}
                </div>
            ))}

            {/* Gradient Overlay for better readability */}
            <div className="absolute inset-0 bg-transparent" style={{ background: 'radial-gradient(circle at center, transparent 0%, #0A0E27 90%)' }}></div>
        </div>
    );
};

export default FloatingBackground;
