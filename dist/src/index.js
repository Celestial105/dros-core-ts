"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DrosEngine = exports.DrosGuardVM = exports.DrosNavigator = exports.DrosWeaver = void 0;
const weaver_1 = require("./weaver");
const navigator_1 = require("./navigator");
const guard_1 = require("./guard");
// 1. 導出所有的標準強類型與子模組
__exportStar(require("./types"), exports);
var weaver_2 = require("./weaver");
Object.defineProperty(exports, "DrosWeaver", { enumerable: true, get: function () { return weaver_2.DrosWeaver; } });
var navigator_2 = require("./navigator");
Object.defineProperty(exports, "DrosNavigator", { enumerable: true, get: function () { return navigator_2.DrosNavigator; } });
var guard_2 = require("./guard");
Object.defineProperty(exports, "DrosGuardVM", { enumerable: true, get: function () { return guard_2.DrosGuardVM; } });
/**
 * 📿 DROS Unified Integration Engine (微內核總集成控制器)
 * 為 Obsidian 外掛、Web 端及各類運行時提供一鍵式的 DROS 推理工作流
 */
class DrosEngine {
    constructor(manifest) {
        this.weaver = new weaver_1.DrosWeaver(manifest);
        this.navigator = new navigator_1.DrosNavigator(this.weaver);
        this.guardVM = new guard_1.DrosGuardVM(this.weaver);
    }
    /**
     * 一鍵執行完整 DROS 推理編織管道 (Pipeline)
     * @param text 用戶輸入或當前筆記文本
     * @param mode 合約模式，默認為 "vajra" (金剛合約)
     * @param decayFactor 拓撲衰減率，默認為 0.5
     */
    process(text, mode = "vajra", decayFactor = 0.5) {
        // Step 1: O(N) 滑動掃描並進行 Longest Match First 定錨
        const matches = this.weaver.weave(text);
        // Step 2: 內存圖譜導航，爬網取得鄰域並計算共鳴衰減
        const activeNeighbors = this.navigator.navigate(matches, decayFactor);
        // Step 3: GuardVM 合約熔斷，編譯輸出最終 Context Prompt
        const contextPrompt = this.guardVM.compile(matches, activeNeighbors, mode);
        return {
            matches,
            activeNeighbors,
            contextPrompt
        };
    }
}
exports.DrosEngine = DrosEngine;
