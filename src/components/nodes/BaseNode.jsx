import React, { memo } from 'react';
import { Position } from '@xyflow/react';
import CustomHandle from '../handles/CustomHandle';

const CATEGORY_COLORS = {
    model: 'var(--color-neon-green, #4ade80)',
    io: 'var(--color-neon-blue, #60a5fa)',
    plot: 'var(--color-neon-purple, #c084fc)',
    analysis: 'var(--color-neon-yellow, #facc15)',
    default: '#94a3b8'
};

const CATEGORY_BORDERS = {
    model: 'border-neon-green/50',
    io: 'border-neon-blue/50',
    plot: 'border-neon-purple/50',
    analysis: 'border-neon-yellow/50',
    default: 'border-slate-600'
};

const BaseNode = ({ data, selected }) => {
    const { label, category = 'default', inputs = [], outputs = [], params = [] } = data;
    const color = CATEGORY_COLORS[category] || CATEGORY_COLORS.default;
    const borderColor = CATEGORY_BORDERS[category] || CATEGORY_BORDERS.default;

    return (
        <div className={`
      w-64 bg-lab-panel rounded-lg shadow-xl border-2 transition-all duration-200
      ${selected ? `border-[${color}] shadow-[0_0_15px_${color}40]` : borderColor}
    `}>
            {/* Header */}
            <div
                className="px-4 py-2 rounded-t-lg font-bold text-sm tracking-wide uppercase border-b border-lab-border flex items-center justify-between"
                style={{
                    background: `linear-gradient(90deg, ${color}10 0%, transparent 100%)`,
                    color: color
                }}
            >
                {label}
                {/* Optional Icon here */}
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">

                {/* Inputs (Left Side) */}
                <div className="relative">
                    {inputs.map((input, index) => (
                        <div key={input.id} className="relative flex items-center h-6 my-1">
                            <CustomHandle
                                type="target"
                                position={Position.Left}
                                id={input.id}
                                dataType={input.dataType}
                                color={color}
                                style={{ top: '50%', transform: 'translateY(-50%)', left: -24 }}
                            />
                            <span className="text-xs text-lab-muted ml-2">{input.label}</span>
                        </div>
                    ))}
                </div>

                {/* Parameters */}
                {params.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-lab-border/50">
                        {params.map((param) => (
                            <div key={param.id} className="flex flex-col gap-1">
                                <label className="text-[10px] text-lab-muted uppercase font-semibold">{param.label}</label>
                                {param.type === 'select' ? (
                                    <select className="bg-lab-bg border border-lab-border rounded px-2 py-1 text-xs text-lab-text focus:border-[${color}] outline-none">
                                        {param.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                    </select>
                                ) : (
                                    <input
                                        type={param.type || 'text'}
                                        className="bg-lab-bg border border-lab-border rounded px-2 py-1 text-xs text-lab-text focus:border-[${color}] outline-none"
                                        defaultValue={param.value}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Outputs (Right Side) */}
                <div className="relative flex flex-col items-end">
                    {outputs.map((output, index) => (
                        <div key={output.id} className="relative flex items-center h-6 my-1">
                            <span className="text-xs text-lab-muted mr-2">{output.label}</span>
                            <CustomHandle
                                type="source"
                                position={Position.Right}
                                id={output.id}
                                dataType={output.dataType}
                                color={color}
                                style={{ top: '50%', transform: 'translateY(-50%)', right: -24 }}
                            />
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default memo(BaseNode);
