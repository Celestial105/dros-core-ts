import { DrosManifest, DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";
import { DrosNavigator } from "./navigator";
import { DrosGuardVM } from "./guard";
export * from "./types";
export { DrosWeaver } from "./weaver";
export { DrosNavigator } from "./navigator";
export { DrosGuardVM } from "./guard";
/**
 * 📿 DROS Unified Integration Engine (微內核總集成控制器)
 * 為 Obsidian 外掛、Web 端及各類運行時提供一鍵式的 DROS 推理工作流
 */
export declare class DrosEngine {
    weaver: DrosWeaver;
    navigator: DrosNavigator;
    guardVM: DrosGuardVM;
    constructor(manifest: DrosManifest);
    /**
     * 一鍵執行完整 DROS 推理編織管道 (Pipeline)
     * @param text 用戶輸入或當前筆記文本
     * @param mode 合約模式，默認為 "vajra" (金剛合約)
     * @param decayFactor 拓撲衰減率，默認為 0.5
     */
    process(text: string, mode?: "vajra" | "prajna", decayFactor?: number): {
        matches: DrosMatch[];
        activeNeighbors: ActiveNeighbor[];
        contextPrompt: string;
    };
}
