import { DrosWeaver } from "./src/weaver";
import { DrosManifest } from "./src/types";

function runTest() {
    console.log("=== DROS TS Microkernel Consistency Test ===");

    // 1. OOM & Memory Profile Test
    console.log("[Test 1] 內存極限壓測 (OOM Mitigation)");
    
    const manifest: DrosManifest = {
        version: "v2.6",
        metadata: { node_count: 16071, compiled_at: new Date().toISOString() },
        nodes: {}
    };

    // 模擬載入 16071 個節點
    for (let i = 0; i < 16071; i++) {
        const tId = `T${String(i).padStart(4, '0')}`;
        manifest.nodes[tId] = {
            id: tId,
            canonical: `${tId} 經文`,
            aliases: [`Alias${i}`, `Variant${i}`],
            weights: { tiantai: 1 },
            definition: "Test definition",
            synapses: []
        };
    }

    const memoryBefore = process.memoryUsage().heapUsed;
    const weaver = new DrosWeaver(manifest);
    const memoryAfter = process.memoryUsage().heapUsed;
    const memoryDiffMB = (memoryAfter - memoryBefore) / 1024 / 1024;

    console.log(`建構 16071 個節點後的 Trie 樹內存增長: ${memoryDiffMB.toFixed(2)} MB`);
    if (memoryDiffMB < 25) {
        console.log("✅ 內存增長處於安全範圍 (< 25MB) - OOM 防護有效");
    } else {
        console.error("❌ 內存增長超出預期，可能引發 OOM!");
        process.exit(1);
    }

    // 2. T-Coordinate Routing & Regex Scoring
    console.log("\n[Test 2] T-Coordinate 直連檢索與溢價分驗證");
    const testText = "我們現在查詢 T0262 法華經，以及 T0001 長阿含經。";
    const matches = weaver.weave(testText);
    
    // T0262 和 T0001 應該被正則抓取到，並賦予 40.0 分
    const t0262Match = matches.find(m => m.nodeId === "T0262");
    const t0001Match = matches.find(m => m.nodeId === "T0001");

    let pass = true;
    if (t0262Match && t0262Match.score === 40.0) {
        console.log("✅ T0262 直連匹配成功，且賦予 40.0 溢價分");
    } else {
        console.error("❌ T0262 直連匹配失敗或分數不正確", t0262Match);
        pass = false;
    }

    if (t0001Match && t0001Match.score === 40.0) {
        console.log("✅ T0001 直連匹配成功，且賦予 40.0 溢價分");
    } else {
        console.error("❌ T0001 直連匹配失敗或分數不正確", t0001Match);
        pass = false;
    }

    if (pass) {
        console.log("\n🚀 TypeScript 微內核極限硬化與對齊測試：全數通過！");
    } else {
        process.exit(1);
    }
}

runTest();
