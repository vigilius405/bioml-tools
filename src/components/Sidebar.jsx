import React, { useState } from 'react';
import { AVAILABLE_NODES } from './nodes/registry';

const Sidebar = () => {
    const [search, setSearch] = useState('');

    const normalize = (str) => str.toLowerCase();

    const filteredNodes = AVAILABLE_NODES.filter(node =>
        normalize(node.label).includes(normalize(search)) ||
        normalize(node.category).includes(normalize(search))
    );

    const onDragStart = (event, nodeTemplate) => {
        event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeTemplate));
        event.dataTransfer.effectAllowed = 'move';
    };

    const categories = [...new Set(filteredNodes.map(n => n.category))];

    return (
        <aside className="w-64 bg-lab-bg border-r border-lab-border flex flex-col h-screen z-10">
            <div className="p-4 border-b border-lab-border">
                <h2 className="text-lab-text font-bold text-lg mb-2">Toolkit</h2>
                <input
                    type="text"
                    placeholder="Search components..."
                    className="w-full bg-lab-panel border border-lab-border rounded px-3 py-2 text-sm text-lab-text focus:outline-none focus:border-neon-blue"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {categories.map(category => (
                    <div key={category}>
                        <h3 className="text-xs font-bold text-lab-muted uppercase mb-3 tracking-wider">{category}</h3>
                        <div className="space-y-2">
                            {filteredNodes.filter(n => n.category === category).map(node => (
                                <div
                                    key={node.id}
                                    draggable
                                    onDragStart={(event) => onDragStart(event, node)}
                                    className="bg-lab-panel border border-lab-border p-3 rounded cursor-grab hover:border-neon-blue/50 hover:shadow-lg transition-all flex items-center gap-2 group"
                                >
                                    <div className={`w-2 h-2 rounded-full bg-${getCategoryColor(category)}`} />
                                    <span className="text-sm font-medium group-hover:text-white transition-colors">
                                        {node.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    );
};

// Helper for color mapping (simple version matching tailwind config)
const getCategoryColor = (cat) => {
    switch (cat) {
        case 'io': return 'neon-blue';
        case 'model': return 'neon-green';
        case 'analysis': return 'neon-yellow';
        case 'plot': return 'neon-purple';
        default: return 'gray-400';
    }
}

export default Sidebar;
