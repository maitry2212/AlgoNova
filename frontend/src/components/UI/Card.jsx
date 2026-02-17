/**
 * Reusable Card component with glassmorphism effect.
 */

import { motion } from 'framer-motion';

export default function Card({ children, className = '', hover = true, glow = false, onClick, ...props }) {
    return (
        <motion.div
            className={`glass-card p-6 ${glow ? 'glow' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            whileHover={hover ? { scale: 1.01 } : {}}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.div>
    );
}
