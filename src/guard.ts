import { DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";

export class DrosGuardVM {
    private weaver: DrosWeaver;

    constructor(weaver: DrosWeaver) {
        this.weaver = weaver;
    }

    /**
     * 核心編織與熔斷編譯器：將內存拓撲網格編譯成大模型可讀的 System Context Prompt
     * @param matches 已匹配的核心節點
     * @param activeNeighbors 已導航並排序的關聯鄰居
     * @param mode 合約模式 - "vajra" (金剛/嚴格原典) 或 "prajna" (菩薩/開放詮釋)
     */
    public compile(matches: DrosMatch[], activeNeighbors: ActiveNeighbor[], mode: "vajra" | "prajna"): string {
        let prompt = "<!-- DROS_SOVEREIGN_CONTEXT_START -->\n";
        prompt += "## 📿 DROS 拓撲義理網格 (Sovereign Context Grid)\n";
        prompt += "當前文本中已成功編織以下義理突觸：\n\n";

        // 1. 輸出核心匹配節點及其究竟定義
        prompt += "### 核心名相定義 (Canonical Core Nodes)\n";
        if (matches.length === 0) {
            prompt += "- *無直接匹配核心名相*\n";
        } else {
            // 使用 Set 來去重核心名相，防止多重匹配同一個名相在 prompt 中重複輸出
            const seenCoreIds = new Set<string>();
            for (const match of matches) {
                if (seenCoreIds.has(match.nodeId)) continue;
                seenCoreIds.add(match.nodeId);

                const node = this.weaver.getNode(match.nodeId);
                if (node) {
                    prompt += `- **${node.canonical} (${node.id})**：${node.definition}\n`;
                }
            }
        }
        prompt += "\n";

        // 2. 輸出拓撲關聯鄰居 (僅在 Prajna 模式下輸出以擴展推理)
        if (mode === "prajna") {
            prompt += "### 關聯拓撲鄰居 (Active Synaptic Neighbors)\n";
            if (activeNeighbors.length === 0) {
                prompt += "- *無關聯拓撲鄰居*\n";
            } else {
                for (const neighbor of activeNeighbors) {
                    const sourceNode = this.weaver.getNode(neighbor.sourceNodeId);
                    const sourceName = sourceNode ? sourceNode.canonical : neighbor.sourceNodeId;
                    prompt += `- **${neighbor.canonical} (${neighbor.nodeId})** (共鳴權重: ${neighbor.weight.toFixed(2)})：與 [${sourceName}] 具有 [${neighbor.relation}] 關係。\n`;
                }
            }
            prompt += "\n";
        }

        // 3. 熔斷契約與推理指令編譯
        prompt += `### 推理合約熔斷規則 (GuardVM Execution Mode: ${mode.toUpperCase()})\n`;
        if (mode === "vajra") {
            prompt += "[金剛契約已生效]：你的一切推論必須 100% 侷限在上述給定的【核心名相定義】中。你必須保持極致的學術客觀，逐字對齊定義，不得添加任何未經定義的宗教發揮或主觀推演。如果用戶的問題超出了上述定義的範疇，你必須坦誠回答「非本合約所及」。\n";
        } else {
            prompt += "[菩薩契約已生效]：在立足於【核心名相定義】的前提下，你可以沿著【關聯拓撲鄰居】所勾勒的突觸網格（特別是各鄰居之間的關係，如等同、依止、生起等），進行溫和、融會貫通的跨學科或現代化義理詮釋。請結合當前筆記內容，引導用戶體會空性與智慧的隨流運用。\n";
        }

        prompt += "<!-- DROS_SOVEREIGN_CONTEXT_END -->";
        return prompt;
    }
}
