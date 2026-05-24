import { DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";

export class DrosNavigator {
    private weaver: DrosWeaver;

    constructor(weaver: DrosWeaver) {
        this.weaver = weaver;
    }

    /**
     * 核心拓撲導航算法：抓取一階鄰居鄰域，並計算其衰減共鳴度
     * @param matches 已匹配的核心核心名相列表
     * @param decayFactor 衰減係數 (默認 0.5)
     * @returns 排序後的 active 鄰居節點列表
     */
    public navigate(matches: DrosMatch[], decayFactor: number = 0.5): ActiveNeighbor[] {
        const coreNodeIds = new Set(matches.map(m => m.nodeId));
        const neighborMap: Map<string, ActiveNeighbor> = new Map();

        for (const match of matches) {
            const coreNode = this.weaver.getNode(match.nodeId);
            if (!coreNode) continue;

            for (const synapse of coreNode.synapses) {
                // 如果鄰居本身已經是被掃描到的核心節點，則跳過，避免冗餘循環
                if (coreNodeIds.has(synapse.target)) {
                    continue;
                }

                const targetNode = this.weaver.getNode(synapse.target);
                if (!targetNode) continue;

                // 核心衰減公式計算：鄰居權重 = 連線權重 * 衰減因子
                const decayedWeight = synapse.weight * decayFactor;

                const existing = neighborMap.get(synapse.target);
                if (existing) {
                    // 【突觸共鳴演算法】多重指向同一鄰居時，權重累加，彰顯主題契合度！
                    existing.weight += decayedWeight;
                } else {
                    neighborMap.set(synapse.target, {
                        nodeId: synapse.target,
                        canonical: targetNode.canonical,
                        relation: synapse.relation,
                        sourceNodeId: match.nodeId,
                        weight: decayedWeight
                    });
                }
            }
        }

        // 轉換為陣列，並按照「共鳴權重」由高到低進行精確降序排列
        return Array.from(neighborMap.values()).sort((a, b) => b.weight - a.weight);
    }
}
