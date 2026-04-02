import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
            setIsVisible(true);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="hidden lg:block">
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-cyan-400 pointer-events-none z-[999]"
                animate={{
                    x: mousePos.x - 16,
                    y: mousePos.y - 16,
                    scale: isVisible ? 1 : 0
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 150, restDelta: 0.001 }}
            />
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-purple-500 pointer-events-none z-[999]"
                animate={{
                    x: mousePos.x - 3,
                    y: mousePos.y - 3,
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 200, restDelta: 0.001 }}
            />
        </div>
    );
};

export default CustomCursor;
