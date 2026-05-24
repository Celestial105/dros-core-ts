/**
 * 📿 DROS Standard Type Definitions
 * RFC 001: Unified Multi-Language µDROS Core Specification
 */
export interface DrosSynapse {
    target: string;
    relation: string;
    weight: number;
}
export interface DrosNode {
    id: string;
    canonical: string;
    aliases: string[];
    weights: Record<string, number>;
    definition: string;
    synapses: DrosSynapse[];
}
export interface DrosManifest {
    version: string;
    metadata: {
        node_count: number;
        compiled_at: string;
        [key: string]: any;
    };
    nodes: Record<string, DrosNode>;
}
export interface DrosMatch {
    nodeId: string;
    startIndex: number;
    endIndex: number;
    matchedText: string;
}
export interface ActiveNeighbor {
    nodeId: string;
    canonical: string;
    relation: string;
    sourceNodeId: string;
    weight: number;
}
