import { DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";
export declare class DrosGuardVM {
    private weaver;
    constructor(weaver: DrosWeaver);
    /**
     * 核心編織與熔斷編譯器：將內存拓撲網格編譯成大模型可讀的 System Context Prompt
     * @param matches 已匹配的核心節點
     * @param activeNeighbors 已導航並排序的關聯鄰居
     * @param mode 合約模式 - "vajra" (金剛/嚴格原典) 或 "prajna" (菩薩/開放詮釋)
     */
    compile(matches: DrosMatch[], activeNeighbors: ActiveNeighbor[], mode: "vajra" | "prajna"): string;
}
