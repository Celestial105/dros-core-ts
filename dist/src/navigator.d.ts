import { DrosMatch, ActiveNeighbor } from "./types";
import { DrosWeaver } from "./weaver";
export declare class DrosNavigator {
    private weaver;
    constructor(weaver: DrosWeaver);
    /**
     * 核心拓撲導航算法：抓取一階鄰居鄰域，並計算其衰減共鳴度
     * @param matches 已匹配的核心核心名相列表
     * @param decayFactor 衰減係數 (默認 0.5)
     * @returns 排序後的 active 鄰居節點列表
     */
    navigate(matches: DrosMatch[], decayFactor?: number): ActiveNeighbor[];
}
