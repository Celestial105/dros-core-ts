import { DrosManifest, DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";
import { DrosNavigator } from "./navigator";
import { DrosGuardVM } from "./guard";

// 1. 導出所有的標準強類型與子模組
export * from "./types";
export { DrosWeaver } from "./weaver";
export { DrosNavigator } from "./navigator";
export { DrosGuardVM } from "./guard";

/**
 * 📿 DROS Unified Integration Engine (微內核總集成控制器)
 * 為 Obsidian 外掛、Web 端及各類運行時提供一鍵式的 DROS 推理工作流
 */
export class DrosEngine {
    public weaver: DrosWeaver;
    public navigator: DrosNavigator;
    public guardVM: DrosGuardVM;

    constructor(manifest: DrosManifest) {
        this.weaver = new DrosWeaver(manifest);
        this.navigator = new DrosNavigator(this.weaver);
        this.guardVM = new DrosGuardVM(this.weaver);
    }

    /**
     * 一鍵執行完整 DROS 推理編織管道 (Pipeline)
     * @param text 用戶輸入或當前筆記文本
     * @param mode 合約模式，默認為 "vajra" (金剛合約)
     * @param decayFactor 拓撲衰減率，默認為 0.5
     */
    public process(
        text: string,
        mode: "vajra" | "prajna" = "vajra",
        decayFactor: number = 0.5
    ): {
        matches: DrosMatch[];
        activeNeighbors: ActiveNeighbor[];
        contextPrompt: string;
    } {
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
