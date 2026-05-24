"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrosWeaver = void 0;
class TrieNode {
    constructor() {
        this.children = new Map();
        this.nodeId = null; // 記錄詞尾對應的 T-Number
    }
}
class DrosWeaver {
    constructor(manifest) {
        this.root = new TrieNode();
        this.nodeMap = new Map();
        // 將 Manifest 的節點讀入內存
        for (const [id, node] of Object.entries(manifest.nodes)) {
            this.nodeMap.set(id, node);
        }
        this.buildTrie();
    }
    /**
     * 物理建構 Trie 樹，將所有標準名相與同義詞/別名插入其中
     */
    buildTrie() {
        for (const [nodeId, node] of this.nodeMap.entries()) {
            // 1. 插入正名 (Canonical)
            this.insert(node.canonical, nodeId);
            // 2. 插入所有別名與中英文變體 (Aliases)
            for (const alias of node.aliases) {
                this.insert(alias, nodeId);
            }
        }
    }
    insert(word, nodeId) {
        const cleaned = word.trim();
        if (!cleaned)
            return;
        let current = this.root;
        for (const char of cleaned) {
            let next = current.children.get(char);
            if (!next) {
                next = new TrieNode();
                current.children.set(char, next);
            }
            current = next;
        }
        current.nodeId = nodeId;
    }
    /**
     * 核心掃描演算法：突觸編織 (Weave)
     * 基於 Trie 樹實現最長匹配優先 (Longest Match First)，避免重疊碎片化
     * 時間複雜度：O(N)，N 為輸入文本字元長度
     */
    weave(text) {
        const matches = [];
        const len = text.length;
        let i = 0;
        while (i < len) {
            let current = this.root;
            let longestMatchNodeId = null;
            let longestMatchLength = 0;
            // 從當前位置 i 開始沿著 Trie 樹向下尋找最長路徑
            for (let j = i; j < len; j++) {
                const char = text[j];
                const next = current.children.get(char);
                if (!next) {
                    break; // 樹路徑中斷，停止搜尋
                }
                current = next;
                if (current.nodeId !== null) {
                    // 記錄當前發現的有效名相
                    longestMatchNodeId = current.nodeId;
                    longestMatchLength = j - i + 1;
                }
            }
            // 如果匹配成功，記錄並向前跳躍，防範碎裂
            if (longestMatchNodeId !== null && longestMatchLength > 0) {
                matches.push({
                    nodeId: longestMatchNodeId,
                    startIndex: i,
                    endIndex: i + longestMatchLength,
                    matchedText: text.substring(i, i + longestMatchLength)
                });
                i += longestMatchLength; // 跳過已匹配部分
            }
            else {
                i++; // 無匹配，前進 1 字元
            }
        }
        return matches;
    }
    /**
     * O(1) 內存節點尋址
     */
    getNode(nodeId) {
        return this.nodeMap.get(nodeId);
    }
    /**
     * 獲取所有內存節點列表
     */
    getAllNodes() {
        return Array.from(this.nodeMap.values());
    }
}
exports.DrosWeaver = DrosWeaver;
