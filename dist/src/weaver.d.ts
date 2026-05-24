import { DrosManifest, DrosNode, DrosMatch } from "./types";
export declare class DrosWeaver {
    private root;
    private nodeMap;
    constructor(manifest: DrosManifest);
    /**
     * 物理建構 Trie 樹，將所有標準名相與同義詞/別名插入其中
     */
    private buildTrie;
    private insert;
    /**
     * 核心掃描演算法：突觸編織 (Weave)
     * 基於 Trie 樹實現最長匹配優先 (Longest Match First)，避免重疊碎片化
     * 時間複雜度：O(N)，N 為輸入文本字元長度
     */
    weave(text: string): DrosMatch[];
    /**
     * O(1) 內存節點尋址
     */
    getNode(nodeId: string): DrosNode | undefined;
    /**
     * 獲取所有內存節點列表
     */
    getAllNodes(): DrosNode[];
}
