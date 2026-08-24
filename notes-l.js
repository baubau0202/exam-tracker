// 線性代數考研筆記｜2026-08-24 全面重編手機版
// 內容脈絡取自使用者提供的第 2～4 本掃描筆記；數學敘述已重新整理與校正。
window.NOTES_DATA = window.NOTES_DATA || {};

const linearNote = (title, source, body, image = '') =>
  `## ${title}\n\n> 原稿脈絡：${source}\n\n${image ? `![${title}](${image})\n\n` : ''}${body}`;

const LINEAR_NOTES_V2 = [
linearNote('10-1 矩陣運算與結構', '第 2 本 PDF，第 10 章「矩陣之基本」。', String.raw`### 先決條件

- $A\in\mathbb F^{m\times n}$ 可視為 $A:\mathbb F^n\to\mathbb F^m$。
- $a_{ij}$ 是第 $i$ 列、第 $j$ 行；只有內維相同才能相乘。

### 核心性質

- $(m\times n)(n\times p)=m\times p$；$AB$ 表示先做 $B$ 再做 $A$。
- 矩陣乘法通常不可交換：$AB\ne BA$。
- $(AB)^T=B^TA^T$，$(AB)^H=B^HA^H$。
- $\operatorname{tr}(AB)=\operatorname{tr}(BA)$，但不代表 $AB=BA$。

### 計算步驟

1. 在每個矩陣旁先標規格。
2. 用「左矩陣第 $i$ 列 × 右矩陣第 $j$ 行」求元素。
3. 分塊矩陣可當大元素算，但區塊維度仍須相容。

| 結構 | 判斷 | 考點 |
|---|---|---|
| 對稱 | $A^T=A$ | 可正交對角化 |
| 斜對稱 | $A^T=-A$ | 實數時對角線為 0 |
| 三角 | 對角線一側為 0 | 特徵值是對角元素 |

> **速記：先看維度；乘積被 $T,H,-1$ 包住時反序。**`),

linearNote('10-2 反矩陣與可逆條件', '第 2 本 PDF，第 10 章可逆矩陣。', String.raw`### 先決條件

- 一般雙側反矩陣只對方陣討論。
- $AA^{-1}=A^{-1}A=I$。

### 可逆矩陣定理

對 $A\in\mathbb F^{n\times n}$：

$$A^{-1}\text{ 存在}\iff \det A\ne0\iff \operatorname{rank}A=n
\iff N(A)=\{0\}\iff Ax=b\text{ 對每個 }b\text{ 有唯一解}.$$

### Gauss–Jordan

1. 寫 $[A\mid I]$。
2. 用列運算把左側化為 $I$。
3. 得 $[I\mid B]$ 時，$B=A^{-1}$。
4. 左側無法成 $I$，則不可逆。

### 性質與陷阱

- $(AB)^{-1}=B^{-1}A^{-1}$。
- $(A^T)^{-1}=(A^{-1})^T$。
- $(A+B)^{-1}$ 一般不等於 $A^{-1}+B^{-1}$。

> **空間語言：可逆就是一對一又映滿，沒有方向被壓掉。**`),

linearNote('10-3 列運算、REF／RREF 與秩', '第 2 本 PDF，第 10 章消去法與基本矩陣。', String.raw`### 三種列運算

1. 交換兩列。
2. 某列乘非零常數。
3. 某列加另一列的倍數。

每一步都等於左乘可逆基本矩陣，因此不改變方程組解集與秩。

### REF 與 RREF

- REF：主元逐列右移，主元下方為 0。
- RREF：主元為 1，且主元行其餘元素皆為 0。
- REF 不唯一；RREF 唯一。

### 求秩與基底

1. 將矩陣化成 REF。
2. 主元個數就是 $\operatorname{rank}A$。
3. RREF 的非零列可作列空間基底。
4. 行空間基底要取原矩陣的主元行，不可拿 RREF 的行。

### 常見陷阱

- 列運算保持列空間，不保持行空間本身，但秩保持。
- $\operatorname{rank}A=\operatorname{rank}A^T$。

> **速記：RREF 看結構；原矩陣取行基底。**`),

linearNote('10-4 線性方程組與解空間', '第 2 本 PDF，第 10 章聯立方程組。', String.raw`### 有解判斷

$$Ax=b\text{ 有解}\iff \operatorname{rank}A=\operatorname{rank}[A\mid b].$$

- 有解且 $\operatorname{rank}A=n$：唯一解。
- 有解且 $\operatorname{rank}A<n$：有自由變數，無限多解。

### 計算步驟

1. 將 $[A\mid b]$ 化成 REF 或 RREF。
2. 若出現 $[0\ \cdots\ 0\mid c]$ 且 $c\ne0$，無解。
3. 標出主元變數與自由變數。
4. 齊次解寫成參數向量組合。
5. 非齊次解寫成 $x=x_p+x_h$，其中 $x_h\in N(A)$。

### 空間觀念

- $Ax=0$ 的解集是通過原點的子空間。
- $Ax=b$ 若有解，是 $N(A)$ 的平移，通常不是子空間。
- $\dim N(A)=n-\operatorname{rank}A$。

> **圖像：非齊次解是一張平移過的零空間。**`),

linearNote('10-5 行列式、伴隨與 Cramer 法則', '第 2 本 PDF，第 10 章行列式與可逆性。', String.raw`### 幾何意義

- $|\det A|$ 是面積／體積縮放率。
- $\det A<0$ 表示方向翻轉；$\det A=0$ 表示空間被壓扁。

### 列運算影響

- 交換兩列：行列式變號。
- 某列乘 $c$：行列式乘 $c$。
- 某列加另一列倍數：行列式不變。
- 三角矩陣：行列式為對角線乘積。

$$\det(AB)=\det A\det B,
\qquad A^{-1}=\frac{\operatorname{adj}A}{\det A}.$$

Cramer 法則：$x_i=\det A_i(b)/\det A$。

| 方法 | 適合 |
|---|---|
| 消去法 | 真正解大型系統 |
| 餘因子展開 | 零很多、理論題 |
| Cramer | 小型符號題 |

> **考場原則：先用列運算做成三角形，別硬展開。**`),

linearNote('11-1 向量空間與子空間', '第 3 本 PDF，第 11 章「向量空間」。', String.raw`### 先決條件

向量空間不只裝箭頭；矩陣、多項式、函數也能當向量。重點是運算是否封閉。

### 子空間最快判斷

非空集合 $W\subseteq V$ 是子空間，等價於

$$u,v\in W,\ \alpha,\beta\in\mathbb F
\Rightarrow \alpha u+\beta v\in W.$$

### 判斷步驟

1. 先代零向量；不在集合內直接淘汰。
2. 取一般 $u,v$ 與 $\alpha,\beta$。
3. 檢查線性組合是否仍滿足集合條件。

### 比較

- $Ax=0$ 的解集一定是子空間。
- $Ax=b$ 且 $b\ne0$ 的解集通常是仿射集合。
- 通過原點的平面可能是子空間；平移平面不是。

> **速記：先丟 0，再檢查線性組合封閉。**`, 'assets/linear/vector-subspace.svg'),

linearNote('11-2 Span 與線性獨立', '第 3 本 PDF，第 11 章生成空間與線性獨立。', String.raw`### 核心觀念

- $\operatorname{span}\{v_1,\dots,v_k\}$：所有線性組合能到達的集合。
- 獨立：$c_1v_1+\cdots+c_kv_k=0$ 只有全零解。
- 相依表示方向有冗餘。

### 計算步驟

1. 排成 $A=[v_1\ \cdots\ v_k]$。
2. 解 $Ac=0$。
3. 只有 $c=0$：獨立；有自由變數：相依。
4. 判斷 $b$ 是否在 span 中，改解 $Ac=b$。

### 快速判斷

- $k>n$ 個 $\mathbb R^n$ 向量必相依。
- 含零向量必相依。
- 非零正交向量組必獨立。

> **幾何：一個非零方向生成線；兩個不平行方向生成面。**`, 'assets/linear/span-independence.svg'),

linearNote('11-3 基底、維度與座標', '第 3 本 PDF，第 11 章基底與座標化。', String.raw`### 核心定義

- 基底 = 能生成整個空間 + 線性獨立。
- 維度 = 任一基底的向量個數。
- 若 $B=[b_1\cdots b_n]$，則 $v=B[v]_B$。

### 求座標

1. 把基底向量當行排成 $B$。
2. 解 $Bc=v$。
3. 解向量 $c$ 就是 $[v]_B$。

### 擴充與縮減

- 獨立組可擴充成基底。
- 生成組可刪掉冗餘成基底。
- $n$ 維空間中，$n$ 個向量若獨立就自動生成。

### 陷阱

$v$ 與 $[v]_B$ 不是同一物件；換基底是改描述，不是移動幾何向量。

> **速記：基底是尺，座標是讀數。**`, 'assets/linear/basis-coordinates.svg'),

linearNote('11-4 四大基本子空間', '第 3 本 PDF，第 11 章核、像與秩。', String.raw`對 $A\in\mathbb R^{m\times n}$：

| 空間 | 所在位置 | 維度 |
|---|---|---:|
| $N(A)$ | $\mathbb R^n$ | $n-r$ |
| $\operatorname{Row}(A)$ | $\mathbb R^n$ | $r$ |
| $\operatorname{Col}(A)$ | $\mathbb R^m$ | $r$ |
| $N(A^T)$ | $\mathbb R^m$ | $m-r$ |

### 正交關係

$$N(A)=\operatorname{Row}(A)^\perp,\qquad
N(A^T)=\operatorname{Col}(A)^\perp.$$

### 求基底

1. RREF 非零列：列空間。
2. 原矩陣主元行：行空間。
3. 解 $Ax=0$：零空間。
4. 解 $A^Ty=0$：左零空間。

> **定義域分成 Row 與 Null；值域分成 Column 與 Left Null。**`, 'assets/linear/four-subspaces.svg'),

linearNote('11-5 直和與維度公式', '第 3 本 PDF，第 11 章子空間的和。', String.raw`### 核心觀念

$$V=U\oplus W\iff V=U+W\text{ 且 }U\cap W=\{0\}.$$

這表示每個 $v\in V$ 都能唯一寫成 $v=u+w$。

### 維度公式

$$\dim(U+W)=\dim U+\dim W-\dim(U\cap W).$$

若為直和，交集維度為 0，維度直接相加。

### 判斷步驟

1. 合併 $U,W$ 的基底。
2. 檢查是否獨立。
3. 再檢查是否生成目標空間。

- $U+W$ 只保證能寫成和，表示可能不唯一。
- 正交直和一定是直和；直和不一定正交。

> **速記：直和 = 存在 + 唯一。**`, 'assets/linear/direct-sum.svg'),

linearNote('12-1 線性映射與矩陣表示', '第 3 本 PDF，第 12 章矩陣分析與應用。', String.raw`### 線性條件

$$T(\alpha u+\beta v)=\alpha T(u)+\beta T(v).$$

只要知道一組基底的像，就知道整個線性映射。

### 矩陣表示

若定義域基底為 $B=(b_1,\dots,b_n)$、值域基底為 $C$：

$$[T]_{C\leftarrow B}=\big[[T(b_1)]_C\ \cdots\ [T(b_n)]_C\big].$$

### 計算步驟

1. 算每個 $T(b_j)$。
2. 改寫成 $C$ 座標。
3. 依序當行排入矩陣。
4. 用 $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$。

$$\dim V=\dim\ker T+\dim\operatorname{im}T.$$

> **核量資訊損失，像量可到達範圍。**`, 'assets/linear/linear-map.svg'),

linearNote('12-2 換基底與相似', '第 3 本 PDF，第 12 章座標化與相似變換。', String.raw`### 換基底

若 $P$ 的各行是新基底向量在舊基底下的座標：

$$[v]_{old}=P[v]_{new},\qquad [v]_{new}=P^{-1}[v]_{old}.$$

### 同一算子的不同表示

$$[T]_{new}=P^{-1}[T]_{old}P.$$

相似矩陣描述同一線性算子，只是座標尺不同。

### 相似保持

- 特徵多項式、特徵值與重數。
- 行列式、跡、秩。
- 極小多項式與 Jordan 結構。

一般相似不保持個別元素、行空間、行空間與幾何長度。

> **右邊 $P$ 送回舊座標，左邊 $P^{-1}$ 再轉回新座標。**`),

linearNote('12-3 特徵值、特徵向量與特徵空間', '第 3 本 PDF，第 12 章特徵值與特徵向量。', String.raw`### 定義

$$Av=\lambda v,\quad v\ne0.$$

$E_\lambda=N(A-\lambda I)$ 是特徵空間；零向量在其中，但不是特徵向量。

### 計算步驟

1. 解 $\det(A-\lambda I)=0$。
2. 對每個 $\lambda$ 解 $(A-\lambda I)v=0$。
3. 寫特徵空間基底，不要只寫一個向量。

### 重數

- 代數重數 AM：特徵多項式的重根次數。
- 幾何重數 GM：$\dim E_\lambda$。
- 永遠有 $1\le GM\le AM$。

三角矩陣的特徵值是對角元素；$\det A$ 是乘積，$\operatorname{tr}A$ 是總和。

> **特徵空間是變換後仍留在自己裡面的方向集合。**`, 'assets/linear/eigenspace.svg'),

linearNote('12-4 對角化與矩陣函數', '第 3 本 PDF，第 12 章對角化與應用。', String.raw`### 條件

$$A=PDP^{-1}\iff A\text{ 有 }n\text{ 個線性獨立特徵向量}.$$

### 步驟

1. 求所有特徵值與特徵空間基底。
2. 檢查幾何重數總和是否為 $n$。
3. 把特徵向量依序排成 $P$。
4. $D$ 依相同順序放特徵值。

### 應用

$$A^k=PD^kP^{-1},\qquad f(A)=Pf(D)P^{-1}.$$

- 有 $n$ 個互異特徵值一定可對角化。
- 實對稱／複 Hermitian 一定可正交／么正對角化。
- 有重根不等於不能對角化，要看 GM。

> **陷阱：$P$ 的行順序必須和 $D$ 的對角線一致。**`),

linearNote('12-5 Cayley–Hamilton、極小多項式與應用', '第 3 本 PDF，第 12 章矩陣多項式。', String.raw`### Cayley–Hamilton

若特徵多項式為 $p_A(t)$，則 $p_A(A)=0$。可把高次方降成 $I,A,\dots,A^{n-1}$ 的組合。

### 極小多項式

$m_A(t)$ 是使 $m_A(A)=0$ 的最低次首一多項式，且

$$m_A(t)\mid p_A(t).$$

### 關係

- $A$ 可對角化 $\iff m_A$ 沒有重根。
- $m_A$ 中 $(t-\lambda)$ 的最高次方 = 該特徵值最大 Jordan 塊大小。

### 降次步驟

1. 寫 $p_A(A)=0$ 或更短的 $m_A(A)=0$。
2. 解出最高次方。
3. 反覆代回，或用多項式除法取餘式。

> **用途：算 $A^{100}$、$e^A$、反矩陣與遞迴。**`),

linearNote('13-1 冪零矩陣與 Jordan 鏈', '第 3 本 PDF，第 13 章特殊矩陣。', String.raw`### 冪零

若最小正整數 $k$ 使 $N^k=0$，則 $N$ 的冪零指數為 $k$。

- 唯一特徵值是 0。
- $\operatorname{tr}N=\det N=0$。
- $(I-N)^{-1}=I+N+\cdots+N^{k-1}$。

### Jordan 鏈

對 $N=A-\lambda I$：

$$Nv_1=0,\quad Nv_2=v_1,\quad Nv_3=v_2,\dots$$

$v_1$ 是特徵向量；後面是廣義特徵向量。

### 空間判讀

觀察 $\dim N(N),\dim N(N^2),\dots$ 的增長，可推回 Jordan 塊數量與大小。

> **Jordan 鏈就是反覆被 $A-\lambda I$ 推到 0。**`, 'assets/linear/jordan-chain.svg'),

linearNote('13-2 Jordan 標準形', '第 3 本 PDF，第 13 章 Jordan canonical form。', String.raw`### 結構

$$J_k(\lambda)=\begin{bmatrix}\lambda&1&&0\\&\lambda&\ddots&\\&&\ddots&1\\0&&&\lambda\end{bmatrix}.$$

每個複方陣都相似於 Jordan 形：$A=PJP^{-1}$。

### 判斷區塊

- Jordan 塊總數 = 幾何重數。
- 區塊大小總和 = 代數重數。
- 最大區塊大小 = 極小多項式中對應因子的次方。

### 流程

1. 求特徵值、AM、GM。
2. 用 $N(A-\lambda I)^j$ 的維度決定鏈長。
3. 由最長鏈往短鏈選廣義特徵向量。
4. 依鏈順序組成 $P$。

$$J_k(\lambda)^n=(\lambda I+N)^n=\sum_{j=0}^{k-1}\binom nj\lambda^{n-j}N^j.$$

> **廣義特徵向量不一定是真正特徵向量。**`),

linearNote('13-3 正規、么正／正交與譜定理', '第 3 本 PDF，第 13 章特殊矩陣。', String.raw`### 分類

| 類型 | 定義 | 結論 |
|---|---|---|
| 正規 | $A^HA=AA^H$ | 可么正對角化 |
| Hermitian | $A^H=A$ | 特徵值實數 |
| 么正 | $A^HA=I$ | 保長度，特徵值模為 1 |
| 實正交 | $Q^TQ=I$ | 保角度與長度 |

### 譜定理

$$A\text{ 正規}\iff A=UDU^H.$$

實對稱矩陣可寫成 $A=QDQ^T$，不同特徵值的特徵向量互相正交。

### 幾何觀念

正交／么正矩陣只做旋轉、反射或兩者組合，不伸縮。看到實對稱或 Hermitian，優先用譜定理，不必硬做 Jordan。

> **速記：對稱最友善，正交保幾何，正規可用正交基底看清楚。**`),

linearNote('13-4 冪等、投影、反射與旋轉', '第 3 本 PDF，第 13 與第 15 章特殊矩陣、幾何變換。', String.raw`### 冪等與投影

$$P^2=P.$$

冪等矩陣特徵值只能是 0 或 1，且一定可對角化。

- 任意投影：$P^2=P$。
- 正交投影：再加 $P^T=P$。
- $\operatorname{Im}P$ 對應特徵值 1；$N(P)$ 對應 0。

### 反射與旋轉

- 對 $U$ 反射：$R=2P_U-I$。
- 平面旋轉：
  $$R_\theta=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}.$$

### 快速檢查

- 投影：$P^T=P=P^2$。
- 反射：$R^TR=I$ 且 $R^2=I$。
- 旋轉：$R^TR=I$ 且 $\det R=1$。

> **投影會丟失垂直分量；旋轉與反射不丟失長度。**`),

linearNote('14-1 二次型與合同變換', '第 3 本 PDF，第 14 章二次型與特徵值應用。', String.raw`### 二次型

$$q(x)=x^TAx.$$

斜對稱部分沒有貢獻，所以可先將 $A$ 換成 $(A+A^T)/2$。

### 正交主軸化

若 $A$ 實對稱，$A=Q\Lambda Q^T$。令 $x=Qy$：

$$x^TAx=y^T\Lambda y=\sum_i\lambda_i y_i^2.$$

### 相似與合同

| 變換 | 形式 | 保持 |
|---|---|---|
| 相似 | $P^{-1}AP$ | 特徵值、同一算子 |
| 合同 | $P^TAP$ | 二次型的正負慣性 |

### 圖像

- 特徵值全同號：橢圓／橢球。
- 有正有負：雙曲線／鞍形。
- 有零值：退化方向。

> **二次型先對稱化，再正交對角化看主軸。**`),

linearNote('14-2 正定、半正定與 Sylvester 準則', '第 3 本 PDF，第 14 章正定矩陣。', String.raw`### 定義

- 正定：$x^TAx>0$ 對所有 $x\ne0$。
- 半正定：$x^TAx\ge0$。
- 不定：可取到正值也可取到負值。

對實對稱 $A$：

$$A\succ0\iff \text{所有特徵值}>0.$$

### Sylvester 準則

實對稱矩陣正定，等價於所有左上角順序主子式皆正：

$$\Delta_1>0,\Delta_2>0,\dots,\Delta_n>0.$$

| 方法 | 適合 |
|---|---|
| 特徵值 | 看幾何、已有譜分解 |
| Sylvester | 小型手算正定 |
| $A=R^TR$ | 證明半正定 |

半正定不能只檢查順序主子式；可看全部主子式或直接看特徵值。

> **正定 Hessian 對應嚴格局部極小。**`),

linearNote('14-3 特徵值與約束最佳化', '第 3 本 PDF，第 14 章最值題。', String.raw`### Rayleigh 商

對實對稱 $A$：

$$R_A(x)=\frac{x^TAx}{x^Tx},\qquad
\lambda_{min}\le R_A(x)\le\lambda_{max}.$$

等號在對應特徵向量方向取得。

### 單位球上的最值

$$\max_{\|x\|=1}x^TAx=\lambda_{max},\qquad
\min_{\|x\|=1}x^TAx=\lambda_{min}.$$

### 步驟

1. 將限制整理成 $x^Tx=1$ 或 $x^TBx=1$。
2. 將目標寫成二次型。
3. 標準情況求 $A$ 特徵值；廣義情況解 $Av=\lambda Bv$。
4. 回代特徵向量並正規化。

> **橢球最長／最短主軸就是對稱矩陣的特徵向量方向。**`),

linearNote('15-1 內積、範數與正交', '第 3 本 PDF，第 15 章內積空間。', String.raw`### 由內積得到幾何

複數空間用 $\langle x,y\rangle=x^Hy$：

$$\|x\|=\sqrt{\langle x,x\rangle},\qquad
\cos\theta=\frac{\langle x,y\rangle}{\|x\|\|y\|}.$$

### 三大性質

- Cauchy–Schwarz：$|\langle x,y\rangle|\le\|x\|\|y\|$。
- 三角不等式：$\|x+y\|\le\|x\|+\|y\|$。
- Pythagoras：$x\perp y\Rightarrow\|x+y\|^2=\|x\|^2+\|y\|^2$。

### 正交組

非零正交向量必線性獨立；各自除以長度後成 orthonormal set。

### 複數陷阱

內積交換次序要共軛：$\langle x,y\rangle=\overline{\langle y,x\rangle}$。

> **內積量角度，範數量長度，正交讓計算拆開。**`),

linearNote('15-2 Gram–Schmidt 與正交補', '第 3 本 PDF，第 15 章正交化。', String.raw`### Gram–Schmidt

給獨立向量 $v_1,\dots,v_k$：

$$u_1=v_1,\qquad
u_j=v_j-\sum_{i<j}\operatorname{proj}_{u_i}v_j,
\qquad q_j=\frac{u_j}{\|u_j\|}.$$

### 步驟

1. 每次只扣掉前面已建方向的投影。
2. 得到的 $u_j$ 與先前各向量正交。
3. 最後再規一化，手算較省分數。

### 正交補

$$U^\perp=\{x:\langle x,u\rangle=0,\ \forall u\in U\}.$$

有限維內積空間有 $V=U\oplus U^\perp$。

原向量不獨立時會得到 $u_j=0$，此時不能規一化。

> **數值計算常用改良 Gram–Schmidt 或 Householder QR。**`),

linearNote('15-3 正交投影與最小平方', '第 3 本 PDF，第 15 章投影、距離與 least squares。', String.raw`### 投影公式

若 $Q$ 的行為 $U$ 的正交規一基底：

$$P_U=QQ^T,\qquad \operatorname{proj}_U b=QQ^Tb.$$

一般滿行秩 $A$：

$$P_{Col(A)}=A(A^TA)^{-1}A^T.$$

### 最小平方

找 $\hat x$ 使 $\|Ax-b\|$ 最小。殘差 $r=b-A\hat x$ 必垂直 $Col(A)$：

$$A^TA\hat x=A^Tb.$$

### 步驟

1. 分清求投影點、殘差或係數。
2. 有正交基底優先用 $QQ^T$。
3. 否則解 normal equations；數值上優先 QR。
4. 距離為 $\|r\|$。

> **最小平方不是讓 $Ax=b$ 成立，而是讓殘差最短。**`, 'assets/linear/projection.svg'),

linearNote('15-4 幾何變換的矩陣觀點', '第 3 本 PDF，第 15-4 節鏡射與旋轉矩陣。', String.raw`| 變換 | 特徵 | 可逆？ |
|---|---|---:|
| 正交投影 | $P^2=P=P^T$ | 通常否 |
| 反射 | $R^TR=I,R^2=I$ | 是 |
| 旋轉 | $R^TR=I,\det R=1$ | 是 |

### 建矩陣的通用方法

1. 先畫變換要做什麼。
2. 選平行／垂直於軸的方便基底。
3. 算每個基底向量的像。
4. 把像依序當行排成矩陣。
5. 必要時用換基底公式轉回標準座標。

### Householder 反射

若 $u$ 為單位向量，對超平面 $u^\perp$ 的反射為

$$H=I-2uu^T.$$

> **先找不變方向與翻轉方向，比直接解所有元素快。**`),

linearNote('16-1 基本矩陣與分解觀念', '第 4 本 PDF，第 16 章「矩陣分解」。', String.raw`### 基本矩陣

- 左乘基本矩陣：做列運算。
- 右乘基本矩陣：做行運算。
- 基本矩陣可逆，逆矩陣對應反向操作。

### 為何分解

把難矩陣拆成幾個有結構、容易計算的映射。

| 分解 | 核心用途 |
|---|---|
| LU／PLU | 重複解 $Ax=b$ |
| QR | 最小平方、正交化 |
| SVD | 秩、壓縮、偽逆、條件數 |
| 特徵分解 | 方陣動態、矩陣函數 |

### 選擇

1. 同一 $A$ 多個 $b$：LU。
2. 高瘦矩陣最小平方：QR。
3. 長方形或秩虧：SVD。
4. 研究 $A^k$：特徵／Jordan。

> **分解不是背公式，是把映射拆成簡單動作。**`),

linearNote('16-2 LU／PLU 分解', '第 4 本 PDF，第 16-2 節 LU 分解。', String.raw`### 結構

$$A=LU,$$

$L$ 下三角、$U$ 上三角。若消去需要換列，寫成

$$PA=LU.$$

### 計算步驟

1. 對 $A$ 做 Gaussian elimination 得 $U$。
2. 把每次消去倍數填入 $L$ 對應位置。
3. $L$ 對角通常取 1。
4. 換列時同步記錄置換矩陣 $P$。

### 解方程

先前代解 $Ly=Pb$，再回代解 $Ux=y$。

### 陷阱

- 交換列後不能硬寫 $A=LU$。
- $L$ 記的是消去倍數，不是消去後矩陣的下半部。
- 原稿特別提醒：列互換會破壞純 LU 的直接紀錄。

> **分解一次，可快速處理多個右端向量。**`),

linearNote('16-3 QR 分解', '第 4 本 PDF，第 16 章正交分解。', String.raw`### 結構

若 $A$ 的行獨立：

$$A=QR,$$

$Q$ 的行正交規一，$R$ 為上三角。

### 建立步驟

1. 對 $A$ 的行做 Gram–Schmidt，得 $q_1,\dots,q_n$。
2. 令 $Q=[q_1\cdots q_n]$。
3. 計算 $R=Q^TA$，其中 $r_{ij}=q_i^Ta_j$。
4. 檢查 $Q^TQ=I$ 與 $QR=A$。

### 最小平方

$$\min_x\|Ax-b\|\Rightarrow Rx=Q^Tb.$$

不形成 $A^TA$，通常比 normal equations 穩定。

> **Q 管方向，R 記原行向量在新正交基底下的座標。**`),

linearNote('16-4 SVD 與偽逆', '第 4 本 PDF，第 16 章奇異值分解與 pseudo inverse。', String.raw`### SVD

任意 $A\in\mathbb R^{m\times n}$ 都可寫成

$$A=U\Sigma V^T.$$

- $V^T$：轉到輸入主軸。
- $\Sigma$：沿主軸伸縮，$\sigma_i\ge0$。
- $U$：轉到輸出方向。

### 計算關係

- $A^TA$ 的特徵值為 $\sigma_i^2$，特徵向量組成 $V$。
- $AA^T$ 的特徵向量組成 $U$。
- 非零奇異值數 = $\operatorname{rank}A$。

### 偽逆

$$A^+=V\Sigma^+U^T.$$

最小平方的最小範數解為 $x=A^+b$；$\kappa_2(A)=\sigma_{max}/\sigma_{min}$。

> **SVD 是完整的「旋轉—伸縮—旋轉」。**`, 'assets/linear/svd.svg'),

linearNote('17-1 向量範數與矩陣範數', '第 4 本 PDF，第 17 章範數。', String.raw`### 向量範數

$$\|x\|_p=\left(\sum_i|x_i|^p\right)^{1/p},\qquad
\|x\|_\infty=\max_i|x_i|.$$

範數滿足正定、齊次、三角不等式。

### 誘導矩陣範數

$$\|A\|_p=\max_{x\ne0}\frac{\|Ax\|_p}{\|x\|_p}.$$

- $\|A\|_1$ = 最大絕對 column sum（逐直行加總）。
- $\|A\|_\infty$ = 最大絕對 row sum（逐橫列加總）。
- $\|A\|_2=\sigma_{max}(A)$。

$$\|Ax\|\le\|A\|\|x\|,\qquad \|AB\|\le\|A\|\|B\|.$$

Frobenius norm 易算但不是向量二範數誘導。

> **1-norm 看 column sum，∞-norm 看 row sum，2-norm 看最大奇異值。**`),

linearNote('17-2 譜半徑、冪法與離散動態', '第 3～4 本 PDF，特徵值近似、Markov 鍊與範數應用。', String.raw`### 譜半徑

$$\rho(A)=\max_i|\lambda_i|.$$

在 $x_{k+1}=Ax_k$ 中，最大模特徵值通常主導長期行為。

### 冪法

1. 選不與主特徵方向正交的 $x_0$。
2. 算 $y_k=Ax_k$。
3. 正規化 $x_{k+1}=y_k/\|y_k\|$。
4. 用 Rayleigh 商估 $\lambda$。

### 離散穩定

- $\rho(A)<1$：$A^k\to0$。
- $\rho(A)>1$：存在發散方向。
- $\rho(A)=1$：還要看 Jordan 塊，非平凡塊可造成多項式成長。

Markov 穩態是特徵值 1 的特徵向量，再加總和為 1。

> **別只看最大特徵值；也要看初值分量與 Jordan 結構。**`),

linearNote('17-3 相圖、穩定性與連續動態', '第 4 本 PDF，第 17-7 節「相圖」。', String.raw`### 線性系統

$$x'(t)=Ax(t),\qquad x(t)=e^{At}x(0).$$

若可對角化，各特徵方向以 $e^{\lambda_i t}$ 成長或衰減。

| 特徵值 | 相圖 | 穩定性 |
|---|---|---|
| 兩實根皆負 | 穩定節點 | 漸近穩定 |
| 兩實根皆正 | 不穩節點 | 不穩定 |
| 一正一負 | 鞍點 | 不穩定 |
| 複根實部負 | 向內螺旋 | 漸近穩定 |
| 純虛根且可對角化 | 中心 | 穩定非漸近 |

### 作圖

1. 先畫實特徵向量的不變直線。
2. 依實部正負決定箭頭向內／外。
3. 複根用實部判收斂，虛部判旋轉；用測試點判順逆時針。

> **連續系統看 $\operatorname{Re}\lambda$；離散系統看 $|\lambda|$。**`, 'assets/linear/phase-portrait.svg')
];

window.NOTES_DATA.l = Object.fromEntries(LINEAR_NOTES_V2.map((md, i) => [i, md]));
