// 電子學考研筆記｜57 個手機細章版
// 依「劉承電子學筆記（上／下）」重整；電路圖為使用者提供 PDF 的局部裁切。
window.NOTES_DATA = window.NOTES_DATA || {};

(() => {
  const R = String.raw;
  const data = [];
  const add = raw => {
    const [t, src, p, k, x, c, q, m, img = ''] = raw.split('§');
    data.push({ t, src, p, k, x, c, q, m, img });
  };
  const list = value => value.split('¶').map(v => `- ${v}`).join('\n');
  const steps = value => value.split('¶').map((v, i) => `${i + 1}. ${v}`).join('\n');
  const render = n => R`## ${n.t}

> 原筆記對照：${n.src}

### 先決條件

${list(n.p)}

### 核心性質

${list(n.k)}

### 計算步驟

${steps(n.x)}

### 比較與判斷

${list(n.c)}
${n.img ? `\n![${n.t}](${n.img})\n\n*原筆記電路／觀念圖；點圖可放大查看。*\n` : ''}
### 常見陷阱

${list(n.q)}

> **考前速記：${n.m}**`;

  add(R`1-1 KCL／KVL 與節點網孔§上冊 PDF p3–14§會標電壓、電流方向¶熟悉 Ohm 定律與被動符號慣例§KCL：節點電流代數和為 0¶KVL：閉合迴路電壓代數和為 0¶電壓源跨兩個非接地節點形成 supernode；兩網孔共用電流源形成 supermesh§選地並標未知量¶依同一正負規則列式¶補上 supernode 電壓約束或 supermesh 電流約束¶回代檢查極性與功率§節點少、電流源多用節點法¶網孔少、電壓源多用網孔法§受控源不可歸零¶負答案只表示實際方向相反§先定方向再列式；supernode 多電壓約束，supermesh 多電流約束。`);
  add(R`1-2 戴維寧／諾頓與最大功率§上冊 PDF p15–23§端口等效只保證外部的 $v$-$i$ 關係相同¶疊加與等效定理要求線性§$V_{th}=V_{oc}$、$I_N=I_{sc}$、$R_{th}=V_{oc}/I_{sc}$¶來源轉換：$V_s$ 串 $R$ 等效為 $I_s=V_s/R$ 並 $R$¶最大功率時 $R_L=R_{th}$，$P_{L,max}=V_{th}^2/(4R_{th})$§移除負載求 $V_{oc}$¶求 $I_{sc}$ 或端口等效電阻¶獨立電壓源短路、獨立電流源開路¶含受控源時加測試源算 $R_{th}=V_t/I_t$§戴維寧是電壓源串電阻¶諾頓是電流源並電阻§把受控源一起關掉¶求 $R_{th}$ 時把負載留在端口內§開路求電壓、短路求電流；有受控源就用測試源。§assets/electronics/ch01_thevenin_norton.webp`);
  add(R`1-3 訊號量、dB 與兩埠觀念§上冊 PDF p3–23§分辨峰值、峰對峰值、平均值與 RMS¶會積分週期函數§$V_{avg}=T^{-1}\int_0^T v(t)dt$¶$V_{rms}=\sqrt{T^{-1}\int_0^T v^2(t)dt}$，正弦波為 $V_p/\sqrt2$¶電壓比用 $20\log_{10}|A_v|$，功率比用 $10\log_{10}(P_o/P_i)$§先確認題目給的訊號量¶分段求平均或平方平均¶串級增益先相乘，換 dB 後相加¶兩埠先確認輸入與輸出變數§平均值可為 0，RMS 仍可非零¶不同阻抗不能直接由電壓比換成功率比§把 $V_{pp}$ 當 $V_p$¶所有增益都套 $20\log$§先辨訊號量與增益型態；串級在倍數相乘、在 dB 相加。`);

  add(R`2-1 本質半導體、摻雜與載子§上冊 PDF p24–29§知道價帶、導帶、電子與電洞¶半導體整體近似電中性§本質半導體 $n=p=n_i$¶熱平衡滿足 $np=n_i^2$¶導電率 $\sigma=q(n\mu_n+p\mu_p)$§由 donor／acceptor 判材料型態¶以電中性求多數載子¶用 $np=n_i^2$ 求少數載子¶代入 mobility 求導電率§n-type 多數載子是電子¶p-type 多數載子是電洞§把 donor 當成提供電洞¶以為 n-type 整塊帶負電§摻雜定多數載子，$np=n_i^2$ 補出少數載子。`);
  add(R`2-2 漂移、擴散與電流密度§上冊 PDF p29–32§會判濃度梯度方向¶電子移動與傳統電流方向相反§$J_{n,drift}=qn\mu_nE$，$J_{p,drift}=qp\mu_pE$¶電子擴散 $J_{n,diff}=qD_n\,dn/dx$；電洞擴散 $J_{p,diff}=-qD_p\,dp/dx$¶Einstein 關係 $D/\mu=V_T$§畫濃度—位置圖¶分別寫漂移與擴散項¶同載子的兩項相加¶乘截面積得到電流§漂移由電場驅動¶擴散由濃度不均驅動§只背正負號而不畫梯度¶把 mobility 與 diffusion coefficient 當同單位§先畫濃度坡度，再分漂移與擴散。`);
  add(R`2-3 pn 接面、空乏區與偏壓§上冊 PDF p32–35§理解漂移與擴散互相競爭¶空乏區含固定離子電荷§熱平衡時擴散與漂移抵銷¶正偏降低能障並縮窄空乏區¶反偏提高能障並加寬空乏區§標 p、n 端與外加極性¶判外加場是否抵銷內建場¶判能障、空乏寬度與主要電流¶高反向場再判 Zener 或 avalanche§正偏以擴散電流為主¶反偏只有小飽和電流直到崩潰§把 p 端接負當正偏¶以為反偏完全沒電流§正偏降能障、反偏升能障；空乏區寬度與接面電容反向變化。`);
  add(R`2-4 MOS 電容與臨界電壓§上冊 PDF p35–38§先以 p-type substrate 的 NMOS 思考¶gate oxide 理想上不傳 DC 電流§正閘壓使表面經歷耗盡、反轉¶$V_{GS}>V_T$ 後建立通道¶$V_{OV}=V_{GS}-V_T$ 決定通道強度§標 gate、oxide、body、source 電位¶判 accumulation／depletion／inversion¶求 $V_T$ 與 $V_{OV}$¶$V_{SB}\ne0$ 時檢查 body effect§MOS 電容描述表面電荷¶MOSFET 還需 source／drain 才有通道電流§把臨界電壓與熱電壓混用¶忽略 body 未接 source§閘極電場控制表面；先求臨界，再看 overdrive。§assets/electronics/ch02_device_structure.webp`);

  add(R`3-1 二極體模型與工作點§上冊 PDF p39–45§理解 pn 接面¶模型精度要配合題目§理想 ON 時 $v_D=0$¶定壓降模型常取矽二極體 $0.7\text{ V}$¶指數模型 $i_D=I_S(e^{v_D/(nV_T)}-1)$，小訊號 $r_d=nV_T/I_D$§先判 DC 大訊號或 AC 小訊號¶選模型並畫等效元件¶由負載線求 Q-point¶小訊號題再由 $I_D$ 求 $r_d$§定壓降適合手算判態¶指數模型適合偏壓與溫度分析§未求偏壓就直接算 $r_d$¶在崩潰區套正向指數式§先選模型、求 Q 點，再線性化。`);
  add(R`3-2 二極體電路判態§上冊 PDF p45–50§熟悉 KCL／KVL¶多顆二極體可能有多組狀態§核心是「假設—求解—驗證」¶理想 ON 要有正向電流¶OFF 要滿足未達正向導通門檻§標每顆 $v_D,i_D$ 正方向¶假設 ON／OFF 並換等效模型¶解線性電路¶逐顆反查，不符就翻轉重算§ON 驗證看電流¶OFF 驗證看端電壓§算完沒有回查假設¶符號方向與 $v_D$ 定義不一致§每題都寫 ON／OFF 假設，最後一定做一致性檢查。`);
  add(R`3-3 整流、濾波與峰值檢波§上冊 PDF p50–58§會判導通區間與正弦峰值¶電容電壓不能瞬間跳變§半波每週期導通一次，全波導通兩次¶橋式路徑通常串兩顆二極體¶小漣波 $\Delta V\approx I_L/(f_rC)$§畫每半週導通路徑¶求電容充電峰值¶估截止期間放電斜率¶用漣波頻率求 $\Delta V$§半波 $f_r=f$¶全波／橋式 $f_r=2f$§橋式只扣一顆壓降¶把所有漣波頻率都當電源頻率§先數每週期充電幾次；漣波看負載電流與放電時間。§assets/electronics/ch03_rectifier.webp`);
  add(R`3-4 Zener 穩壓與限幅／箝位§上冊 PDF p58–67§會做二極體判態與功率檢查¶Zener 有最小維持電流與最大功率§穩壓時 $I_R=I_L+I_Z$¶Zener 功率 $P_Z=V_ZI_Z$¶clipper 限幅，clamper 平移 DC 位準§假設 Zener 崩潰並取 $v_o\approx V_Z$¶求 $I_R,I_L,I_Z$¶檢查電流範圍與功率¶限幅／箝位分導通區間畫波形§clip 改變超過門檻部分¶clamp 理想上保留峰對峰值§只查電壓不查功率¶把 clamper 畫成 clipper§Zener 先做電流分配再驗功率；clip 限幅、clamp 平移。`);

  add(R`4-1 BJT 偏壓與工作區§上冊 PDF p68–78§NPN 主動區需 BE 正偏、BC 反偏¶DC 與 AC 要分開§$I_C\approx I_Se^{V_{BE}/V_T}$，常用 $I_C=\beta I_B$¶截止、主動、飽和三工作區¶Q-point 要保留上下擺幅§DC 時令耦合／旁路電容開路¶求 $I_C,V_E,V_C,V_{CE}$¶反查工作區¶由負載線估無失真擺幅§分壓加 emitter resistor 比固定偏壓穩定¶放大使用主動區§未驗區域就用 $I_C=\beta I_B$¶DC 把旁路電容當短路§先求 Q 點再談增益；$V_{CE}$ 與接面偏壓一起判區。`);
  add(R`4-2 hybrid-π 小訊號模型§上冊 PDF p78–88§先知道 DC $I_C$¶中頻時 DC 電源為 AC ground§$g_m=I_C/V_T$，$r_\pi=\beta/g_m$，$r_o\approx V_A/I_C$¶受控源電流為 $g_mv_\pi$¶emitter degeneration 降增益但增線性§由 Q-point 算小訊號參數¶畫 hybrid-$\pi$ 模型¶加入偏壓網路與負載¶求 $R_{in},A_v,R_{out}$§T-model 適合從 emitter 看入¶hybrid-$\pi$ 適合節點分析§把 $\beta$ 當電壓增益¶求 $R_{out}$ 沒歸零輸入源§小訊號參數由 Q 點決定；畫模型前先處理電容與 AC ground。`);
  add(R`4-3 CE／CB／CC 單級比較§上冊 PDF p88–101§會 hybrid-$\pi$ 模型¶端口阻抗從指定端看入§CE 高增益、反相¶CB 低輸入、同相、寬頻¶CC 高輸入、低輸出、增益略小於 1§辨認 AC common 端¶畫中頻模型¶求有效負載與增益¶檢查阻抗、相位§CE 常見 $A_v\approx-g_m(R_C\parallel R_L)$¶CC 適合作緩衝§只憑畫法命名、不看 AC common¶漏掉訊號源與負載分壓§CE 取增益、CB 取寬頻、CC 取緩衝。§assets/electronics/ch04_bjt_amplifier.webp`);
  add(R`4-4 多級放大器與增益估算§上冊 PDF p101–106§每級能獨立求輸入、輸出阻抗¶後級輸入阻抗是前級負載§總增益是各級「含 loading」有效增益乘積¶直接耦合會互相影響 DC 偏壓¶級數增加也增加極點§由最後級往前算輸入阻抗¶並入前級輸出負載¶逐級求有效增益¶相乘並查各級擺幅§CE 接 CE 反相兩次後同相¶前級取增益、後級 follower 驅動§先算空載增益再直接相乘¶只查最後輸出是否削波§由後往前處理 loading，再由前往後乘有效增益。`);

  add(R`5-1 MOSFET 工作區與偏壓§上冊 PDF p107–119§理想 gate DC 電流近零¶確認 $k_n$ 是否含 $1/2$§$V_{OV}=V_{GS}-V_T$¶triode：$0\le V_{DS}<V_{OV}$¶saturation：$V_{DS}\ge V_{OV}$，$I_D=\tfrac12k_nV_{OV}^2(1+\lambda V_{DS})$§由偏壓求 $V_{GS}$¶假設 saturation 解 $I_D$¶求 $V_{DS},V_{OV}$¶反查區域，不符改式重算§MOS saturation 是類比放大區¶圖示閱讀順序：先比較 $V_{GS}$ 與 $V_T$，再比較 $V_{DS}$ 與 $V_{GS}-V_T$§只看 $V_{GS}>V_T$ 就判 saturation¶畫反 $V_{GS},V_{DS}$ 方向§先求 $V_{OV}$，再用 $V_{DS}$ 判 triode 或 saturation。§assets/electronics/ch05_mosfet_regions_visual.png`);
  add(R`5-2 MOSFET 小訊號模型§上冊 PDF p119–128§已求 DC $I_D,V_{OV}$¶中頻將 DC 電源設 AC ground§$g_m=2I_D/V_{OV}$，$r_o=1/(\lambda I_D)$¶小訊號電流含 $g_mv_{gs}$¶有 body effect 時另含 $g_{mb}v_{bs}$§由 Q-point 求 $g_m,r_o$¶畫受控源與 $r_o$¶把 gate bias 電阻視為對地¶列式求增益與端口阻抗§忽略 $\lambda$ 會高估增益¶source degeneration 類似 BJT emitter degeneration§gate current 為 0 就說 $R_{in}=\infty$¶body 未接 source 卻漏 $g_{mb}$§MOS 小訊號也先靠 Q 點定參數；別漏 $r_o$ 與 body effect。`);
  add(R`5-3 CS／CG／CD 單級比較§上冊 PDF p128–141§熟悉 MOS 小訊號¶用 AC common 端辨認組態§CS 高增益、反相¶CG 低輸入、同相、Miller 小¶CD 高輸入、低輸出、增益小於 1§辨認 common 端¶畫中頻模型¶求有效負載與增益¶檢查阻抗與相位§CS 對應 CE¶CG 對應 CB，CD 對應 CC§把 source follower 當增益恰為 1¶忽略 gate bias network§CS 取增益、CG 取寬頻、CD 取緩衝。§assets/electronics/ch05_fet_amplifier.webp`);
  add(R`5-4 多級放大器與 BJT／MOS 比較§上冊 PDF p141–146§會處理級間 loading¶兩類單級增益都常近似 $-g_mR_{out}$§同電流下 BJT $g_m$ 通常較大¶MOS 輸入阻抗高、易積體化¶兩者都因 Early／channel-length modulation 有有限 $r_o$§由後往前求輸入阻抗¶並入前級負載¶逐級查 DC headroom 與 AC 擺幅¶再比較增益、功耗與頻寬§BJT 強在轉導¶MOS 強在輸入阻抗與整合§只比 $\beta$ 與 gate current¶多級只乘空載增益§BJT 強轉導，MOS 強輸入與整合；多級仍先解 loading。`);

  add(R`6-1 基本／Widlar／Wilson 電流鏡§上冊 PDF p147–162§元件需匹配¶輸出管要有足夠 compliance voltage§基本鏡以相同 $V_{BE}$ 或 $V_{GS}$ 複製電流¶Widlar 產生小電流¶Wilson 降低 base-current 誤差，cascode 提高 $R_{out}$§由參考支路求電流¶加入 base current 或 $\lambda$ 修正¶依面積／尺寸比縮放¶檢查輸出端最低電壓§基本鏡簡單但誤差大¶Wilson 精準，cascode 高阻但吃 headroom§只用尺寸比不修 base current¶輸出電壓不足仍假設鏡像§先算參考、再修誤差、最後查 compliance。`);
  add(R`6-2 差動對大訊號與尾電流§上冊 PDF p162–181§$v_{id}=v_1-v_2$，$v_{icm}=(v_1+v_2)/2$¶先假設元件匹配§$v_{id}=0$ 時尾電流平均分配¶差動輸入使電流一增一減¶輸入過大時電流幾乎全轉向一側§由尾電流求每支 DC 電流¶查兩管與尾源 headroom¶求大訊號電流分配¶由負載轉成輸出電壓§差模改變電流差¶共模理想上不改分配§把尾電流當每邊電流¶忽略輸入共模範圍§平衡時各半尾電流；差動訊號做電流轉向。§assets/electronics/ch06_differential_pair.webp`);
  add(R`6-3 差模半電路與小訊號增益§上冊 PDF p181–192§電路與激勵都要對稱¶分清單端與雙端輸出§純差模兩輸入為 $\pm v_{id}/2$¶對稱面為 AC ground¶雙端輸出增益常為單端兩倍§把差動輸入拆成正負各半¶沿對稱面切半接地¶求半邊單端增益¶依輸出定義合成§電阻負載直接轉電流¶主動負載可提高增益並轉單端§每邊都施加整個 $v_{id}$¶單端、雙端公式混用§差模輸入各半、對稱面接地；最後依輸出定義決定倍率。`);
  add(R`6-4 共模增益與 CMRR§上冊 PDF p192–201§共模時兩輸入同相同幅¶尾電流源有限 $r_o$ 是關鍵§$A_d=v_o/v_{id}$，$A_{cm}=v_o/v_{icm}$¶$\mathrm{CMRR}=|A_d/A_{cm}|$¶$\mathrm{CMRR}_{dB}=20\log_{10}\mathrm{CMRR}$§建立共模半電路¶正確換算尾端阻抗¶求 $A_{cm}$¶以相同輸出定義的 $A_d$ 算 CMRR§提高尾源 $r_o$ 可降低共模增益¶失配會把共模轉成差模§$A_d$、$A_{cm}$ 使用不同輸出定義¶忽略尾端有限阻抗§CMRR 必須用同一輸出定義；尾端越理想越好。`);

  add(R`7-1 主動負載與增益級§上冊 PDF p202–225§熟悉電流鏡與輸出電阻¶IC 中大電阻面積昂貴§主動負載以高 $R_{out}$ 提高 $A_v\approx-G_mR_{out}$¶鏡像負載可把差動轉單端¶高阻節點也是主要寄生 pole 位置§沿偏壓鏡找 DC 電流¶追小訊號電流方向¶求輸出節點並聯電阻¶估 $G_mR_{out}$§被動負載 headroom 好¶主動負載增益高但餘裕緊§只看 DC 不追小訊號鏡像¶看錯多個 $r_o$ 串並聯§主動負載靠高輸出電阻換增益；先追電流，再算節點阻抗。`);
  add(R`7-2 Cascode 與疊接電流鏡§上冊 PDF p225–245§理解有限 $r_o$ 限制增益¶疊管會消耗電壓餘裕§cascode 固定下管輸出電壓¶$R_{out}$ 可升至 $g_mr_o^2$ 等級¶Miller effect 變小§先做 DC headroom¶找共同閘／基極管的局部回授¶輸出端加測試源求 $R_{out}$¶再估增益§一般 cascode 高增益但擺幅小¶wide-swing 以偏壓降低 compliance§直接套 $g_mr_o^2$ 不看拓樸¶高增益就忽略輸出擺幅§cascode 用 headroom 換輸出電阻、增益與頻寬。`);
  add(R`7-3 多級 IC 放大器與輸出電阻§上冊 PDF p245–266§能辨認差動、增益、位準移位、輸出級¶複雜電路先切模組§典型路徑：差動輸入→高增益→驅動→輸出¶偏壓網路供參考電流¶補償電容通常跨高增益級§標各支路 DC 電流¶找訊號主路徑與高阻節點¶逐級估 $G_m,R_{out}$ 與 loading¶查共模範圍、擺幅、頻寬、SR§輸入級重 CMRR¶增益級重高阻，輸出級重電流§逐顆列式失去模組結構¶只算增益不查 headroom§先切模組，再追偏壓、訊號與高阻節點。§assets/electronics/ch07_ic_amplifier.webp`);

  add(R`8-1 極點、零點與 Bode 圖§上冊 PDF p267–281§會複數阻抗與 transfer function¶phase 要逐項相加§$H(s)=H_0\prod(1+s/\omega_z)/\prod(1+s/\omega_p)$¶一階 pole 使斜率再降 20 dB/dec¶一階 zero 使斜率增加 20 dB/dec§因式分解 transfer function¶依頻率排序 poles／zeros¶逐轉折更新斜率¶修正轉折附近幅相§pole 降斜率¶zero 升斜率；右半平面 zero 相位方向不同§rad/s 與 Hz 混用¶只畫幅度不查相位§先排序轉折；遇 pole 再降 20，遇 zero 加回 20 dB/dec。§assets/electronics/ch08_frequency_response.webp`);
  add(R`8-2 低頻截止與耦合／旁路電容§上冊 PDF p281–294§中頻時耦合與旁路電容近似短路¶低頻下降來自外接大電容§$f_i=1/(2\pi R_{eq,i}C_i)$¶耦合電容形成高通¶旁路電容控制退化程度§選一顆電容並歸零獨立源¶其他低頻電容依方法視為短路¶求 $R_{eq}$ 與 $f_i$¶相近 poles 要寫完整式§耦合電容影響傳遞¶旁路電容影響局部回授§只看電容大小不看所見電阻¶多 pole 接近仍只取最大者§逐顆看所見電阻；主導的是最大轉折頻率，不一定最小電容。`);
  add(R`8-3 高頻模型與 Miller 效應§上冊 PDF p294–309§高頻不能忽略寄生電容¶跨輸入輸出的電容會被增益放大§$C_{in}=C_f(1-A_v)$¶反相高增益使輸入等效電容大增¶cascode 可抑制 Miller effect§畫高頻小訊號模型¶找跨高增益節點的電容¶依增益方向做 Miller 分割¶再求各節點 time constant§CE／CS 的 Miller 明顯¶CB／CG 與 cascode 較小§用增益絕對值而漏正負¶分割後又保留原電容§高頻先找跨高增益的電容；反相增益會放大輸入電容。`);
  add(R`8-4 OCTC／SCTC 與頻寬估算§上冊 PDF p309–320§會歸零獨立源¶知道其他電容該開路或短路§高頻 OCTC：$\omega_H\approx1/\sum R_iC_i$¶低頻可用 short-circuit time constants¶最大 time constant 常形成 dominant pole§列出所有相關電容¶依方法求各 $R_i$¶計算並加總 time constants¶換成 $f=\omega/(2\pi)$ 驗算§OCTC 適合估上截止¶低頻常逐顆外接電容分析§OCTC 時把其他電容短路¶把 $\omega$ 直接當 Hz§先確認 open 或 short time constant；最後檢查 rad/s 與 Hz。`);

  add(R`9-1 迴路增益與回授基本式§上冊 PDF p321–330§先定義前向增益 $A$ 與回授因子 $\beta$¶回授正負要繞完整迴路判斷§負回授 $A_f=A/(1+A\beta)$，$T=A\beta$¶$|T|\gg1$ 時 $A_f\approx1/\beta$¶敏感度 $S_A^{A_f}=1/(1+T)$§標出加總點與取樣點¶定義誤差信號方向¶由方塊關係解 $A_f$¶檢查低頻與 $T\to0$ 極限§負回授降低增益但改善穩定性¶正回授可用於比較器與振盪器§混用 $1+A\beta$ 與 $1-A\beta$ 慣例¶沒先定義 $\beta$ 方向§先定義符號再套式；$1+T$ 是所有負回授效果的核心。`);
  add(R`9-2 四種回授拓樸§上冊 PDF p330–342§會分辨輸入電壓、輸入電流¶會從輸出端看取樣方式§輸入 series 混合提高 $R_{in}$，shunt 混合降低 $R_{in}$¶輸出 voltage 取樣降低 $R_{out}$，current 取樣提高 $R_{out}$¶四組合對應電壓、跨阻、轉導與電流放大器§先看輸出端是並接量電壓或串接量電流¶再看輸入端是串聯相減或並聯注入¶決定放大器型態¶由 $1+T$ 修正輸入輸出阻抗§series／shunt 看連接，不看元件名稱¶取樣與混合要分兩步判§背結論但判錯拓樸¶由訊號方向猜而不看連接§先看輸出取樣，再看輸入混合；兩步決定四種拓樸。§assets/electronics/ch09_feedback_topologies.webp`);
  add(R`9-3 回授對增益、阻抗與頻寬§上冊 PDF p342–351§已能判四種拓樸¶迴路增益需在目標頻帶內夠大§負回授使閉迴路增益對元件變化較不敏感¶單主極點近似下頻寬約放大 $1+T_0$ 倍¶非線性失真與雜訊的改善取決於它是否位於迴路內§先求無回授 $A$ 與 $\beta$¶算低頻 $T_0$¶求 $A_f$ 與敏感度¶依 series／shunt 修正阻抗並估頻寬§增益降低與頻寬增加近似維持 gain-bandwidth¶迴路外的雜訊不會自動被抑制§所有阻抗都乘 $1+T$¶忽略 $T$ 隨頻率下降§回授不是免費增益；它用開迴路增益換精準、頻寬與線性。`);
  add(R`9-4 穩定度、phase margin 與補償§上冊 PDF p351–363§會畫 loop-gain Bode 圖¶理解 $-180^\circ$ 時負回授可能轉正§phase margin 是 $|T|=1$ 處離 $-180^\circ$ 的距離¶gain margin 是相位 $-180^\circ$ 處離 0 dB 的距離¶補償要讓 unity-loop crossing 前斜率與相位可控§正確斷迴路並維持原負載、偏壓¶畫 $|T|$ 與相位¶找 0 dB crossing 讀 PM¶找 $-180^\circ$ 讀 GM¶不足時建立 dominant pole 或使用 lead compensation§dominant-pole 補償穩但會降頻寬¶phase-lead 可增加相位裕度§只看閉迴路增益判穩定¶斷迴路後改變原電路條件§穩定度看 loop gain；0 dB 處一定讀 phase margin。`);

  add(R`10-1 理想運放與虛短虛斷§下冊 PDF p3–10§只有負回授且未飽和才可用虛短¶理想輸入電流為 0§虛斷：$i_+=i_-=0$¶虛短：線性負回授下 $v_+=v_-$¶兩輸入端不是實際短路，沒有電流互通§先判回授路徑正負¶暫設線性工作¶使用虛短、虛斷列 KCL¶求輸出後檢查供應軌與共模範圍§開迴路／正回授常作比較器¶負回授才作線性放大§飽和時仍硬套 $v_+=v_-$¶把虛短理解成兩端有電流§先判負回授與未飽和，再用兩條 golden rules。`);
  add(R`10-2 反相／非反相／加總與差動§下冊 PDF p10–22§熟悉虛短虛斷與節點 KCL¶電阻比決定閉迴路增益§反相 $A_v=-R_f/R_{in}$¶非反相 $A_v=1+R_f/R_g$¶加法器 $v_o=-R_f\sum v_k/R_k$¶差動放大器要電阻比匹配才抑制共模§先找虛地或虛等位節點¶在反相端寫 KCL¶整理輸入各項係數¶查輸出是否飽和§反相輸入阻抗約為 $R_{in}$¶非反相輸入阻抗理想上極高§把非反相公式用在正回授¶差動電阻比不匹配仍宣稱共模完全抵銷§運放基本題幾乎都是在反相端寫 KCL，最後查飽和。§assets/electronics/ch10_opamp_application.webp`);
  add(R`10-3 積分器、微分器與儀表放大器§下冊 PDF p22–32§會用電容阻抗 $1/(sC)$¶知道理想積分器需要初始條件§積分器 $v_o=-(RC)^{-1}\int v_i dt$¶微分器 $v_o=-RC\,dv_i/dt$¶儀表放大器以高輸入阻抗與精密電阻比取得高 CMRR§在 $s$ 域以阻抗比求 $H(s)$¶積分器加入初值或實用漏電阻¶微分器加入限頻元件¶儀表放大器分級求差模增益§理想微分器放大高頻雜訊¶實用積分器需限制 DC 增益避免漂移§忽略積分器初始電壓¶儀表放大器電阻失配仍假設高 CMRR§積分器怕 DC 漂移，微分器怕高頻雜訊；實用電路都要限頻。`);
  add(R`10-4 非理想限制與飽和／slew rate§下冊 PDF p32–39§理想解只是第一步¶要知道供應電壓與規格§有限開迴路增益造成閉迴路誤差¶GBW 限制小訊號高頻增益¶slew rate 限制大訊號最大斜率¶offset、bias current 與輸出電流也造成誤差§先用理想模型求需求輸出¶查 output swing 與輸出電流¶用閉迴路 noise gain 估頻寬¶用 $2\pi fV_p\le SR$ 查大訊號¶GBW 是小訊號頻率限制¶SR 是大訊號斜率限制§把 GBW 與 SR 當同一件事¶輸出超軌仍保留線性答案§理想解算完必查軌、電流、GBW、SR 與輸入共模。`);

  add(R`11-1 運放內部三級架構§下冊 PDF p40–62§熟悉差動對、電流鏡與輸出級¶複雜電路先辨認模組§差動輸入級提供高輸入與 CMRR¶第二級提供主要電壓增益¶Class-AB 輸出級提供低輸出阻抗與負載電流§從輸入端找匹配差動對¶沿主動負載找差動轉單端節點¶找高增益級與補償電容¶找 level shift 與互補輸出§每級角色不同，不應逐顆孤立分析¶偏壓網路貫穿所有級§看到晶體管多就失去訊號主路徑¶把偏壓支路當訊號增益路徑§輸入收差動、中央給增益、輸出給電流；先切三級。§assets/electronics/ch11_opamp_internal.webp`);
  add(R`11-2 輸入級、增益級與輸出級§下冊 PDF p62–70§已能辨認內部模組¶了解 headroom 與輸出擺幅§輸入差動對失配造成 offset¶主動負載與高阻節點決定大部分開迴路增益¶輸出推挽決定負載能力、靜態電流與交越失真§沿偏壓鏡求各級 DC 電流¶查輸入共模範圍¶估各級 $G_mR_{out}$¶查輸出級最大擺幅與電流§輸入級重 matching／CMRR¶增益級重 $R_{out}$，輸出級重 drive§只算開迴路增益不查共模範圍¶忽略內部節點先飽和§每級都要同時查 DC 工作區與 AC 任務。`);
  add(R`11-3 頻率補償、slew rate 與規格§下冊 PDF p70–79§會頻率響應與回授穩定度¶知道補償電容所在高阻節點§Miller 補償 $C_c$ 建立 dominant pole¶$SR\approx I_{max}/C_c$¶offset、CMRR、PSRR、GBW、output swing 分別來自不同內部限制§找 $C_c$ 與充放電電流路徑¶估主極點與 unity-gain frequency¶以 $I/C$ 算 SR¶將需求正弦用 $2\pi fV_p$ 比較§GBW 描述小訊號¶SR 描述大訊號，兩者都可能先限制§只靠 GBW 判大訊號失真¶把所有規格歸因於同一級§$C_c$ 換穩定也限制速度；小訊號看 GBW，大訊號看 SR。`);

  add(R`12-1 Class A／B／AB／C 比較§下冊 PDF p206–209§輸出級目標是低 $R_{out}$、大電流與效率¶導通角是分類核心§Class A 導通 $360^\circ$、線性佳但靜態功耗高¶Class B 每管 $180^\circ$、效率高但有 crossover¶Class AB 介於兩者；Class C 小於 $180^\circ$ 且需選頻負載§先由偏壓判靜態電流¶判每管導通角¶估輸出波形與失真¶再算 DC 功率與效率§A 重線性¶B／AB 重效率；C 常用在調諧 RF§只看名稱不看偏壓¶認為 AB 完全沒有靜態功耗§Class 看導通角；A 換線性，B 換效率，AB 折衷。`);
  add(R`12-2 互補推挽與交越失真§下冊 PDF p209–212§熟悉 emitter／source follower¶NPN／NMOS 與 PNP／PMOS 負責相反半週§Class B 在零交越需克服兩管導通門檻，形成 dead zone¶Class AB 用二極體或 $V_{BE}$ multiplier 預偏壓¶熱追蹤避免靜態電流失控§分正、負、零交越三區判導通¶畫輸入輸出轉移¶設定偏壓使兩管在零附近微導通¶檢查靜態電流與熱穩定§B 靜態功耗低但交越失真大¶AB 以靜態功耗換線性§預偏壓過小仍失真¶預偏壓過大造成熱失控§推挽題一定分三區；AB 的關鍵是偏壓與熱追蹤。§assets/electronics/ch12_output_stage.webp`);
  add(R`12-3 輸出功率、效率與熱耗散§下冊 PDF p212–214§會用 RMS 算負載功率¶知道輸出峰值小於供應軌§正弦負載功率 $P_L=V_p^2/(2R_L)$¶效率 $\eta=P_L/P_{DC}$¶理想 Class B 最大效率 $\pi/4\approx78.5\%$§由供應軌與飽和壓降求最大 $V_p$¶由 $R_L$ 求峰值電流¶算 $P_L,P_{DC},\eta$¶查每管耗散、SOA 與散熱§最大晶體耗散不一定發生在最大輸出¶效率高也不代表不用散熱§直接把 $V_{CC}$ 當輸出峰值¶只算總功率不分配到每顆管§先求可用擺幅與峰值電流，再算功率、效率和熱。`);

  add(R`13-1 一、二階濾波器標準式§下冊 PDF p80–95§會 transfer function 與 Bode 圖¶分清 $f$ 與 $\omega$§一階 pole 分母為 $1+s/\omega_p$¶二階低通 $H(s)=K\omega_0^2/[s^2+(\omega_0/Q)s+\omega_0^2]$¶帶通常有 $BW=\omega_0/Q$§寫節點方程求 $H(s)$¶將分母最高次係數正規化¶與標準式比對 $K,\omega_0,Q$¶查 $s=0,\infty$ 極限§一階每 pole 20 dB/dec¶二階遠端斜率 40 dB/dec§分母未正規化就讀 $Q$¶$f_0,\omega_0$ 漏 $2\pi$§先正規化分母，再讀 $K,\omega_0,Q$。`);
  add(R`13-2 LP／HP／BP／Notch 辨認§下冊 PDF p95–108§不必先完整化簡也能看高低頻極限¶知道電容在 DC 開路、高頻近似短路§$H(0)$ 有限且 $H(\infty)=0$ 為 low-pass¶$H(0)=0$ 且高頻有限為 high-pass¶兩端皆 0 常為 band-pass；中間有 zero 為 notch§先令 $s=0$ 看 DC 路徑¶再令 $s\to\infty$ 看高頻路徑¶找分子 zeros¶最後由 pole 數判階數與斜率§band-pass 強調一段頻帶¶notch 只壓掉一段頻帶§只看電路長相判型¶忽略運放反相造成符號但不改濾波型態§先看 DC 與無限高頻，再看中間 zero；不用一開始就硬展開。§assets/electronics/ch13_active_filter.webp`);
  add(R`13-3 Butterworth／Chebyshev 與設計§下冊 PDF p108–123§已能讀 $\omega_0,Q$¶實際元件有容差與 loading§Butterworth 通帶最大平坦¶Chebyshev 允許 ripple 換更陡轉折¶Bessel 群延遲平坦、波形保真佳§由規格決定型態與所需階數¶查標準化 pole／$Q$¶做頻率與阻抗縮放¶分解成一、二階級並查 loading§Butterworth 重幅度平坦¶Chebyshev 重選擇性，Bessel 重時域波形§多級每級都任意設同一 $-3$ dB¶高 $Q$ 卻忽略元件誤差§先選近似再分級；總規格不是每級規格的直接複製。`);

  add(R`14-1 Barkhausen 條件與正弦振盪§下冊 PDF p124–132§理解正回授與 loop gain¶啟振與穩態是兩個階段§穩態必要條件 $|A(j\omega_0)\beta(j\omega_0)|=1$¶相位條件 $\angle A\beta=2k\pi$¶啟動時 loop gain 要略大於 1，非線性再把振幅穩定§求回授網路相位為 0 的頻率¶算該頻率的 $|\beta|$¶設定放大器增益使啟動 $|A\beta|>1$¶檢查振幅穩定機制§Barkhausen 是必要條件，不保證一定啟振¶穩態增益會被非線性調回 1§把等於 1 當啟動保證¶忽略電源雜訊／初始擾動與飽和§先用相位選頻，再用增益判啟動，最後看振幅怎麼穩。`);
  add(R`14-2 Wien bridge／phase-shift 振盪器§下冊 PDF p132–139§會 RC 網路 transfer function¶運放必須有正回授路徑§對稱 Wien bridge 的 $f_0=1/(2\pi RC)$，放大器穩態增益約 3¶RC phase-shift 用多級 RC 累積 $180^\circ$，反相放大器再補 $180^\circ$¶燈泡、二極體或 AGC 可穩定振幅§由 RC 網路求零相位頻率¶求該頻率的衰減 $\beta$¶令放大器增益略大於 $1/\beta$ 啟振¶檢查輸出限幅與失真§Wien bridge 低失真正弦常見¶phase-shift 不需電感但所需增益較大§只背 $f_0$ 不查元件是否對稱¶增益固定過大造成削波§RC 網路同時決定頻率與所需增益；啟動後要有振幅控制。`);
  add(R`14-3 Schmitt trigger 與方波／三角波§下冊 PDF p139–149§會比較器、hysteresis 與積分器¶輸出飽和值決定實際斜率與門檻§Schmitt trigger 提供上下門檻¶integrator 以近似定斜率充放電¶三角波跨門檻時比較器翻轉，形成週期§由正回授分壓求 $V_{T+},V_{T-}$¶求積分器斜率 $|dv/dt|=|v_{in}|/(RC)$¶由跨越兩門檻的時間求半週期¶加倍得 $T$ 並檢查 SR§Schmitt 單獨輸出方波¶Schmitt 加 integrator 同時得到方波與三角波§只寫一個門檻¶用理想供應軌而非實際飽和值§鬆弛振盪只做兩件事：求門檻、求走過門檻的時間。§assets/electronics/ch14_signal_generator.webp`);

  add(R`15-1 CMOS inverter 靜態特性§下冊 PDF p150–170§會 MOS 開關與工作區¶輸出轉移曲線 VTC 是核心§輸入低：PMOS ON、NMOS OFF，輸出近 $V_{DD}$¶輸入高：PMOS OFF、NMOS ON，輸出近 0¶切換區兩管同時導通，切換點由電流相等決定§分輸入低、中、高區域¶逐區判兩管工作區¶令 $I_{Dn}=|I_{Dp}|$ 求 $V_M$¶畫 VTC 並標 $V_{OH},V_{OL}$§理想穩態 CMOS 幾乎無直通 DC 功耗¶切換區有 short-circuit current§把 PMOS 條件符號寫反¶只畫真值表不看 VTC§CMOS inverter 先分三區；切換點用 NMOS、PMOS 電流相等。§assets/electronics/ch15_cmos_logic.webp`);
  add(R`15-2 雜訊邊界與邏輯準位§下冊 PDF p170–182§能從 VTC 找斜率¶知道輸入、輸出邏輯準位定義不同§$NM_H=V_{OH}-V_{IH}$¶$NM_L=V_{IL}-V_{OL}$¶$V_{IL},V_{IH}$ 常由 VTC 上斜率 $-1$ 的兩點定義§從 VTC 讀 $V_{OH},V_{OL}$¶找斜率為 $-1$ 的 $V_{IL},V_{IH}$¶計算高低 noise margin¶以較小者評估可靠度§對稱設計希望 $NM_H\approx NM_L$¶切換點 $V_M$ 不等於 $V_{IL}$ 或 $V_{IH}$§把高、低 noise margin 相減順序寫反¶用 $V_M$ 取代兩個門檻§noise margin 看保證輸出與可接受輸入之間的距離。`);
  add(R`15-3 動態功耗、延遲與 fan-out§下冊 PDF p182–195§輸出負載主要是電容¶切換會對 $C_L$ 充放電§動態功耗 $P_{dyn}=\alpha C_LV_{DD}^2f$¶延遲常估 $t_p\approx0.69R_{eq}C_L$¶另有 short-circuit power 與 leakage§加總閘極、佈線與扇出電容¶估 pull-up／pull-down 的 $R_{eq}$¶分別算 $t_{pLH},t_{pHL}$¶以活動率算功耗§降 $V_{DD}$ 對動態功耗最有效但也會降速度¶fan-out 增加同時使延遲與功耗上升§認為 CMOS 完全不耗電¶活動率 $\alpha$ 固定取 1§速度看 $R_{eq}C_L$，功耗看 $\alpha C_LV_{DD}^2f$。`);
  add(R`15-4 CMOS 邏輯閘與 TTL 比較§下冊 PDF p195–205、p215–264§會 Boolean algebra 與 De Morgan¶NMOS 擅長拉低、PMOS 擅長拉高§NMOS pull-down network 實現輸出為 0 的條件¶PMOS pull-up 是其 dual：串並互換¶串聯管多會增加等效電阻，需要尺寸補償§由邏輯式畫 NMOS network¶用 dual 規則畫 PMOS network¶逐組輸入查不可持續直通¶依最差串聯數調尺寸§CMOS 靜態功耗低、輸入阻抗高¶TTL 輸入電流與靜態功耗較大，但傳統元件特性不同§pull-up／pull-down 沒互為 dual¶只查真值表不查浮接輸出§先畫 NMOS 的「何時輸出 0」，再串並互換得到 PMOS。`);

  add(R`16-1 ROM／RAM／SRAM／DRAM 分類§下冊 PDF p265–268§會 decoder、word line 與 bit line¶分清揮發性與可改寫性§ROM／Flash 非揮發¶SRAM 用交叉耦合 latch、快且不用 refresh¶DRAM 用電容、密度高但需 refresh§先判資料掉電是否保留¶再看讀寫方式與單元結構¶比較速度、密度、功耗¶依應用選擇§SRAM 快但面積大¶DRAM 密度高但控制複雜，Flash 寫入較慢§把 RAM 當成一定非揮發¶把 refresh 當一般讀取§分類先問三件事：掉電、能否改寫、單元怎麼存。`);
  add(R`16-2 6T SRAM cell 讀寫與穩定§下冊 PDF p268–280§會 CMOS inverter 與互補 bit lines¶cell 由兩個交叉耦合 inverter 儲存一 bit§兩顆 access transistor 由 word line 控制¶讀取先預充 $BL,\overline{BL}$，cell 只造成小差值¶寫入由 driver 強迫互補 bit lines 壓過原狀態§讀：預充與等化¶拉高 word line¶sense amplifier 放大小差值¶寫：先設定 bit lines 再開 word line§讀穩定要求 cell pull-down 足夠強¶寫入能力要求 access device 能壓過 pull-up§讀取當成完全無擾動¶未分 cell ratio 與 write ratio§SRAM 讀靠小差值、寫靠強制翻轉；尺寸比同時決定兩種穩定。§assets/electronics/ch16_sram_cell.webp`);
  add(R`16-3 DRAM、位址解碼與容量計算§下冊 PDF p280–296§容量表示為 $2^k$ words × $n$ bits¶知道 row／column decoder§1T1C DRAM 以電容電荷存資料¶讀取會擾動原電荷，sense 後需 restore¶漏電使資料需要週期 refresh§先把總容量拆成 words × bits/word¶位址線數為 $\log_2(\text{words})$¶擴 word 數用 decoder／chip select¶擴 word width 則平行資料端§DRAM row／column multiplex 可減少位址腳¶SRAM 不需 refresh 但單元較大§bit、byte、word 混用¶把擴深度與擴寬度接法顛倒§容量題先拆 words × bits；擴深度用選片，擴寬度用並行。`);

  window.NOTES_DATA.e = Object.fromEntries(data.map((n, i) => [i, render(n)]));
})();
