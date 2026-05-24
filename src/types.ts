/**
 * 📿 DROS Standard Type Definitions
 * RFC 001: Unified Multi-Language µDROS Core Specification
 */

export interface DrosSynapse {
    target: string;      // 目標節點的 T-Number (例如 T0002)
    relation: string;    // 關係種類 (例如 "等同", "依止", "生起")
    weight: number;      // 突觸連線的原始權重
}

export interface DrosNode {
    id: string;                         // 唯一的 T-Number
    canonical: string;                  // 官方標準名相 (例如 "真如")
    aliases: string[];                  // 別名列表 (包含中英文別名、同義詞)
    weights: Record<string, number>;    // 宗派權重 (例如 tiantai, yogacara, madhyamaka)
    definition: string;                 // 最精準的典籍究竟定義
    synapses: DrosSynapse[];            // 突觸連接網格
}

export interface DrosManifest {
    version: string;
    metadata: {
        node_count: number;
        compiled_at: string;
        [key: string]: any;
    };
    nodes: Record<string, DrosNode>;    // T-Number -> DrosNode
}

export interface DrosMatch {
    nodeId: string;                     // 匹配到的節點 ID
    startIndex: number;                 // 在原始文本中的起點索引 (0-based)
    endIndex: number;                   // 在原始文本中的終點索引 (0-based, exclusive)
    matchedText: string;                // 匹配到的實際名相字串
    score?: number;                     // 匹配權重/溢價分 (如 T-座標的 +40.0)
}

export interface ActiveNeighbor {
    nodeId: string;                     // 鄰居節點 ID
    canonical: string;                  // 鄰居正名
    relation: string;                   // 與核心節點的關係
    sourceNodeId: string;               // 是從哪一個核心節點導航過來的
    weight: number;                     // 衰減後得到的突觸共鳴權重
}
