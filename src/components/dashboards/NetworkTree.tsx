'use client';

import { useCallback, useState } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
  NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Crown, Target, Star } from 'lucide-react';

// Custom Node Component to display rich user data
function UserNode({ data }: NodeProps) {
  const isManufacturer = data.role === 'MANUFACTURER';
  const isStockholder = data.role === 'STOCKHOLDER';
  const isDistributor = data.role === 'DISTRIBUTOR';

  const getRoleColor = () => {
    if (isManufacturer) return 'bg-green-100 border-green-500 text-green-700';
    if (isStockholder) return 'bg-purple-100 border-purple-500 text-purple-700';
    if (isDistributor) return 'bg-blue-100 border-blue-500 text-blue-700';
    return 'bg-stone-100 border-stone-500 text-stone-700';
  };

  const Icon = isManufacturer ? Crown : isStockholder ? Target : isDistributor ? Star : User;

  return (
    <div className={`px-4 py-2 shadow-md rounded-xl border-2 bg-white ₹{getRoleColor().replace('bg-', 'border-').split(' ')[1]}`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2" />
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-full ₹{getRoleColor()} border-none`}>
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <div className="text-sm font-bold text-stone-900">{data.label as string}</div>
          <div className="text-xs text-stone-500 mt-0.5">{data.email as string}</div>
          <div className="mt-2 flex gap-2">
            <Badge variant="outline" className={`text-[10px] h-4 ₹{getRoleColor()} border-none`}>
              {data.role as string}
            </Badge>
            <span className="text-[10px] font-mono text-green-700 bg-green-50 px-1 rounded border border-green-200">
              Vol: ₹{data.volume as number}
            </span>
          </div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2" />
    </div>
  );
}

const nodeTypes = {
  userNode: UserNode,
};

// Static mock data - In reality, we'd fetch this from Supabase by tracing upline_id
const initialNodes = [
  { id: '1', type: 'userNode', position: { x: 400, y: 0 }, data: { label: 'AuraPure HQ', email: 'manufacturer@aurapure.com', role: 'MANUFACTURER', volume: 15420 } },
  { id: '2', type: 'userNode', position: { x: 150, y: 150 }, data: { label: 'Sarah Jenkins', email: 'stockholder1@aurapure.com', role: 'STOCKHOLDER', volume: 8200 } },
  { id: '3', type: 'userNode', position: { x: 650, y: 150 }, data: { label: 'Michael Chen', email: 'stockholder2@aurapure.com', role: 'STOCKHOLDER', volume: 6100 } },
  { id: '4', type: 'userNode', position: { x: 0, y: 300 }, data: { label: 'Emma Davis', email: 'dist1@aurapure.com', role: 'DISTRIBUTOR', volume: 3200 } },
  { id: '5', type: 'userNode', position: { x: 300, y: 300 }, data: { label: 'James Wilson', email: 'dist2@aurapure.com', role: 'DISTRIBUTOR', volume: 2800 } },
  { id: '6', type: 'userNode', position: { x: 650, y: 300 }, data: { label: 'Olivia Brown', email: 'dist3@aurapure.com', role: 'DISTRIBUTOR', volume: 4100 } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', animated: true, style: { stroke: '#15803d', strokeWidth: 2 } },
  { id: 'e1-3', source: '1', target: '3', type: 'smoothstep', animated: true, style: { stroke: '#15803d', strokeWidth: 2 } },
  { id: 'e2-4', source: '2', target: '4', type: 'smoothstep', animated: true, style: { stroke: '#7e22ce', strokeWidth: 2 } },
  { id: 'e2-5', source: '2', target: '5', type: 'smoothstep', animated: true, style: { stroke: '#7e22ce', strokeWidth: 2 } },
  { id: 'e3-6', source: '3', target: '6', type: 'smoothstep', animated: true, style: { stroke: '#7e22ce', strokeWidth: 2 } },
];

export default function NetworkTree() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  return (
    <Card className="w-full h-[600px] border-stone-200 bg-stone-50 overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10 bg-white/90 p-3 rounded-lg shadow-sm border border-stone-200 backdrop-blur-sm">
        <h3 className="font-bold text-stone-900 text-sm mb-2">Network Legend</h3>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500"></div> Manufacturer</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-purple-500"></div> Stockholder</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Distributor</div>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        className="bg-stone-50"
      >
        <Controls className="bg-white border-stone-200 fill-stone-700" />
        <MiniMap 
          nodeColor={(n) => {
            if (n.data?.role === 'MANUFACTURER') return '#22c55e';
            if (n.data?.role === 'STOCKHOLDER') return '#a855f7';
            if (n.data?.role === 'DISTRIBUTOR') return '#3b82f6';
            return '#e7e5e4';
          }}
          maskColor="rgba(245, 245, 244, 0.7)"
          className="bg-white border border-stone-200 rounded-lg overflow-hidden"
        />
        <Background color="#d6d3d1" gap={16} size={1} />
      </ReactFlow>
    </Card>
  );
}
