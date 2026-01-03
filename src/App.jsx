import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  getOutgoers,
  reconnectEdge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import Sidebar from './components/Sidebar';
import BaseNode from './components/nodes/BaseNode';

// --- Cycle Detection ---
const hasCycle = (edge, nodes, edges) => {
  const target = nodes.find((n) => n.id === edge.target);
  const source = nodes.find((n) => n.id === edge.source);

  if (!target || !source) return false;

  const stack = [target];
  const visited = new Set();
  visited.add(target.id);

  while (stack.length > 0) {
    const current = stack.pop();

    if (current.id === source.id) return true; // Cycle detected

    // Find all outgoers of current node
    const outgoers = getOutgoers(current, nodes, edges);

    for (const outgoer of outgoers) {
      if (!visited.has(outgoer.id)) {
        visited.add(outgoer.id);
        stack.push(outgoer);
      }
    }
  }

  return false;
};

// --- Custom Nodes Registry ---
const nodeTypes = {
  baseNode: BaseNode,
};

// --- Initial State ---
const initialNodes = [];
const initialEdges = [];

let id = 0;
const getId = () => `node-${id++}`;

export default function App() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback(
    (params) => {
      // Check for cycles
      if (hasCycle(params, nodes, edges)) {
        alert('Cycle detected! Cannot connect these nodes.'); // Simple alert for now
        return;
      }
      setEdges((eds) => addEdge({ ...params, type: 'smoothstep', animated: true, style: { stroke: '#60a5fa', strokeWidth: 2 } }, eds));
    },
    [nodes, edges, setEdges],
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const nodeTemplate = JSON.parse(type);

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type: nodeTemplate.type,
        position,
        data: nodeTemplate.data,
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes],
  );

  return (
    <div className="flex h-screen w-screen bg-lab-bg overflow-hidden text-lab-text font-mono">
      <Sidebar />

      <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          className="bg-lab-bg"
          defaultEdgeOptions={{
            style: { stroke: '#94a3b8', strokeWidth: 2 },
            type: 'smoothstep',
            animated: true
          }}
        >
          <Background color="#1e293b" gap={20} size={1} />
          <Controls className="bg-lab-panel border-lab-border fill-lab-text text-lab-text" />
          <MiniMap
            className="bg-lab-panel border border-lab-border"
            nodeColor={(n) => {
              if (n.data?.category === 'model') return '#4ade80';
              if (n.data?.category === 'io') return '#60a5fa';
              return '#94a3b8';
            }}
            maskColor="rgba(15, 23, 42, 0.8)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
