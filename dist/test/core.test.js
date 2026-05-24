"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../src/index");
// 1. 建立高模擬度的微型 DROS 黃金清單 (Mock Manifest)
const MOCK_MANIFEST = {
    version: "7.0.test",
    metadata: {
        node_count: 3,
        compiled_at: new Date().toISOString()
    },
    nodes: {
        "T0001": {
            id: "T0001",
            canonical: "真如",
            aliases: ["如如", "法性", "Suchness", "Tathata"],
            weights: { "tiantai": 0.95, "yogacara": 0.90 },
            definition: "一切諸法之真實本性，非虛妄、非變異，離言絕慮之究竟實在。",
            synapses: [
                { target: "T0002", relation: "等同", weight: 1.0 },
                { target: "T0003", relation: "依止", weight: 0.8 }
            ]
        },
        "T0002": {
            id: "T0002",
            canonical: "實相",
            aliases: ["真諦", "Ultimate Reality"],
            weights: { "tiantai": 0.90, "yogacara": 0.85 },
            definition: "諸法之真實相狀，無生無滅，離一切虛妄之虛空常住。",
            synapses: []
        },
        "T0003": {
            id: "T0003",
            canonical: "般若波羅蜜多",
            aliases: ["般若", "大智慧", "Prajnaparamita"],
            weights: { "tiantai": 0.98, "yogacara": 0.95 },
            definition: "能度脫生死彼岸之究竟大智慧，照見五蘊皆空。",
            synapses: []
        }
    }
};
function runTests() {
    console.log("==================================================");
    console.log("📿 開始執行 DROS Core TS 微內核離線單元測試驗證...");
    console.log("==================================================");
    // 初始化集成引擎
    const dros = new index_1.DrosEngine(MOCK_MANIFEST);
    let passCount = 0;
    let failCount = 0;
    function assert(condition, testName) {
        if (condition) {
            console.log(` ✅ PASS: ${testName}`);
            passCount++;
        }
        else {
            console.error(` ❌ FAIL: ${testName}`);
            failCount++;
        }
    }
    try {
        // --- 測試 1: O(1) 內存尋址能力 ---
        const t0001 = dros.weaver.getNode("T0001");
        assert(t0001 !== undefined && t0001.canonical === "真如", "O(1) 節點尋址尋找 [T0001]");
        assert(dros.weaver.getNode("T9999") === undefined, "O(1) 節點尋址應對不存在節點 [T9999]");
        // --- 測試 2: Trie 樹最長匹配優先掃描 (LMF Scanner) ---
        // 說明：輸入中包含「般若」與「般若波羅蜜多」，根據最長匹配原則，應只匹配「般若波羅蜜多」這一個節點。
        const inputText = "當知「般若波羅蜜多」即是諸法之「如如」之相，不可言說。";
        const result = dros.process(inputText, "vajra");
        const matchedNames = result.matches.map(m => m.matchedText);
        assert(matchedNames.includes("般若波羅蜜多"), "LMF 掃描應成功定錨長詞 [般若波羅蜜多]");
        assert(!matchedNames.includes("般若"), "LMF 掃描必須熔斷短詞 [般若]，避免 overlapping 重疊碎裂");
        assert(matchedNames.includes("如如"), "LMF 掃描應成功通過別名定錨 [T0001] (如如)");
        // --- 測試 3: 拓撲鄰域導航與權重衰減計算 ---
        // 說明：T0001 (如如/真如) 被匹配，其突觸連線指向 T0002 (實相，權重 1.0) 和 T0003 (般若波羅蜜多，權重 0.8)
        // 但因為 T0003 已經是直接匹配的核心節點，導航器應將其過濾，只留下 T0002 做為 Active Neighbor，並進行衰減 (1.0 * 0.5 = 0.5)
        const activeNeighbors = result.activeNeighbors;
        assert(activeNeighbors.length === 1, "拓撲導航應過濾已在核心節點中的鄰居 [T0003]，僅留 [T0002]");
        assert(activeNeighbors[0].nodeId === "T0002" && activeNeighbors[0].weight === 0.5, "拓撲導航應對一階鄰居成功應用 0.5 衰減因子");
        // --- 測試 4: GuardVM 金剛合約編譯 (Vajra - Strict) ---
        const vajraPrompt = result.contextPrompt;
        assert(vajraPrompt.includes("DROS 拓撲義理網格"), "Vajra Prompt 應包含義理網格頭部");
        assert(vajraPrompt.includes("一切諸法之真實本性"), "Vajra Prompt 應包含核心名相 [真如] 的究竟定義");
        assert(!vajraPrompt.includes("關聯拓撲鄰居"), "Vajra Prompt 依照金剛契約，嚴禁輸出鄰域擴展 [關聯拓撲鄰居]");
        assert(vajraPrompt.includes("金剛契約已生效"), "Vajra Prompt 應正確印上金剛合約命令");
        // --- 測試 5: GuardVM 菩薩合約編譯 (Prajna - Interpretive) ---
        const prajnaResult = dros.process(inputText, "prajna");
        const prajnaPrompt = prajnaResult.contextPrompt;
        assert(prajnaPrompt.includes("關聯拓撲鄰居"), "Prajna Prompt 依照菩薩契約，必須開啟鄰域擴展");
        assert(prajnaPrompt.includes("實相 (T0002)"), "Prajna Prompt 應包含衰減鄰居 [實相] 作為推理跳板");
        assert(prajnaPrompt.includes("菩薩契約已生效"), "Prajna Prompt 應正確印上菩薩合約命令");
    }
    catch (e) {
        console.error(" ❌ 測試執行過程中發生未捕獲的異常：", e);
        failCount++;
    }
    console.log("==================================================");
    console.log(`測試結果統計：成功: ${passCount} 項, 失敗: ${failCount} 項`);
    if (failCount === 0) {
        console.log(" 🎉 恭喜閣主！DROS Core TS 微內核所有核心斷言測試 100% 成功通過！ 📿☸️✨");
    }
    else {
        console.error(" ❌ 有測試項未通過，請檢查邏輯！");
    }
    console.log("==================================================");
    process.exit(failCount === 0 ? 0 : 1);
}
runTests();
