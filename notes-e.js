// 電子學考研筆記｜手機閱讀版
// 依「劉承電子學筆記（上／下）」章節重整；圖為使用者提供 PDF 的局部裁切。
window.NOTES_DATA = window.NOTES_DATA || {};
window.NOTES_DATA.e = {

0: String.raw`## Ch1. 基本電路分析

> 原筆記對照：上冊 PDF p3–23。

### 先決條件

- 熟悉電壓、電流的參考方向與被動符號慣例。
- 會使用 Ohm 定律、KCL、KVL 與節點分析。
- 線性電路才能直接使用疊加、戴維寧與諾頓定理。

### 解題主流程

> 畫參考方向 → 判斷線性／非線性 → 選節點或迴路 → 化簡等效 → 驗算功率與極性。

1. 優先找接地節點，節點少時用節點電壓法。
2. 電壓源跨兩個非接地節點時，建立 supernode。
3. 電流源夾在兩網孔時，建立 supermesh。
4. 受控源不可關掉；控制量必須保留在方程中。

### 戴維寧與諾頓

$$V_{th}=V_{oc},\qquad I_N=I_{sc},\qquad R_{th}=\frac{V_{oc}}{I_{sc}}.$$

求 $R_{th}$：

- 只有獨立源：電壓源短路、電流源開路，再由端口看入。
- 含受控源：關閉獨立源，在端口加測試源，算 $R_{th}=V_t/I_t$。

![戴維寧、諾頓與受控源等效](assets/electronics/ch01_thevenin_norton.webp)

*原筆記圖：上冊 PDF p20，受控源與等效電路。*

### 訊號量

- 週期訊號平均值：$V_{avg}=T^{-1}\int_0^T v(t)dt$。
- RMS：$V_{rms}=\sqrt{T^{-1}\int_0^T v^2(t)dt}$。
- 正弦波：$V_{rms}=V_p/\sqrt2$。
- 功率：$p(t)=v(t)i(t)$；電阻平均功率 $P=V_{rms}^2/R$。

### 方法比較

| 方法 | 適合情況 | 易錯點 |
|---|---|---|
| 節點法 | 電流源多、節點少 | supernode 約束式 |
| 網孔法 | 電壓源多、平面電路 | supermesh |
| 疊加 | 多個獨立源 | 功率不能直接疊加 |
| 戴維寧／諾頓 | 負載反覆改變 | 受控源不能關掉 |

### 常見陷阱

- 關閉獨立源不是刪掉：理想電壓源變短路，理想電流源變開路。
- 最大功率轉移時 $R_L=R_{th}$，但效率只有 50%。
- 算出負電流只代表實際方向與假設相反，不代表答案錯。

> **考前速記：先標方向；受控源永遠保留；含受控源求 $R_{th}$ 就加測試源。**`,

1: String.raw`## Ch2. 半導體

> 原筆記對照：上冊 PDF p24–38。

### 先決條件

- 能帶、價電子與基本指數函數。
- 本章目標是理解元件曲線從哪裡來，不是只背工作區公式。

### 本質與摻雜

- 本質半導體：$n=p=n_i$。
- n-type：donor 提供多數載子電子；p-type：acceptor 提供多數載子電洞。
- 熱平衡下質量作用律：$np=n_i^2$。
- 導電率：$\sigma=q(n\mu_n+p\mu_p)$。

### 漂移與擴散

$$J_{n,drift}=qn\mu_nE,\qquad J_{p,drift}=qp\mu_pE.$$

濃度梯度造成擴散；pn 接面達平衡時，擴散與漂移互相抵消，形成耗盡區與內建電位。

### pn 接面偏壓

| 偏壓 | 能障／耗盡區 | 電流 |
|---|---|---|
| 正向 | 降低、變窄 | 擴散電流快速增加 |
| 反向 | 升高、變寬 | 小反向飽和電流 |
| 崩潰 | 高反向場 | Zener 或 avalanche |

### MOS 結構觀念

閘極以電場控制表面載子：累積 → 耗盡 → 反轉。當 $V_{GS}$ 超過臨界電壓 $V_T$，建立通道；這是 MOSFET 的控制核心。

![半導體元件結構與通道形成](assets/electronics/ch02_device_structure.webp)

*原筆記圖：上冊 PDF p36，元件截面、偏壓與工作區示意。*

### 計算步驟

1. 先標多數／少數載子與偏壓方向。
2. 判斷耗盡區變寬或變窄。
3. 再選擇濃度、電場、電流或電容公式。
4. 溫度上升時，不要只改熱電壓；$n_i$ 與漏電也會大幅改變。

### 常見陷阱

- 電子移動方向與傳統電流方向相反。
- n-type 仍近似電中性，不是整塊帶負電。
- 耗盡區不是完全沒有電荷，而是留下固定離子。

> **考前速記：摻雜決定多數載子；偏壓改變能障；MOS 用閘極電場建立或消除通道。**`,

2: String.raw`## Ch3. 二極體

> 原筆記對照：上冊 PDF p39–67。

### 先決條件

- pn 接面、KVL/KCL 與分段線性分析。
- 每一題都要先「假設導通狀態」，算完再檢查假設。

### 四種模型

| 模型 | 導通時 | 適合用途 |
|---|---|---|
| 理想 | $v_D=0$ | 快速判態 |
| 定壓降 | $v_D\approx0.7\text{ V}$ | 一般矽二極體手算 |
| 分段線性 | $v_D=V_\gamma+i_Dr_d$ | 加入斜率 |
| 指數模型 | $i_D=I_S(e^{v_D/(nV_T)}-1)$ | 偏壓與小訊號 |

偏壓點附近的小訊號電阻：
$$r_d=\frac{nV_T}{I_D}.$$

### 判態流程

1. 假設二極體 ON 或 OFF。
2. ON 以所選模型取代；OFF 當開路。
3. 解線性電路。
4. 檢查 ON 是否 $i_D\ge0$、OFF 是否未達正向導通條件。
5. 若不一致，翻轉狀態重算。

### 整流與濾波

- 半波：每週期只使用一半波形。
- 全波／橋式：輸出漣波頻率為輸入的兩倍。
- 橋式每次通常有兩顆二極體串聯，峰值要扣兩個導通壓降。
- 電容濾波近似漣波：$\Delta V\approx I_L/(f_rC)$。

![橋式整流與二極體判態](assets/electronics/ch03_rectifier.webp)

*原筆記圖：上冊 PDF p51，橋式整流與輸出波形。*

### Zener 穩壓

在崩潰區以 $V_Z$ 近似定壓。先求串聯電阻電流，再分配給負載與 Zener：
$$I_R=I_L+I_Z.$$
必須檢查 $I_Z$ 位於規格範圍且功率 $P_Z=V_ZI_Z$ 不超限。

### 常見陷阱

- 電容濾波的漣波頻率 $f_r$ 不一定等於電源頻率。
- 截波器與箝位器不同：clipping 限幅；clamping 平移 DC 位準。
- 小訊號模型只能描述偏壓點附近的增量，不能取代 DC 大訊號模型。

> **考前速記：先假設 ON/OFF，再反查；橋式扣兩顆壓降；濾波漣波看放電時間。**`,

3: String.raw`## Ch4. BJT 單級與多級放大器

> 原筆記對照：上冊 PDF p68–106。

### 先決條件

- 先完成 DC 偏壓，再做 AC 小訊號；兩個分析不可混在同一張電路直接算。
- NPN 主動區：$V_{BE}$ 正向、BC 接面反向，且 $V_{CE}>V_{CE,sat}$。

### 大訊號關係

$$I_C\approx I_Se^{V_{BE}/V_T},\qquad I_C=\beta I_B,$$
$$I_E=I_C+I_B=\frac{\beta+1}{\beta}I_C.$$

工作區：截止、主動、飽和。放大器要把 Q-point 放在主動區並保留上下擺幅。

### 小訊號模型

$$g_m=\frac{I_C}{V_T},\qquad r_\pi=\frac\beta{g_m},\qquad r_o\approx\frac{V_A}{I_C}.$$

![BJT 偏壓與小訊號放大器](assets/electronics/ch04_bjt_amplifier.webp)

*原筆記圖：上冊 PDF p101，BJT 偏壓與等效放大電路。*

### 單級比較

| 組態 | 電壓增益 | 輸入阻抗 | 輸出阻抗 | 相位 |
|---|---:|---:|---:|---|
| CE | 大 | 中 | 中高 | 反相 |
| CB | 大 | 低 | 高 | 同相 |
| CC／emitter follower | 約 1 | 高 | 低 | 同相 |

含 emitter degeneration 的 CE，忽略 $r_o$ 時常見近似：
$$A_v\approx-\frac{g_m(R_C\parallel R_L)}{1+g_mR_E}.$$

### 解題步驟

1. DC：電容開路、訊號源歸零，求 $I_C,V_{CE}$。
2. 驗證工作區與最大無失真擺幅。
3. AC 中頻：耦合／旁路電容短路，DC 電源視為 AC ground。
4. 換 hybrid-$\pi$ 模型，求 $R_{in},A_v,R_{out}$。
5. 多級放大器先算 loading，再乘各級有效增益。

### 常見陷阱

- 直接使用 $\beta$ 當電壓增益。
- 忽略下一級輸入電阻對前級集極負載的並聯效果。
- 算 $R_{out}$ 時未將獨立輸入源歸零。
- emitter bypass capacitor 存在時，DC 與 AC 的 $R_E$ 效果不同。

> **考前速記：先 DC 定 Q 點，再 AC 換模型；CE 反相、CB 低輸入、CC 低輸出。**`,

4: String.raw`## Ch5. FET 單級與多級放大器

> 原筆記對照：上冊 PDF p107–146。

### 先決條件

- MOSFET 由 $V_{GS}$ 控制，理想閘極 DC 電流近似為 0。
- 題目若未說明，先確認採用的 $V_T$、$k_n$ 與係數 $1/2$ 定義。

### NMOS 工作區

令 $V_{OV}=V_{GS}-V_T$：

- 截止：$V_{GS}<V_T$。
- triode：$V_{GS}\ge V_T$ 且 $0\le V_{DS}<V_{OV}$。
- saturation：$V_{GS}\ge V_T$ 且 $V_{DS}\ge V_{OV}$。

飽和區常用式：
$$I_D=\frac12k_nV_{OV}^2(1+\lambda V_{DS}),$$
$$g_m=k_nV_{OV}=\frac{2I_D}{V_{OV}},\qquad r_o=\frac1{\lambda I_D}.$$

![MOSFET 結構、工作區與放大電路](assets/electronics/ch05_fet_amplifier.webp)

*原筆記圖：上冊 PDF p121，MOS 結構與偏壓狀態。*

### 單級比較

| 組態 | 對應 BJT | 特性 |
|---|---|---|
| CS | CE | 高增益、反相 |
| CG | CB | 低輸入阻抗、寬頻、同相 |
| CD／source follower | CC | 高輸入、低輸出、增益小於 1 |

### 計算步驟

1. 假設工作區並由 DC 電路求 $I_D,V_{GS},V_{DS}$。
2. 反查 saturation 條件 $V_{DS}\ge V_{OV}$。
3. 求 $g_m,r_o$，建立小訊號模型。
4. gate bias 電阻在 AC 中通常對地並聯。
5. body 未與 source 短接時，加入 body effect 的 $g_{mb}v_{bs}$。

### BJT 與 MOSFET 比較

| | BJT | MOSFET |
|---|---|---|
| 控制 | $V_{BE}$ 指數控制 $I_C$ | $V_{GS}$ 控制通道 |
| 輸入電流 | 有 base current | 理想 gate current 近零 |
| 同電流 $g_m$ | 通常較大 | 視 $V_{OV}$ 而定 |
| 輸入阻抗 | 中高 | 很高 |

### 常見陷阱

- MOS 的 saturation 是放大區，不是 BJT 所稱的飽和狀態。
- 把 $V_{GS}$ 與 $V_{DS}$ 的參考方向畫反。
- 漏掉 channel-length modulation，導致增益被高估。

> **考前速記：先算 $V_{OV}$，再用 $V_{DS}$ 判區；CS 反相、CG 寬頻、CD 緩衝。**`,

5: String.raw`## Ch6. 電流鏡與差動放大器

> 原筆記對照：上冊 PDF p147–201。

### 先決條件

- BJT／MOS 的匹配、輸出電阻與小訊號模型。
- 差動輸入 $v_{id}=v_1-v_2$；共模輸入 $v_{icm}=(v_1+v_2)/2$。

### 基本電流鏡

理想鏡像以相同 $V_{BE}$ 或 $V_{GS}$ 複製參考電流。實際誤差來自：

- BJT base currents。
- Early effect 或 MOS channel-length modulation。
- 元件不匹配與有限 compliance voltage。

改良方向：Widlar 產生小電流；cascode 提高輸出電阻；Wilson 降低誤差。

### 差動對核心

平衡時尾電流平均分配。小訊號差模下，一邊增加、另一邊等量減少；理想尾電流源使共模增益很小。

![差動對的大訊號轉移與小訊號分配](assets/electronics/ch06_differential_pair.webp)

*原筆記圖：上冊 PDF p176，BJT 差動對與輸入輸出波形。*

### 半電路法

- 純差模、完全對稱：對稱面為 AC ground，可分析半邊。
- 純共模：對稱面開路，尾端有限輸出阻抗會影響增益。
- 不對稱負載或單端輸出時，不可未經檢查直接切半。

### CMRR

$$A_d=\frac{v_o}{v_{id}},\qquad A_{cm}=\frac{v_o}{v_{icm}},$$
$$\mathrm{CMRR}=\left|\frac{A_d}{A_{cm}}\right|,qquad \mathrm{CMRR}_{dB}=20\log_{10}\mathrm{CMRR}.$$

### 解題步驟

1. 先求 DC 尾電流與每支管電流。
2. 檢查所有電晶體的工作區與輸出擺幅。
3. 將輸入拆成 differential 與 common-mode。
4. 依對稱性選半電路，求 $A_d,A_{cm}$。
5. 主動負載若把差動電流轉成單端，注意電流相加而非互相抵消。

### 常見陷阱

- 把單端差模增益與雙端差模增益混用，常差一倍。
- 忽略尾電流源有限 $r_o$，錯估共模增益。
- 電流鏡輸出端電壓不足時，鏡像管離開主動／飽和區。

> **考前速記：差模看對稱面接地、共模看尾端；CMRR 要同時知道 $A_d$ 與 $A_{cm}$。**`,

6: String.raw`## Ch7. 積體電路放大器

> 原筆記對照：上冊 PDF p202–266。

### 先決條件

- 電流鏡、差動對、cascode、主動負載與多級 loading。
- IC 中大電阻與大電容昂貴，因此常用電流源與主動負載取代。

### 常見架構

> 差動輸入級 → 高增益級 → 位準移位／驅動 → 輸出級；偏壓網路向各級供應參考電流。

每級角色：

- 輸入級：高輸入阻抗、差動轉單端、抑制共模。
- 增益級：提供主要開迴路增益。
- 輸出級：低輸出阻抗與負載電流。
- 補償電容：建立 dominant pole，換取穩定度。

![多級積體放大器與偏壓網路](assets/electronics/ch07_ic_amplifier.webp)

*原筆記圖：上冊 PDF p266，多級 IC 放大器完整電晶體架構。*

### 增益估算

單級常以
$$A_v\approx-G_mR_{out}$$
快速估算。cascode 主要透過提高 $R_{out}$ 增益；多級總增益要把級間 loading 與回授路徑算入。

### 計算步驟

1. 沿偏壓鏡像找出各支路 DC 電流。
2. 驗證每顆管的 headroom 與工作區。
3. 找訊號主路徑，標出高阻節點。
4. 對各級估 $G_m$ 與 $R_{out}$。
5. 乘接近獨立的級增益，再檢查 loading。
6. 最後檢查輸入共模範圍、輸出擺幅與 slew rate 限制。

### Cascode 比較

| | 一般共源／共射 | Cascode |
|---|---|---|
| 輸出電阻 | 約 $r_o$ | 可提升到約 $g_mr_o^2$ 等級 |
| Miller 效應 | 較大 | 較小 |
| 電壓餘裕 | 較佳 | 較差 |
| 增益／頻寬 | 中 | 高增益、常較寬頻 |

### 常見陷阱

- 只看小訊號增益，不先確認所有管子有足夠電壓餘裕。
- 看到複雜電路就逐顆列式；應先辨認差動對、鏡像、cascode 與輸出級模組。
- 忽略高阻節點上的寄生電容，錯判主極點。

> **考前速記：複雜 IC 先切模組；電流鏡管偏壓、差動對收輸入、高阻節點給增益與主極點。**`,

7: String.raw`## Ch8. 頻率響應

> 原筆記對照：上冊 PDF p267–320。

### 先決條件

- 複數阻抗、transfer function、Bode plot 與小訊號模型。
- 中頻增益不是全頻增益；耦合／旁路電容控制低頻，寄生電容控制高頻。

### 極點與零點

$$H(s)=H_0\frac{\prod_k(1+s/\omega_{z_k})}{\prod_m(1+s/\omega_{p_m})}.$$

- 每個一階 pole 在轉折後增加 $-20$ dB/dec，phase 最終多 $-90^\circ$。
- 每個一階 zero 增加 $+20$ dB/dec。
- dominant pole 決定最先開始下降的區域。

![頻率響應的低通、高通與帶通圖像](assets/electronics/ch08_frequency_response.webp)

*原筆記圖：上冊 PDF p270，頻率選擇性與時域波形。*

### 低頻分析

每顆外接電容各看一次：其他低頻電容先視為短路，求該電容看到的等效電阻，估
$$f_{Li}=\frac1{2\pi R_{eq,i}C_i}.$$
若 pole 相距夠遠，最大者常主導低頻截止；接近時需寫完整 transfer function。

### 高頻與 Miller 定理

跨在輸入與輸出、電壓增益為 $A_v$ 的電容 $C_f$ 可等效為
$$C_{in}=C_f(1-A_v),$$
反相高增益時輸入等效電容會大幅放大，稱 Miller effect。

### OCTC／SCTC

- 高頻 open-circuit time constants：$\omega_H\approx1/\sum R_iC_i$。
- 低頻 short-circuit time constants 可用於估低頻 pole。
- 求每個 $R_i$ 時，獨立源歸零，其他指定電容依方法開路或短路。

### 畫 Bode 步驟

1. 寫出中頻增益與所有 pole／zero。
2. 依頻率排序。
3. 每過一個轉折更新斜率。
4. 在轉折附近用 $\pm3$ dB 與 phase 變化修正。
5. 核對低頻、中心頻段與高頻的極限。

### 常見陷阱

- dB 電壓比用 $20\log_{10}|A|$，功率比才是 $10\log_{10}$。
- 多個接近 pole 時，不能只取最小或最大一個。
- 算 Miller 等效時使用了錯誤增益方向或正負號。

> **考前速記：低頻看外接大電容，高頻看寄生與 Miller；pole 每顆再降 20 dB/dec。**`,

8: String.raw`## Ch9. Feedback

> 原筆記對照：上冊 PDF p321–363。

### 先決條件

- 迴路增益、輸入／輸出阻抗與頻率響應。
- 回授正負要看繞一圈後是否抵銷原誤差，不可只看電路某處的正負號。

### 基本式

負回授：
$$A_f=\frac{A}{1+A\beta},\qquad T=A\beta.$$

若 $|T|\gg1$，$A_f\approx1/\beta$。對放大器參數的敏感度約降低為
$$S_A^{A_f}=\frac1{1+T}.$$

### 四種拓樸

![回授的串聯／並聯混合與取樣](assets/electronics/ch09_feedback_topologies.webp)

*原筆記圖：上冊 PDF p322，四種回授連接方式。*

| 輸入混合 | 輸出取樣 | 放大器型態 | $R_{in}$ | $R_{out}$ |
|---|---|---|---:|---:|
| series | voltage | voltage amp | 增加 | 降低 |
| shunt | current | transresistance | 降低 | 增加 |
| series | current | transconductance | 增加 | 增加 |
| shunt | voltage | current amp | 降低 | 降低 |

### 判型流程

1. 回授網路在輸出端並接量電壓，還是串接量電流？
2. 回到輸入端是串聯相減，還是並聯注入電流？
3. 由此決定阻抗如何改變。
4. 斷迴路求 $T$ 時，要維持原本負載與偏壓條件。

### 穩定度

負回授在某頻率若累積相位達 $-180^\circ$，可能變成正回授。常用：

- phase margin：在 $|T|=1$ 處離 $-180^\circ$ 的距離。
- gain margin：在相位 $-180^\circ$ 處，增益離 0 dB 的距離。

補償的目的不是單純降低增益，而是讓 unity-loop crossing 時保留足夠相位裕度。

### 常見陷阱

- 把 $A_f=A/(1-A\beta)$ 與負回授慣例混用。
- 未先定義 $\beta$ 的方向，迴路增益符號混亂。
- 背阻抗結論卻沒有判斷 series／shunt。

> **考前速記：先看輸出取樣，再看輸入混合；$1+T$ 同時控制增益穩定、失真、頻寬與靈敏度。**`,

9: String.raw`## Ch10. Operational Amplifiers

> 原筆記對照：下冊 PDF p3–39。

### 先決條件

- 理想運放搭配負回授且未飽和時，才能用兩個 golden rules。
- $i_+=i_-=0$；$v_+=v_-$ 是負回授造成的虛短，不是兩端真的短路。

### 標準電路

- 反相：$A_v=-R_f/R_{in}$。
- 非反相：$A_v=1+R_f/R_g$。
- voltage follower：$A_v=1$，作阻抗緩衝。
- 加法器：$v_o=-R_f\sum v_k/R_k$。
- 差動放大器需滿足電阻比匹配，才能抑制共模。
- 積分器：$v_o=-(RC)^{-1}\int v_i dt$。
- 微分器：$v_o=-RC\,dv_i/dt$。

![運算放大器典型閉迴路應用](assets/electronics/ch10_opamp_application.webp)

*原筆記圖：下冊 PDF p14，反相與組合式運放電路。*

### 解題流程

1. 先確認回授路徑是負回授。
2. 暫假設線性工作，使用 $v_+=v_-$ 與輸入電流為 0。
3. 在輸入節點寫 KCL。
4. 求 $v_o$ 後檢查輸出飽和、輸入共模範圍與 slew rate。
5. 若超限，回到飽和或比較器模式分析。

### 非理想限制

| 限制 | 影響 |
|---|---|
| 有限開迴路增益 | 閉迴路增益有誤差 |
| GBW | 高頻增益下降 |
| slew rate | 大訊號斜率受限 |
| input offset | 零輸入仍有輸出誤差 |
| bias current | 電阻上產生額外壓降 |
| output swing/current | 無法到達理想電源軌或驅動過重負載 |

### 常見陷阱

- 正回授、開迴路或飽和時仍硬套虛短。
- 把虛短誤認為有電流從 $+$ 流到 $-$。
- 積分器初始電壓與實用並聯電阻被忽略。

> **考前速記：先判負回授與未飽和，再用虛短；算完一定檢查輸出範圍與 GBW／SR。**`,

10: String.raw`## Ch11. 運算放大器內部電路

> 原筆記對照：下冊 PDF p40–79。

### 先決條件

- 差動對、電流鏡、主動負載、共射／共源增益級與輸出級。
- 複雜運放先辨認模組，不要逐顆電晶體硬算。

### 內部方塊

> 差動輸入 → 差動轉單端／高增益級 → level shift → class-AB 輸出；偏壓與補償貫穿全電路。

![運算放大器內部級聯架構](assets/electronics/ch11_opamp_internal.webp)

*原筆記圖：下冊 PDF p62，內部電晶體級與訊號路徑。*

### 重要規格來源

- input offset voltage：差動對失配。
- input bias／offset current：輸入電晶體偏壓與失配。
- CMRR：差動增益相對共模增益。
- PSRR：電源變動耦合到輸出的程度。
- output swing：飽和壓降與級聯 headroom。

### 內部補償與 slew rate

Miller compensation capacitor $C_c$ 建立 dominant pole。大訊號時 $C_c$ 的充放電受限於內部電流：
$$SR\approx\frac{I_{max}}{C_c}.$$

正弦輸出避免 slew-rate distortion 的條件：
$$2\pi fV_p\le SR.$$

### 分析步驟

1. 從偏壓網路標出各支路電流。
2. 找差動輸入對與主動負載，判斷差動轉單端節點。
3. 找最高阻抗節點與補償電容，估主極點。
4. 找 level shift 與輸出推挽級。
5. 分別檢查小訊號頻寬與大訊號 SR。

### 常見陷阱

- 把 GBW 限制與 slew rate 限制當成同一件事。
- 只算開迴路增益，不看輸入共模範圍與輸出 headroom。
- 忘記偏壓電流補償電阻通常取兩輸入端所見電阻匹配。

> **考前速記：差動輸入給 CMRR，高阻節點給增益，$C_c$ 給主極點，輸出級給電流。**`,

11: String.raw`## Ch12. 輸出級

> 原筆記對照：下冊 PDF p206–214（原檔章節順序與目錄不同）。

### 先決條件

- 輸出級目標：低 $R_{out}$、大電流、足夠擺幅與高效率。
- 判斷導通角：Class A 為 $360^\circ$，B 為 $180^\circ$，AB 介於兩者。

### Class 比較

| 類別 | 靜態功耗 | 失真 | 效率 |
|---|---:|---:|---:|
| A | 高 | 小 | 低 |
| B | 低 | crossover 明顯 | 理想最高 $\pi/4\approx78.5\\%$ |
| AB | 中低 | 較小 | 介於 A、B |

### 互補推挽

NPN／NMOS 負責正半週，PNP／PMOS 負責負半週。Class B 在零交越附近需克服兩管的導通門檻，造成 dead zone；AB 以二極體或 $V_{BE}$ multiplier 預先偏壓。

![Class-AB 互補推挽輸出級](assets/electronics/ch12_output_stage.webp)

*原筆記圖：下冊 PDF p210，互補輸出級與 crossover 補償。*

### 功率計算

對正弦輸出：
$$P_L=\frac{V_{o,rms}^2}{R_L}=\frac{V_p^2}{2R_L}.$$

效率 $\eta=P_L/P_{DC}$；元件最大耗散不一定發生在最大輸出，必須由 $P_Q=P_{supply,Q}-P_{L,Q}$ 對振幅檢查。

### 設計／解題步驟

1. 由供應電壓與飽和壓降找最大輸出擺幅。
2. 由 $R_L$ 算峰值輸出電流。
3. 算負載功率與電源功率。
4. 檢查效率、每顆管耗散與 SOA。
5. 檢查熱穩定；AB 偏壓元件需與輸出管熱追蹤。

### 常見陷阱

- 直接把 $V_{CC}$ 當輸出峰值，忘記電晶體壓降與限流。
- 只看效率，不檢查輸出晶體最大功耗與散熱。
- AB 靜態電流過小仍有 crossover，過大則熱失控風險增加。

> **考前速記：Class B 省功但過零失真；AB 用預偏壓換線性，最後一定算功率與熱。**`,

12: String.raw`## Ch13. Filter

> 原筆記對照：下冊 PDF p80–123。

### 先決條件

- transfer function、pole／zero、Bode plot 與 ideal op amp。
- 濾波器要同時看型態、階數、截止頻率與 $Q$，不能只看電路像不像 RC。

### 標準二階式

低通常寫成
$$H(s)=K\frac{\omega_0^2}{s^2+(\omega_0/Q)s+\omega_0^2}.$$

- $\omega_0$：自然頻率。
- $Q$：峰化與阻尼。
- bandwidth：$BW=\omega_0/Q$（帶通常用）。

### 類型辨認

| $s\to0$ | $s\to\infty$ | 可能型態 |
|---:|---:|---|
| 有限 | 0 | low-pass |
| 0 | 有限 | high-pass |
| 0 | 0 | band-pass |
| 有限 | 有限且中間為 0 | notch／band-reject |

![主動濾波器與二階網路](assets/electronics/ch13_active_filter.webp)

*原筆記圖：下冊 PDF p101，主動濾波器與等效網路。*

### 近似比較

| 近似 | 特點 |
|---|---|
| Butterworth | 通帶最大平坦 |
| Chebyshev | 通帶有 ripple，轉折較陡 |
| Bessel | 群延遲平坦、波形保真佳 |

### 解題步驟

1. 先用 $s=0,\infty$ 判型。
2. 寫節點方程求 $H(s)$。
3. 整理成標準二階式，讀出 $K,\omega_0,Q$。
4. 畫漸近 Bode，再修正共振峰。
5. 多級串接時，總階數相加，但各級 loading 要確認。

### 常見陷阱

- 二階 Butterworth 的總截止點不是每級都任意設成相同 $-3$ dB。
- 把 $f_0$、$\omega_0$ 混用，漏掉 $2\pi$。
- 高 $Q$ 電路對元件誤差敏感，理論值與實際值可能差很多。

> **考前速記：先看 DC／高頻極限判型，再把分母正規化讀 $\omega_0,Q$。**`,

13: String.raw`## Ch14. Signal Generators

> 原筆記對照：下冊 PDF p124–149。

### 先決條件

- 正回授、比較器、Schmitt trigger、積分器與 Barkhausen 條件。
- 啟振條件與穩態振幅條件不同：一開始 loop gain 要略大於 1，穩態再被非線性拉回 1。

### 正弦振盪

Barkhausen 必要條件：
$$|A(j\omega_0)\beta(j\omega_0)|=1,$$
$$\angle A\beta=2k\pi.$$

Wien bridge 在理想對稱 RC 下 $f_0=1/(2\pi RC)$，放大器增益通常需接近 3；實際要有振幅穩定機制。

### 方波／三角波產生器

Schmitt trigger 提供上下臨界值，integrator 以近似定電流充放電。輸出方波回授給積分器形成三角波，三角波跨過門檻後翻轉。

![Schmitt trigger 與積分器振盪器](assets/electronics/ch14_signal_generator.webp)

*原筆記圖：下冊 PDF p140，方波／三角波產生電路。*

### 計算步驟

1. 由正回授分壓求上下切換門檻 $\pm V_T$。
2. 求積分器斜率 $|dv/dt|=|v_{in}|/(RC)$。
3. 由跨越 $2V_T$ 的時間求半週期。
4. 加倍得週期 $T$，再算 $f=1/T$。
5. 檢查 op amp 輸出飽和值與 slew rate 是否足夠。

### 類型比較

| 類型 | 選頻元件 | 輸出 |
|---|---|---|
| Wien bridge | RC lead-lag | 低失真正弦 |
| phase-shift | 多級 RC | 正弦 |
| LC oscillator | tank circuit | 高頻正弦 |
| relaxation | Schmitt + RC | 方波／三角波 |

### 常見陷阱

- 把 $|A\beta|=1$ 當成保證啟振；實際啟動要稍大於 1。
- 用理想積分器斜率，卻忘記輸出實際飽和值。
- 門檻只寫一個，漏掉 hysteresis 的上下兩值。

> **考前速記：正弦振盪看 loop gain 與相位；鬆弛振盪看門檻與充放電時間。**`,

14: String.raw`## Ch15. 數位積體電路

> 原筆記對照：下冊 PDF p150–205、p215–264；Ch12 內容插在兩段之間。

### 先決條件

- Boolean algebra、MOS 開關模型與 inverter transfer characteristic。
- 數位電路仍是類比元件組成；邏輯正確之外，還要看雜訊、延遲與功耗。

### CMOS inverter

- $v_i$ 低：PMOS ON、NMOS OFF，$v_o\approx V_{DD}$。
- $v_i$ 高：PMOS OFF、NMOS ON，$v_o\approx0$。
- 穩態理想上沒有從 $V_{DD}$ 到地的直流通路，靜態功耗低。

![CMOS 開關與輸出電路](assets/electronics/ch15_cmos_logic.webp)

*原筆記圖：下冊 PDF p161，MOS 開關與邏輯輸出級。*

### 雜訊邊界

$$NM_H=V_{OH}-V_{IH},\qquad NM_L=V_{IL}-V_{OL}.$$

$V_{IL},V_{IH}$ 常由 VTC 上斜率等於 $-1$ 的兩點定義。switching threshold $V_M$ 可由 NMOS、PMOS 電流相等求得。

### 功耗與延遲

動態功耗主項：
$$P_{dyn}=\alpha C_LV_{DD}^2f.$$

另有切換期間 short-circuit power 與漏電功耗。傳播延遲常估為
$$t_p\approx0.69R_{eq}C_L.$$

### CMOS 邏輯設計

1. NMOS pull-down network 實現輸出為 0 的條件。
2. PMOS pull-up network 是其 dual：串並互換。
3. 檢查任一穩態輸入下，不可同時形成持續直通路。
4. 依串聯管數調整尺寸，補償等效電阻。

### CMOS 與 TTL

| | CMOS | TTL |
|---|---|---|
| 靜態功耗 | 低 | 較高 |
| 輸入阻抗 | 高 | 較低 |
| 扇出限制 | 多由電容／速度 | 多由輸入電流 |
| ESD | 較敏感 | 相對耐受 |

### 常見陷阱

- 只寫真值表，不檢查 pull-up／pull-down 是否互為 dual。
- 以為 CMOS 完全不耗電；切換與漏電都會耗電。
- 忽略 fan-out 增加 $C_L$，延遲與動態功耗一起變大。

> **考前速記：NMOS 拉低、PMOS 拉高；雜訊看 VTC，速度看 $R_{eq}C_L$，功耗看 $CV^2f$。**`,

15: String.raw`## Ch16. 記憶體電路

> 原筆記對照：下冊 PDF p265–296。

### 先決條件

- decoder、bit line／word line、CMOS inverter 與動態電容。
- 容量表示：$2^k$ words × $n$ bits，需要 $k$ 條位址線與 $n$ 條資料線。

### 記憶體分類

| 類型 | 儲存方式 | 是否揮發 | 特性 |
|---|---|---:|---|
| ROM | 固定連線／可程式元件 | 否 | 讀取為主 |
| SRAM | 交叉耦合 latch | 是 | 快、不需 refresh、面積大 |
| DRAM | 電容電荷 | 是 | 密度高、需 refresh |
| Flash | floating gate | 否 | 可抹寫、寫入較慢 |

### 6T SRAM cell

兩個交叉耦合 inverter 儲存一個 bit，兩顆 access transistor 由 word line 控制，連到互補 bit lines。

![6T SRAM cell 與 bit line 操作](assets/electronics/ch16_sram_cell.webp)

*原筆記圖：下冊 PDF p269，SRAM 儲存單元與差動 bit lines。*

#### 讀取

1. 先將 $BL,\overline{BL}$ 預充電並等化。
2. word line 拉高，cell 對其中一條 bit line 輕微放電。
3. sense amplifier 放大微小差值。
4. cell ratio 必須避免讀取擾動翻轉資料。

#### 寫入

write driver 強制兩條 bit lines 為互補資料，再打開 access transistor；access device 必須能壓過原本儲存狀態。

### DRAM

1T1C cell 以電容有無電荷表示資料。讀取會擾動／破壞原電荷，因此 sense 後需 restore；漏電造成定期 refresh。

### 位址與容量計算

1. 先把總容量拆成 words × bits/word。
2. address lines $=\log_2$(words)。
3. 多顆晶片擴充 word 數用 decoder／chip select；擴充 word width 則平行資料端。
4. row／column multiplexing 可減少 DRAM 位址腳位。

### 常見陷阱

- 把 SRAM 的 read 當成完全無擾動；設計不當會 read upset。
- 把 DRAM refresh 與一般讀取混為一談。
- 容量單位 bit、byte 與 word 混用，導致位址線算錯。

> **考前速記：SRAM 快且不用 refresh；DRAM 密度高但讀後恢復；容量題先拆 words × bits。**`

};
