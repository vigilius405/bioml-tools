import React from 'react';
import { Handle, Position } from '@xyflow/react';

const SHAPES = {
    dataframe: 'square',
    tensor: 'diamond',
    plot: 'star',
    default: 'circle'
};

const getShapeStyles = (shape, color) => {
    const base = {
        background: color,
        border: `1px solid ${color}`,
    };

    switch (shape) {
        case 'square':
            return { ...base, borderRadius: 0 };
        case 'circle':
            return { ...base, borderRadius: '50%' };
        case 'diamond':
            return {
                ...base,
                borderRadius: 0,
                transform: 'translate(-50%, -50%) rotate(45deg)',
            };
        default:
            return base;
    }
};

const StarShape = ({ size = 12, color }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        stroke="none"
        style={{ transform: 'translate(-50%, -50%)' }}
        className="absolute top-1/2 left-1/2"
    >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
);

const CustomHandle = ({
    dataType = 'default',
    color = '#94a3b8', // default slate-400
    ...props
}) => {
    const shape = SHAPES[dataType] || 'circle';
    const size = 12;

    // For star, we use a custom SVG overlaid on the transparent handle
    // For others, we style the handle div directly

    if (shape === 'star') {
        return (
            <div className="relative">
                <Handle
                    {...props}
                    style={{
                        ...props.style,
                        width: size,
                        height: size,
                        background: 'transparent',
                        border: 'none',
                    }}
                >
                    <StarShape color={color} size={size * 1.5} />
                </Handle>
            </div>
        );
    }

    // React Flow Handle positioning is absolute usually.
    // We need to be careful not to break the positioning logic.
    // We'll apply the shape styles to the Handle itself.

    return (
        <Handle
            {...props}
            style={{
                ...props.style,
                width: size,
                height: size,
                ...getShapeStyles(shape, color),
            }}
        />
    );
};

export default CustomHandle;
