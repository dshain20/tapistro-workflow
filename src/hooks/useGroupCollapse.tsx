import { useCallback } from 'react';
import { Edge, Node, useReactFlow, useUpdateNodeInternals } from 'reactflow';

type Id = string;

function getDescendants(rootId: Id, edges: Edge[]) {
  const visited = new Set<Id>();
  const stack: Id[] = [rootId];
  const nodeIds: Id[] = [];
  const edgeIds: Id[] = [];

  const outMap = new Map<Id, Edge[]>();
  for (const e of edges) {
    if (!e.source || !e.target) continue;
    const arr = outMap.get(e.source) ?? [];
    arr.push(e);
    outMap.set(e.source, arr);
  }

  while (stack.length) {
    const cur = stack.pop()!;
    const outs = outMap.get(cur) ?? [];
    for (const e of outs) {
      edgeIds.push(e.id);
      if (!visited.has(e.target)) {
        visited.add(e.target);
        nodeIds.push(e.target);
        stack.push(e.target);
      }
    }
  }

  // edges inside the descendant set
  const set = new Set(nodeIds);
  for (const e of edges) {
    if (set.has(e.source) && set.has(e.target) && !edgeIds.includes(e.id)) {
      edgeIds.push(e.id);
    }
  }

  return { nodeIds, edgeIds };
}

function toggleHiddenBy(list: string[] | undefined, ownerId: string, hide: boolean) {
  const hiddenBy = Array.isArray(list) ? [...list] : [];
  const idx = hiddenBy.indexOf(ownerId);
  if (hide) {
    if (idx === -1) hiddenBy.push(ownerId);
  } else {
    if (idx >= 0) hiddenBy.splice(idx, 1);
  }
  return hiddenBy;
}

export function useGroupCollapse(nodeId: Id) {
  const { getNodes, getEdges, setNodes, setEdges } = useReactFlow();
  const updateNodeInternals = useUpdateNodeInternals();

  const setCollapsed = useCallback(
    (nextCollapsed: boolean) => {
      const edges = getEdges();
      const { nodeIds: descNodeIds, edgeIds: descEdgeIds } = getDescendants(nodeId, edges);

      setNodes((prev: Node[]) =>
        prev.map((n) => {
          // clicked node: just flip its collapsed flag (no hiding)
          if (n.id === nodeId) {
            return { ...n, data: { ...(n.data || {}), collapsed: nextCollapsed } };
          }

          // descendants: maintain hiddenBy reference counting
          if (descNodeIds.includes(n.id)) {
            const hiddenBy = toggleHiddenBy((n.data as any)?.hiddenBy, nodeId, nextCollapsed);
            return {
              ...n,
              hidden: hiddenBy.length > 0,
              data: { ...(n.data || {}), hiddenBy },
            };
          }

          return n;
        })
      );

      setEdges((prev) =>
        prev.map((e) => {
          if (!descEdgeIds.includes(e.id)) return e;
          const data = (e.data as any) || {};
          const hiddenBy = toggleHiddenBy(data.hiddenBy, nodeId, nextCollapsed);
          console.log(hiddenBy, nodeId, nextCollapsed);
          return {
            ...e,
            hidden: hiddenBy.length > 0,
            data: { ...data, hiddenBy },
          };
        })
      );

      setTimeout(() => updateNodeInternals(nodeId), 0);
    },
    [getEdges, nodeId, setEdges, setNodes, updateNodeInternals]
  );

  const toggle = useCallback(() => {
    const me = getNodes().find((n) => n.id === nodeId);
    const curr = !!me?.data?.collapsed;
    setCollapsed(!curr);
  }, [getNodes, nodeId, setCollapsed]);

  return { toggle, setCollapsed };
}
