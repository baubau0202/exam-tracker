// 線性代數考研筆記｜手機閱讀版
// 依 index.html 的 43 個線代章節編排；內容為全新重寫，不沿用舊筆記。
window.NOTES_DATA = window.NOTES_DATA || {};
window.NOTES_DATA.l = {

0: String.raw`## 1-1 矩陣及矩陣運算

### 先決條件

- 熟悉實數、複數與求和符號 $\sum$。
- 矩陣大小記為 $m\times n$，元素 $a_{ij}$ 表示第 $i$ 列、第 $j$ 行。
- 只有內維相同才能相乘：$(m\times n)(n\times p)=m\times p$。

### 核心性質

- 矩陣乘法通常 **不可交換**：$AB\ne BA$。
- $A(BC)=(AB)C$，且 $A(B+C)=AB+AC$。
- $(AB)^T=B^TA^T$；$(AB)^H=B^HA^H$。
- $\operatorname{tr}(A)=\sum_i a_{ii}$，且 $\operatorname{tr}(AB)=\operatorname{tr}(BA)$。
- $\|A\|_F^2=\operatorname{tr}(A^HA)=\sum_{i,j}|a_{ij}|^2$。

### 計算步驟

1. 先在矩陣旁寫維度，確認運算有定義。
2. 求 $AB$ 時，以「$A$ 的列 × $B$ 的行」做內積。
3. 轉置、共軛轉置或反矩陣包住乘積時，順序要反過來。
4. 跡可循環：$\operatorname{tr}(ABC)=\operatorname{tr}(BCA)$，但不可任意換位。

### 比較與圖示

| 運算 | 是否逐項 | 是否反序 |
|---|---:|---:|
| $A+B$ | 是 | 否 |
| $AB$ | 否 | — |
| $(AB)^T$ | 否 | 是 |
| $(AB)^H$ | 否 | 是 |

> 維度流程：$x\xrightarrow{B}Bx\xrightarrow{A}ABx$。乘積 $AB$ 代表先做 $B$，再做 $A$。

### 常見陷阱

- $(A+B)^2=A^2+AB+BA+B^2$，一般不能寫成 $A^2+2AB+B^2$。
- $AB=0$ 不代表 $A=0$ 或 $B=0$。
- $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ 不代表 $AB=BA$。

> **考前速記：先看維度；乘積被 $T,H,-1$ 包住時反序。**`,

1: String.raw`## 1-2 反矩陣

### 先決條件

- 單位矩陣、矩陣乘法與列基本運算。
- 方陣才可能有一般的雙側反矩陣。

### 核心性質

- $AA^{-1}=A^{-1}A=I$，反矩陣存在時唯一。
- $(AB)^{-1}=B^{-1}A^{-1}$，$(A^T)^{-1}=(A^{-1})^T$。
- $A$ 可逆 $\iff \det A\ne0 \iff \operatorname{rank}A=n$。
- 二階公式：
  $$\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}.$$

### Gauss–Jordan 步驟

1. 寫 $[A\mid I]$。
2. 同步做列運算，把左側化為 $I$。
3. 得到 $[I\mid B]$ 時，$B=A^{-1}$。
4. 左側無法成為 $I$，則 $A$ 不可逆。

> 流程：$[A\mid I]\to[I\mid A^{-1}]$。

### 方法比較

| 方法 | 適合 | 注意 |
|---|---|---|
| 二階公式 | $2\times2$ | 先檢查分母 |
| Gauss–Jordan | 一般手算 | 通用且清楚 |
| $\operatorname{adj}A/\det A$ | 理論證明 | 大矩陣不適合實算 |

### 常見陷阱

- $(A+B)^{-1}$ 沒有一般拆法。
- 只有 $A$ 可逆時，$Ax=b$ 才可直接寫 $x=A^{-1}b$。

> **考前速記：反矩陣存在的核心不是公式，而是滿秩。**`,

2: String.raw`## 1-3 列基本運算

### 先決條件

- 矩陣的列（row）、增廣矩陣與單位矩陣。

### 三種列運算

1. $R_i\leftrightarrow R_j$。
2. $R_i\leftarrow cR_i$，$c\ne0$。
3. $R_i\leftarrow R_i+cR_j$。

每一步等於左乘基本矩陣 $E$：$A\mapsto EA$。基本矩陣可逆，反矩陣仍是基本矩陣。

### 消去步驟

1. 從最左非零行找 pivot。
2. 必要時換列。
3. 用 pivot 消去下方，得到 REF。
4. 若要 RREF，再把 pivot 化為 1 並消去上方。

> 流程：找 pivot → 向下消去 → 移到右下子矩陣 → 重複。

### REF 與 RREF

| | REF | RREF |
|---|---|---|
| pivot 為 1 | 不一定 | 是 |
| pivot 上方為 0 | 不一定 | 是 |
| 是否唯一 | 否 | 是 |
| 方法 | Gaussian | Gauss–Jordan |

### 常見陷阱

- 倍乘的倍數不可為 0。
- 解方程組時，增廣欄 $b$ 必須同步變動。
- 列等價不代表矩陣相等，也不一定相似。

> **考前速記：列運算＝左乘基本矩陣＝不改方程組解集合。**`,

3: String.raw`## 1-4 線性方程組

### 先決條件

- 列消去、pivot、rank 與增廣矩陣。

### 解的判定

- 有解 $\iff \operatorname{rank}A=\operatorname{rank}[A\mid b]$。
- 唯一解 $\iff$ 有解且 $\operatorname{rank}A=n$。
- 無限多解 $\iff$ 有解且 $\operatorname{rank}A<n$。
- 無解時 RREF 出現 $[0\ \cdots\ 0\mid c]$，$c\ne0$。

### 計算步驟

1. 建立 $[A\mid b]$。
2. 列消去至 REF 或 RREF。
3. 找 pivot 變數與自由變數。
4. 用參數表示自由變數。
5. 寫成 $x=x_p+x_h$。

> 幾何圖：$Ax=b$ 的解集合，是零空間 $\mathcal N(A)$ 平移到任一特解 $x_p$。

### 齊次與非齊次

| | $Ax=0$ | $Ax=b$ |
|---|---|---|
| 必有解 | 是 | 不一定 |
| 解集合 | 子空間 | 通常為仿射集合 |
| 一般解 | $x_h$ | $x_p+x_h$ |

### 常見陷阱

- 非齊次是 $Ax=b$ 且 $b\ne0$，不是寫成 $Ax\ne0$。
- nullity $=n-\operatorname{rank}A$，也是自由變數個數。

> **考前速記：先比兩個 rank，再數 pivot。**`,

4: String.raw`## 1-5 可逆矩陣充要條件

### 先決條件

- 反矩陣、行列式、rank、零空間與特徵值。

### 可逆矩陣定理

對 $A\in\mathbb F^{n\times n}$，下列等價：

- $A$ 可逆。
- $\det A\ne0$。
- $\operatorname{rank}A=n$；RREF$(A)=I$。
- $\mathcal N(A)=\{0\}$。
- $Ax=b$ 對每個 $b$ 有唯一解。
- 行向量與列向量都形成 $\mathbb F^n$ 的基底。
- $0$ 不是特徵值。
- 存在 $B$ 使 $AB=I$ 或 $BA=I$。

### 判定流程

> 方陣？ → 算 det 或 rank → 非零／滿秩 → 可逆。非方陣沒有一般雙側反矩陣。

| 已知資訊 | 最快判定 |
|---|---|
| 行列式 | 是否非 0 |
| 特徵值 | 是否含 0 |
| 列消去 | 是否每行都有 pivot |
| 向量組 | 是否形成基底 |

### 常見陷阱

- 完整等價鏈只針對方陣。
- $A$ 不可逆，不代表 $Ax=b$ 對每個 $b$ 都無解。

> **考前速記：可逆＝沒有任何維度被壓扁。**`,

5: String.raw`## 1-6 LU 分解

### 先決條件

- Gaussian elimination、基本矩陣與三角矩陣。

### 核心觀念

$A=LU$：$L$ 記錄消去倍數，$U$ 是消去後的上三角矩陣。需要換列時使用
$$PA=LU.$$

### Doolittle 步驟

1. 對 $A$ 向下消去，不把 pivot 化為 1。
2. 用 $R_i\leftarrow R_i-m_{ik}R_k$ 時，把 $m_{ik}$ 填入 $L$ 的 $(i,k)$。
3. $L$ 的對角線填 1；結果為 $U$。
4. 驗算 $LU=A$；換列時驗 $LU=PA$。

> 結構圖：$A\xrightarrow{消去}U$；消去歷史依位置收進 $L$。

### 用 LU 解 $Ax=b$

1. 解 $Ly=b$（forward substitution）。
2. 解 $Ux=y$（back substitution）。

若 $PA=LU$，第一步改成 $Ly=Pb$。

### 常見陷阱

- 零 pivot 時通常需要 pivoting，不能除以 0。
- 交換列後要同步記錄 $P$。
- $L,U$ 未指定規範時不一定唯一。

> **考前速記：U 是消去結果，L 是消去歷史。**`,

6: String.raw`## 1-7 基本行運算

### 先決條件

- 列基本運算與基本矩陣。台灣教材常用「列＝row、行＝column」。

### 三種行運算

1. $C_i\leftrightarrow C_j$。
2. $C_i\leftarrow cC_i$，$c\ne0$。
3. $C_i\leftarrow C_i+cC_j$。

行運算等於 **右乘** 基本矩陣：$A\mapsto AE$。

### 列、行比較

| | 列運算 | 行運算 |
|---|---|---|
| 矩陣乘法 | $EA$ | $AE$ |
| 混合 | 列 | 行 |
| 保留 rank | 是 | 是 |
| 保留 $Ax=b$ 原解 | 同步增廣時是 | 通常否 |

> 圖示：基本矩陣左乘換列，右乘換行。

### 操作步驟

1. 標清 $R_i$ 或 $C_j$。
2. 對 $I$ 做相同運算可得到基本矩陣。
3. 判斷放左還是右：row 左、column 右。
4. 用小矩陣驗算方向。

### 常見陷阱

- 用行運算解 $Ax=b$ 會改變未知數座標，不能當一般列消去。

> **考前速記：row 左、column 右。**`,

7: String.raw`## 2-1 二階行列式

### 先決條件

- $2\times2$ 矩陣、平面向量與反矩陣。

### 定義與幾何

$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc.$$

$|\det A|$ 是面積縮放倍數；符號表示方向是否翻轉。

> 單位正方形 → 經 $A$ 變成平行四邊形 → 面積為 $|ad-bc|$。

### 計算步驟

1. 主對角乘積 $ad$。
2. 副對角乘積 $bc$。
3. 相減得 $ad-bc$。
4. 非 0 表示可逆；為 0 表示兩方向共線。

### 快速判讀

- $\det A=0$：面積被壓成 0。
- $\det A>0$：保持方向。
- $\det A<0$：方向翻轉。
- $\det(AB)=\det A\det B$。

### 常見陷阱

- 行列式是純量，不是矩陣。
- 絕對值才是面積；負號保留方向資訊。

> **考前速記：二階 det＝主對角減副對角＝有向面積縮放。**`,

8: String.raw`## 2-2 高階行列式

### 先決條件

- 二階行列式、餘子式與列消去。

### Laplace 展開

刪除第 $i$ 列、第 $j$ 行所得 minor 為 $M_{ij}$；cofactor 為
$$C_{ij}=(-1)^{i+j}M_{ij}.$$
沿第 $i$ 列：$\det A=\sum_j a_{ij}C_{ij}$。

| + | − | + | − |
|---|---|---|---|
| − | + | − | + |
| + | − | + | − |
| − | + | − | + |

### 方法選擇

1. 很多 0：沿 0 最多的列或行展開。
2. 一般數值矩陣：先消去成上三角，再乘對角線。
3. Sarrus 只限 $3\times3$。

### 消去時追蹤 det

- 換兩列：乘 $-1$。
- 某列乘 $c$：乘 $c$。
- 某列加另一列倍數：不變。

> 流程：$A\to U$，記錄換列與倍乘；最後乘 $U$ 的對角線。

### 常見陷阱

- 展開漏掉 $(-1)^{i+j}$。
- 三角化後忘了還原換列或倍乘係數。

> **考前速記：展開挑 0 多；計算挑三角化。**`,

9: String.raw`## 2-3 行列式的性質

### 先決條件

- Laplace 展開與列基本運算。

### 必背性質

- $\det I=1$，$\det A^T=\det A$。
- $\det(AB)=\det A\det B$。
- $\det A^{-1}=1/\det A$。
- $\det(cA)=c^n\det A$。
- 三角矩陣的 det 為對角線乘積。
- 相似矩陣有相同 det。

### 多線性與交錯性

- 固定其他列時，det 對某一列線性。
- 兩列相同或成比例，det 為 0。
- 交換兩列，det 變號。
- 一列加另一列倍數，det 不變。

> 推理鏈：列向量相依 $\Longleftrightarrow\det A=0\Longleftrightarrow A$ 不可逆。

| 表達式 | 結果 |
|---|---|
| $\det(A+B)$ | 通常不能拆 |
| $\det(AB)$ | $\det A\det B$ |
| $\det(cA)$ | $c^n\det A$ |
| $\det(A^k)$ | $(\det A)^k$ |

### 常見陷阱

- det 對單一列線性，但對整個矩陣不是線性函數。

> **考前速記：乘積可拆、和不可拆、整體乘 c 要變成 $c^n$。**`,

10: String.raw`## 2-4 古典伴隨矩陣

### 先決條件

- minor、cofactor 與 Laplace 展開。

### 定義

cofactor 矩陣 $C=[C_{ij}]$，古典伴隨矩陣為
$$\operatorname{adj}(A)=C^T.$$

$$A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I.$$

若 $\det A\ne0$：
$$A^{-1}=\frac{1}{\det A}\operatorname{adj}(A).$$

### 計算步驟

1. 刪除對應列、行算 $M_{ij}$。
2. 乘 $(-1)^{i+j}$ 得 $C_{ij}$。
3. cofactor matrix 轉置得 adj$(A)$。
4. 求反矩陣時再除以 $\det A$。

> 流程：minor → 棋盤符號 → cofactor matrix → transpose → adjugate。

### 常考結論

- $\operatorname{adj}(AB)=\operatorname{adj}(B)\operatorname{adj}(A)$。
- $\det(\operatorname{adj}A)=(\det A)^{n-1}$。
- rank$(A)=n-1\Rightarrow$ rank$(\operatorname{adj}A)=1$。
- rank$(A)\le n-2\Rightarrow\operatorname{adj}A=0$。

### 常見陷阱

- 忘記最後轉置。
- adjugate 與共軛轉置（adjoint）不同。

> **考前速記：伴隨矩陣是 cofactor matrix 的轉置。**`,

11: String.raw`## 3-1 向量空間

### 先決條件

- 向量加法、純量乘法與集合。

### 核心觀念

向量空間 $V$ 必須對加法與純量乘法封閉，並滿足交換、結合、分配、零向量與反向量等公理。常見例子：

- $\mathbb R^n$、$\mathbb C^n$。
- 次數不超過 $n$ 的多項式空間 $P_n$。
- $m\times n$ 矩陣空間 $M_{m\times n}$。
- 齊次線性微分方程的解集合。

### 判定步驟

1. 確認純量域 $\mathbb F$。
2. 找零向量是否在集合內。
3. 任取 $u,v$，檢查 $u+v$。
4. 任取純量 $c$，檢查 $cu$。

> 向量空間不只是箭頭，而是一群做任何線性組合都不會跑出集合外的物件。

### 比較

| 集合 | 是向量空間？ | 原因 |
|---|---:|---|
| 通過原點的平面 | 是 | 線性組合封閉 |
| 不通過原點的平面 | 否 | 不含零向量 |
| $\{x:x_1\ge0\}$ | 否 | 負純量後不封閉 |

### 常見陷阱

- $Ax=b$ 且 $b\ne0$ 的解集合通常不是子空間。
- 不同空間的零向量外觀不同，例如零多項式。

> **考前速記：向量空間的本質＝對所有線性組合封閉。**`,

12: String.raw`## 3-2 子空間

### 先決條件

- 向量空間與線性組合。

### 子空間測試

非空集合 $W\subseteq V$ 是子空間，若對任意 $u,v\in W$、$a,b\in\mathbb F$，皆有
$$au+bv\in W.$$

實戰檢查：含零向量、加法封閉、純量乘法封閉。

### 重要子空間

對 $A\in\mathbb F^{m\times n}$：

- 零空間 $\mathcal N(A)\subseteq\mathbb F^n$。
- 行空間 $\mathcal C(A)\subseteq\mathbb F^m$。
- 列空間 $\mathcal C(A^T)\subseteq\mathbb F^n$。
- 左零空間 $\mathcal N(A^T)\subseteq\mathbb F^m$。

### 求基底流程

1. 把集合條件改寫為參數式或 $Ax=0$。
2. 解自由變數。
3. 將一般向量拆成參數的線性組合。
4. 取係數向量並檢查獨立性。

> 條件式 → RREF → 自由變數 → 參數向量 → 基底。

### 交集、聯集與和

- $U\cap W$ 一定是子空間。
- $U\cup W$ 通常不是；除非一個包含另一個。
- $U+W=\{u+w\}$ 一定是子空間。

### 常見陷阱

- 驗幾個例子不能證明封閉，必須任取元素。
- affine set 不通過原點就不是子空間。

> **考前速記：交集安全、聯集危險、和空間安全。**`,

13: String.raw`## 3-3 生成與線性獨立

### 先決條件

- 線性組合與齊次方程組。

### 定義

- span 是所有 $\sum c_iv_i$ 的集合。
- 線性獨立：$\sum c_iv_i=0$ 只有全零係數。
- 線性相依：存在不全為零的係數使組合為 0。

### 判定步驟

1. 排成 $A=[v_1\ \cdots\ v_k]$。
2. 解 $Ac=0$。
3. 每一行都有 pivot $\Rightarrow$ 獨立。
4. 有自由變數 $\Rightarrow$ 相依。
5. 是否生成 $\mathbb F^n$，看每一列是否有 pivot。

> 太少：可能獨立但生成不足。太多：可能生成完整但必相依。恰有 $n$ 個時，獨立與生成等價。

### 快速規則

- $k>n$ 個 $\mathbb F^n$ 向量必相依。
- 含零向量必相依。
- 相依集加入向量仍相依；獨立集刪向量仍獨立。
- 某向量可由其餘向量生成，整組相依。

### 常見陷阱

- span 是無限集合，不只是原本幾個向量。
- 向量排成 columns 後，pivot 要以 columns 判讀。

> **考前速記：獨立看 kernel，生成看 image。**`,

14: String.raw`## 3-4 基底與維度

### 先決條件

- 生成、線性獨立與列消去。

### 定義

基底是「線性獨立且生成整個空間」的向量組。有限維空間所有基底含相同數目的向量，此數目是維度。

### 求基底流程

**由生成集縮減：**

1. 向量排成矩陣的行。
2. RREF 找 pivot columns。
3. 回到原矩陣取對應 columns。

**由獨立集擴充：**逐一加入標準基底向量，保留能增加 rank 的向量，直到維度足夠。

### 維度公式

- $\dim P_n=n+1$。
- $\dim M_{m\times n}=mn$。
- rank–nullity：rank$(A)+$ nullity$(A)=n$。
- $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$。

| 性質 | 生成集 | 獨立集 | 基底 |
|---|---:|---:|---:|
| 可有冗餘 | 可以 | 不可 | 不可 |
| 覆蓋整空間 | 是 | 不一定 | 是 |
| 座標唯一 | 不一定 | span 中唯一 | 是 |

### 常見陷阱

- column space 基底要回原矩陣取 pivot columns。
- 基底不唯一，但維度唯一。

> **考前速記：基底＝最精簡的生成集＝最大的獨立集。**`,

15: String.raw`## 3-5 直和

### 先決條件

- 子空間的和、交集、基底與維度。

### 定義

若每個 $v\in V$ 都能唯一寫成 $v=u+w$，則
$$V=U\oplus W.$$

等價於
$$V=U+W\quad\text{且}\quad U\cap W=\{0\}.$$

### 判定步驟

1. 證明 $U+W=V$。
2. 證明交集只有零向量。
3. 或合併基底，證明它形成 $V$ 的基底。

> 一般和空間的分解可能重疊；直和只在原點重疊，因此分解唯一。

| | $U+W$ | $U\oplus W$ |
|---|---|---|
| 表示存在 | 是 | 是 |
| 表示唯一 | 不一定 | 是 |
| 交集 | 任意 | 只有 $0$ |

### 多個子空間

$U_1\oplus\cdots\oplus U_k$ 要求 $u_1+\cdots+u_k=0$ 時每個 $u_i=0$。三個以上時，只有兩兩交集為 0 通常不足。

### 常見陷阱

- 只證明交集為 0，卻沒證明生成整個 $V$。
- 不要把聯集 $U\cup W$ 與和空間 $U+W$ 混淆。

> **考前速記：直和的關鍵字是「存在且唯一」。**`,

16: String.raw`## 4-1 線性映射

### 先決條件

- 向量空間、基底與線性組合。

### 定義

$T:V\to W$ 為線性映射，若
$$T(au+bv)=aT(u)+bT(v).$$

因此 $T(0)=0$，且一組基底的像就能決定整個映射。

### 判定步驟

1. 檢查加法性 $T(u+v)=T(u)+T(v)$。
2. 檢查齊次性 $T(cu)=cT(u)$。
3. 或一次檢查 $T(au+bv)$。
4. 有常數平移項通常不是線性。

### kernel 與 image

- $\ker T=\{v:T(v)=0\}$。
- $\operatorname{im}T=\{T(v):v\in V\}$。
- $\dim V=\dim\ker T+\dim\operatorname{im}T$。
- 一對一 $\iff\ker T=\{0\}$。
- 映上 $\iff\operatorname{im}T=W$。

> $V\xrightarrow{T}W$：kernel 是被壓到原點的方向，image 是實際能到達的區域。

### 常見陷阱

- $T(x)=Ax+b$ 且 $b\ne0$ 是 affine，不是線性。
- image 只是 codomain 的子空間，不一定等於 codomain。

> **考前速記：一對一看 kernel，映上看 image。**`,

17: String.raw`## 4-2 座標化

### 先決條件

- 基底、線性組合與唯一表示。

### 座標向量

若 $\beta=(v_1,\dots,v_n)$ 且 $x=\sum c_iv_i$，則
$$[x]_\beta=\begin{bmatrix}c_1\\ \vdots\\ c_n\end{bmatrix}.$$

座標映射 $V\to\mathbb F^n$ 是線性同構。

### 計算步驟

1. 排成基底矩陣 $B=[v_1\ \cdots\ v_n]$。
2. 解 $Bc=x$。
3. 得到 $c=[x]_\beta$。
4. 還原時用 $x=B[x]_\beta$。

> 抽象向量 $x$ ↔ 係數欄向量 $[x]_\beta$。座標依賴基底，向量本身不變。

| | 向量 $x$ | 座標 $[x]_\beta$ |
|---|---|---|
| 依賴基底 | 否 | 是 |
| 換基底後 | 不變 | 改變 |

### 常見陷阱

- 基底有順序，交換基底向量會交換座標分量。
- $x=B[x]_\beta$，所以 $[x]_\beta=B^{-1}x$，不要背反。

> **考前速記：基底矩陣把座標送回實際向量。**`,

18: String.raw`## 4-3 矩陣表示法與換底公式

### 先決條件

- 座標向量、線性映射與矩陣乘法。

### 映射矩陣

給 domain 基底 $\beta=(v_1,\dots,v_n)$、codomain 基底 $\gamma$：
$$[T]_\gamma^\beta=\big[[T(v_1)]_\gamma\ \cdots\ [T(v_n)]_\gamma\big],$$
$$[T(x)]_\gamma=[T]_\gamma^\beta[x]_\beta.$$

### 建矩陣步驟

1. 依序算 $T(v_j)$。
2. 改寫成 $\gamma$ 座標。
3. 依序放成矩陣 columns。

### 換底公式

若 $P$ 的 columns 是新基底在舊基底下的座標：
$$[x]_{old}=P[x]_{new},\qquad [x]_{new}=P^{-1}[x]_{old},$$
$$[T]_{new}=P^{-1}[T]_{old}P.$$

> 新座標 → $P$ → 舊座標 → $[T]_{old}$ → $P^{-1}$ → 新座標。

### 常見陷阱

- 矩陣的 columns 對應輸入基底向量的像。
- $P$ 的定義不同會使公式外觀改變；先寫座標方向再推。
- domain、codomain 基底不同時，不是一般相似變換。

> **考前速記：先寫 $[x]_{old}=P[x]_{new}$，方向就不會背反。**`,

19: String.raw`## 4-4 核空間與像集

### 先決條件

- 線性映射、方程組與子空間。

### 定義

- kernel：被映到零的輸入方向。
- image：輸出真正能到達的部分。

若 $T(x)=Ax$：

- $\ker T=\mathcal N(A)$。
- $\operatorname{im}T=\mathcal C(A)$。
- nullity $+$ rank $=\dim V$。

### 求 kernel 基底

1. 解 $Ax=0$ 至 RREF。
2. 以自由變數參數化。
3. 拆成參數向量。

### 求 image 基底

1. RREF 找 pivot column 位置。
2. 回原矩陣取對應 columns。

> domain = 保留下來的方向 ⊕ kernel；kernel 維度是損失的自由度。

| 問題 | 判定 |
|---|---|
| 一對一？ | kernel 是否只有 0 |
| 映上？ | image 維度是否等於 codomain |
| 可逆？ | 同時一對一且映上 |

### 常見陷阱

- image 基底要取原矩陣 columns，不取 RREF columns。
- kernel 向量在 $\mathbb F^n$；image 向量在 $\mathbb F^m$。

> **考前速記：kernel 解齊次式；image 取原 pivot columns。**`,

20: String.raw`## 4-5 矩陣的秩

### 先決條件

- pivot、行空間、列空間與 kernel。

### 核心公式

$$\operatorname{rank}A=\dim\mathcal C(A)=\dim\mathcal C(A^T)=\text{pivot 數}.$$

對 $A\in\mathbb F^{m\times n}$：
$$0\le\operatorname{rank}A\le\min(m,n),$$
$$\operatorname{rank}A+\operatorname{nullity}A=n.$$

### 計算步驟

1. 化為 REF 或 RREF。
2. 數 pivot，即 rank。
3. column space 基底：回原矩陣取 pivot columns。
4. row space 基底：可取 RREF 的非零 rows。

### 常用不等式

- rank$(A)=$ rank$(A^T)$。
- rank$(AB)\le\min($rank$(A),$ rank$(B))$。
- rank$(A+B)\le$ rank$(A)+$ rank$(B)$。
- 可逆 $P,Q$ 不改 rank：rank$(PAQ)=$ rank$(A)$。

> 四大子空間：row/null 在 $\mathbb F^n$；column/left null 在 $\mathbb F^m$。

### 常見陷阱

- rank 不是非零元素個數。
- 列運算一般不保留原 column space，只保留 pivot 關係與維度。

> **考前速記：rank＝有效資訊方向數＝pivot 數。**`,

21: String.raw`## 4-6 線性映射的合成與可逆

### 先決條件

- 映射矩陣、kernel、image 與乘法順序。

### 合成

若 $T:U\to V$、$S:V\to W$：
$$(S\circ T)(u)=S(T(u)),\qquad [S\circ T]=[S][T].$$
右邊的 $T$ 先作用。

### 可逆映射

$$T^{-1}\circ T=I_U,\qquad T\circ T^{-1}=I_V.$$

有限維且 $\dim U=\dim V$ 時：
$$T\text{ 可逆}\iff T\text{ 一對一}\iff T\text{ 映上}.$$

### 判定步驟

1. 比較 domain/codomain 維度。
2. 由 kernel 判一對一，或由 image 判映上。
3. 選基底求矩陣 $A$。
4. 若 $A$ 可逆，則 $[T^{-1}]=A^{-1}$。

> $U\xrightarrow{T}V\xrightarrow{T^{-1}}U$；矩陣乘法與函數合成皆由右往左作用。

### 常見性質

- $(S\circ T)^{-1}=T^{-1}\circ S^{-1}$。
- 不同維度時，一對一與映上不等價。
- 合成前要確認 codomain 與下一個 domain 接得起來。

### 常見陷阱

- 不要把 $S\circ T$ 的矩陣順序寫成 $[T][S]$。

> **考前速記：合成矩陣右先做；反映射反序。**`,

22: String.raw`## 5-1 相似性

### 先決條件

- 換底、可逆矩陣、行列式與特徵多項式。

### 定義

若存在可逆矩陣 $P$ 使
$$B=P^{-1}AP,$$
則 $A,B$ 相似，代表同一線性算子在不同基底下的矩陣。

### 相似不變量

相似矩陣具有相同：

- 特徵多項式、特徵值及代數重數。
- 行列式、跡、rank。
- 最小多項式、Jordan block 結構。
- $\dim\ker(A-\lambda I)^k$。

但元素、特徵向量與 row space 通常不同。

### 判定流程

1. 先比 trace、det、rank、特徵多項式。
2. 任一不同就不相似。
3. 全相同仍未必相似，再比最小多項式或 Jordan 型。
4. 若兩者都可對角化且特徵值與重數相同，則相似。

> 新座標 $\xrightarrow{P}$ 舊座標 $\xrightarrow{A}$ 舊輸出 $\xrightarrow{P^{-1}}$ 新輸出。

### 常見陷阱

- 相同特徵值不必然相似，還要看 Jordan blocks。
- 等價 $B=PAQ$、合同 $B=P^TAP$ 都不同於相似。

> **考前速記：相似＝同一算子換座標；先用不變量排除。**`,

23: String.raw`## 5-2 不變子空間

### 先決條件

- 線性映射、子空間與特徵向量。

### 定義

$W\subseteq V$ 對 $T$ 不變，若
$$T(W)\subseteq W.$$
從 $W$ 出發，經 $T$ 後仍留在 $W$。

### 常見例子

- $\{0\}$ 與 $V$ 永遠不變。
- $\ker T$、$\operatorname{im}T$ 對 $T$ 不變。
- eigenspace 與 generalized eigenspace 不變。
- 特徵向量 $v$ 生成的一維空間不變。

### 判定步驟

1. 找 $W$ 的基底 $w_1,\dots,w_k$。
2. 算每個 $T(w_i)$。
3. 檢查結果是否都在 span$\{w_i\}$。
4. 全部成立即可。

### 矩陣圖示

若先放 $W$ 的基底，再補成 $V$ 的基底：
$$[T]=\begin{bmatrix}A&B\\0&C\end{bmatrix}.$$
左下角為 0 表示 $W$ 中的向量不會漏到補空間。

### 常見陷阱

- 不變只要求 $T(W)\subseteq W$，不要求相等。
- 只檢查一個向量不足；檢查整組基底才足夠。

> **考前速記：檢查不變性，只要檢查子空間基底的像。**`,

24: String.raw`## 5-3 特徵根及特徵向量

### 先決條件

- 行列式、kernel 與齊次方程組。

### 定義

若 $v\ne0$ 且 $Av=\lambda v$，則
$$(A-\lambda I)v=0.$$

$\lambda$ 是特徵值，非零的 $v$ 是對應特徵向量。

### 計算步驟

1. 求 $p_A(\lambda)=\det(\lambda I-A)$。
2. 解 $p_A(\lambda)=0$。
3. 對每個 $\lambda$ 解 $(A-\lambda I)v=0$。
4. kernel 扣除零向量就是 eigenspace 的特徵向量。

### 重數比較

- AM：$\lambda$ 在特徵多項式中的根重數。
- GM：$\dim\ker(A-\lambda I)$。
- 永遠有 $1\le GM\le AM$。

### 快速性質

- 三角矩陣的特徵值是對角元素。
- $\sum\lambda_i=\operatorname{tr}A$，$\prod\lambda_i=\det A$。
- 不同特徵值的特徵向量線性獨立。
- $A^k$ 對應 $\lambda^k$；$A^{-1}$ 對應 $1/\lambda$。

> 一般向量會轉向；特徵向量只伸縮或反向，不離開自身直線。

### 常見陷阱

- 零向量永遠不是特徵向量。
- det 的符號慣例可不同，但全題要一致。

> **考前速記：先解 det 找 λ，再解 kernel 找 v。**`,

25: String.raw`## 5-4 對角化

### 先決條件

- 特徵值、特徵向量、基底與相似性。

### 定義與條件

$$P^{-1}AP=D$$
且 $D$ 對角，等價於 $A$ 有 $n$ 個線性獨立特徵向量。每個特徵值都需滿足 GM = AM。

### 計算步驟

1. 求所有特徵值與 AM。
2. 求各 eigenspace 基底與 GM。
3. 若總共有 $n$ 個獨立特徵向量，排成 $P=[v_1\cdots v_n]$。
4. $D$ 依相同順序放 $\lambda_i$。
5. 驗算 $AP=PD$。

### 快速充分條件

- $n$ 個相異特徵值 $\Rightarrow$ 可對角化。
- 實對稱／複 Hermitian 可正交／么正對角化。

| | 可對角化 | 不可對角化 |
|---|---|---|
| 特徵向量 | 足以形成基底 | 不足 $n$ 個 |
| 標準形 | 對角矩陣 | Jordan 型 |
| 算 $A^k$ | $PD^kP^{-1}$ | Jordan block |

### 常見陷阱

- 重根不等於不能對角化，關鍵是 GM。
- $P$ 的 columns 與 $D$ 的對角順序必須配對。

> **考前速記：看特徵向量夠不夠，不是只看根有沒有重複。**`,

26: String.raw`## 5-5 冪等算子與矩陣

### 先決條件

- 特徵值、kernel、image、直和與投影。

### 定義

$$P^2=P.$$

### 必背性質

- 特徵值只有 $0$ 或 $1$。
- 最小多項式整除 $x(x-1)$，所以一定可對角化。
- $V=\operatorname{im}P\oplus\ker P$。
- $\operatorname{tr}P=\operatorname{rank}P$。
- $I-P$ 也冪等，image 與 kernel 對調。

### 分解步驟

任取 $v$：
$$v=Pv+(v-Pv).$$

- $Pv\in\operatorname{im}P$。
- $P(v-Pv)=0$，故 $v-Pv\in\ker P$。

> $v$ 被拆成保留分量 $Pv$＋被丟掉分量 $(I-P)v$。

| | 一般投影 | 正交投影 |
|---|---|---|
| $P^2=P$ | 是 | 是 |
| $P^H=P$ | 不一定 | 是 |
| image/kernel | 直和 | 互相正交 |

### 常見陷阱

- 冪等且可逆只能是 $I$。
- 冪等不必是正交投影；還要 self-adjoint。

> **考前速記：投影兩次與一次相同；特徵值只有 0、1。**`,

27: String.raw`## 5-6 對角化的應用

### 先決條件

- $A=PDP^{-1}$ 與特徵值。

### 矩陣冪與函數

$$A^k=PD^kP^{-1},\qquad f(A)=Pf(D)P^{-1}.$$

例如
$$e^{At}=Pe^{Dt}P^{-1}.$$

線性微分方程 $x'=Ax$ 的解為 $x(t)=e^{At}x(0)$。

### 離散動態系統

$$x_{k+1}=Ax_k\quad\Rightarrow\quad x_k=PD^kP^{-1}x_0.$$

- $|\lambda|<1$：衰減。
- $|\lambda|=1$：維持或震盪。
- $|\lambda|>1$：成長。

> 初始向量 → 分解到特徵方向 → 各乘 $\lambda_i^k$ → 合成回原座標。

### 計算步驟

1. 求 $P,D$。
2. 算 $c=P^{-1}x_0$。
3. 每分量乘 $f(\lambda_i)$ 或 $\lambda_i^k$。
4. 左乘 $P$ 回原座標。

### 常見陷阱

- 不可對角化時要改用 Jordan 型或 Cayley–Hamilton。
- 最大特徵值若有同模多根，需一起分析。

> **考前速記：對角化把耦合系統拆成獨立 scalar modes。**`,

28: String.raw`## 5-7 特徵根的近似解法

### 先決條件

- 特徵值、向量範數與迭代。

### Power method

若 $|\lambda_1|>|\lambda_2|\ge\cdots$，且初始向量含 $v_1$ 分量，反覆乘 $A$ 後方向趨近主導特徵向量。

### 計算步驟

1. 選 $x_0\ne0$。
2. 算 $y_k=Ax_{k-1}$。
3. 正規化 $x_k=y_k/\|y_k\|$。
4. 用 Rayleigh quotient：
   $$\rho(x_k)=\frac{x_k^HAx_k}{x_k^Hx_k}.$$
5. 直到方向或估計值收斂。

| 方法 | 目標 |
|---|---|
| Power | 最大 $|\lambda|$ |
| Inverse power | 最小 $|\lambda|$ |
| Shifted inverse | 最接近 $\mu$ |

Shifted inverse 每輪解 $(A-\mu I)y=x$，不要真的求反矩陣。

> 收斂速度約受 $|\lambda_2/\lambda_1|$ 控制，比值越小越快。

### 常見陷阱

- 初始向量沒有主導方向分量時會失敗。
- 最大模不唯一時可能震盪。

> **考前速記：反覆乘 A 抓最大模；反覆解 A 抓最小模。**`,

29: String.raw`## 5-8 Markov 鍊

### 先決條件

- 機率向量、矩陣冪與特徵值。

### 狀態轉移

column-stochastic 慣例下，每個 column 和為 1：
$$x_{k+1}=Px_k.$$
若採 row-vector 慣例，則是 $x_{k+1}^T=x_k^TP$。先看題目定義。

### 穩態分布

$$P\pi=\pi,$$
所以穩態是特徵值 1 的特徵向量，再正規化使分量和為 1。

### 計算步驟

1. 建立 $P$，確認非負與機率和為 1。
2. 短期分布算 $x_k=P^kx_0$。
3. 解 $(P-I)\pi=0$。
4. 加條件 $\sum_i\pi_i=1$。
5. 檢查分量非負。

> 狀態是節點，箭頭權重是轉移機率；每個出發狀態的機率總和為 1。

### 長期收斂

有限鏈若 irreducible 且 aperiodic，典型情況有唯一正穩態，並由各初始分布收斂到它。

### 常見陷阱

- row/column 慣例不要混用。
- 有穩態不代表一定從所有初始值收斂，還要看連通與週期。

> **考前速記：穩態就是特徵值 1 的機率特徵向量。**`,

30: String.raw`## 6-1 冪零算子／矩陣

### 先決條件

- 矩陣冪、特徵值、kernel 與最小多項式。

### 定義

若存在正整數 $k$ 使 $N^k=0$，則 $N$ 冪零。最小的 $k$ 是 nilpotency index。

### 必背性質

- 唯一特徵值是 0。
- 特徵多項式為 $\lambda^n$。
- 最小多項式為 $x^r$，$r$ 是最大 Jordan block 大小。
- 若 $N^r=0$：
  $$(I-N)^{-1}=I+N+\cdots+N^{r-1}.$$
- trace 與 determinant 都是 0。

### 判定流程

1. 直接算冪找最小 $r$；或
2. 看最小多項式是否為 $x^r$；或
3. 看 Jordan 型是否全為特徵值 0 的 blocks。

> kernel 鏈：$\ker N\subseteq\ker N^2\subseteq\cdots\subseteq V$。

### 常見陷阱

- 冪零矩陣一般不可對角化；可對角化的冪零矩陣只能是 0。
- 最大 Jordan block 決定消失次數，不是 block 數量。

> **考前速記：冪零＝有限次後消失；最大 Jordan block 決定次數。**`,

31: String.raw`## 6-3 Jordan 型

### 先決條件

- 特徵值、廣義特徵向量、冪零矩陣與相似性。

### Jordan block

$$J_k(\lambda)=\begin{bmatrix}\lambda&1&&0\\&\lambda&\ddots&\\&&\ddots&1\\0&&&\lambda\end{bmatrix}.$$

複數域上，每個方陣都相似於 Jordan blocks 的直和。

### 結構判讀

- block 數 = GM。
- blocks 大小總和 = AM。
- 最大 block 大小 = 最小多項式中 $(x-\lambda)$ 的指數。

### 求結構步驟

1. 求特徵值與 AM。
2. 算 $d_k=\dim\ker(A-\lambda I)^k$。
3. $d_k-d_{k-1}$ = 大小至少為 $k$ 的 block 數。
4. 用差分推回每種大小。
5. 求廣義特徵鏈：$(A-\lambda I)v_{j+1}=v_j$。

> 鏈圖：$v_k\mapsto v_{k-1}\mapsto\cdots\mapsto v_1\mapsto0$。

### 常見陷阱

- block 排列不唯一，但大小集合唯一。
- 特徵多項式不能單獨決定 blocks。
- 廣義特徵向量排列要配合 Jordan block 方向。

> **考前速記：AM 算總格數，GM 算 block 數，minimal 算最大 block。**`,

32: String.raw`## 6-4 Cayley–Hamilton 定理及其應用

### 先決條件

- 特徵多項式與矩陣多項式。

### 定理

若
$$p_A(t)=t^n+c_{n-1}t^{n-1}+\cdots+c_0,$$
則矩陣滿足自身特徵方程：
$$p_A(A)=A^n+c_{n-1}A^{n-1}+\cdots+c_0I=0.$$

### 降冪步驟

1. 求 $p_A(t)$。
2. 用 $p_A(A)=0$ 表示 $A^n$。
3. 或做多項式除法 $t^k=q(t)p_A(t)+r(t)$。
4. 代入後 $A^k=r(A)$，其中 $\deg r<n$。

### 求反矩陣

若 $c_0\ne0$：
$$A^{-1}=-\frac1{c_0}\left(A^{n-1}+c_{n-1}A^{n-2}+\cdots+c_1I\right).$$

> 所有高次矩陣冪，都能折回 $I,A,\dots,A^{n-1}$ 的線性組合。

### 常見陷阱

- 常數項代入矩陣後是 $c_0I$。
- 特徵多項式符號慣例要一致。
- CH 不一定是最低次關係；最低次由 minimal polynomial 給出。

> **考前速記：先做 scalar polynomial，再把 t 換成 A。**`,

33: String.raw`## 6-5 Jordan 型的應用

### 先決條件

- Jordan block、二項式與矩陣函數。

### Jordan block 的冪

寫 $J=\lambda I+N$，其中 $N$ 冪零：
$$J^k=\sum_{r=0}^{s-1}\binom{k}{r}\lambda^{k-r}N^r.$$

### 矩陣函數

$$f(J)=\sum_{r=0}^{s-1}\frac{f^{(r)}(\lambda)}{r!}N^r.$$

$$e^{Jt}=e^{\lambda t}\left(I+tN+\frac{t^2}{2!}N^2+\cdots\right).$$

### 計算步驟

1. 找 $A=PJP^{-1}$。
2. 逐 block 算 $f(J_i)$。
3. 合併為 $f(J)$。
4. $f(A)=Pf(J)P^{-1}$。

> 特徵值決定指數伸縮；冪零部分產生 $t,t^2,\dots$ 多項式因子。

### 穩定性

- Re$(\lambda)<0$：衰減。
- Re$(\lambda)>0$：成長。
- Re$(\lambda)=0$ 且 block 大於 1：多項式成長。

### 常見陷阱

- 不可對角化時若只算 $f(\lambda)$，會漏掉導數項。

> **考前速記：Jordan＝對角化公式加上導數／二項式修正。**`,

34: String.raw`## 6-6 極小多項式

### 先決條件

- 矩陣多項式、Cayley–Hamilton 與 Jordan 型。

### 定義

$m_A(t)$ 是首一、次數最低且滿足 $m_A(A)=0$ 的非零多項式。

### 必背關係

- $m_A$ 整除任何 annihilating polynomial。
- $m_A(t)\mid p_A(t)$。
- $m_A,p_A$ 有相同的不同根。
- $(t-\lambda)$ 在 $m_A$ 的指數 = 最大 $\lambda$-Jordan block 大小。
- $A$ 可對角化 $\iff m_A$ 分裂且無重根。

### 求法

1. 由特徵多項式列候選因子。
2. 從最低次測試是否使 $A$ 歸零；或
3. 找 $I,A,A^2,\dots$ 第一個線性相依關係；或
4. 從 Jordan 型直接讀取。

| | 特徵多項式 | 最小多項式 |
|---|---|---|
| 次數 | 固定 $n$ | 不超過 $n$ |
| 決定 AM | 是 | 否 |
| 決定最大 block | 否 | 是 |
| 判對角化 | 不足 | 可以 |

### 常見陷阱

- 相同特徵多項式不代表相同最小多項式。
- 「最小」是次數最低，不是係數最小。

> **考前速記：characteristic 看總量，minimal 看最大 Jordan 鏈。**`,

35: String.raw`## 7-1 內積

### 先決條件

- 向量空間、複數共軛與正定性。

### 內積公理

複數空間常用
$$\langle x,y\rangle=x^Hy.$$

- 共軛對稱：$\langle x,y\rangle=\overline{\langle y,x\rangle}$。
- 對一側線性、另一側共軛線性；依教材慣例固定。
- 正定：$\langle x,x\rangle\ge0$，等號只在 $x=0$。

### 導出概念

- 範數：$\|x\|=\sqrt{\langle x,x\rangle}$。
- 距離：$d(x,y)=\|x-y\|$。
- 正交：$x\perp y\iff\langle x,y\rangle=0$。
- 實空間夾角：$\cos\theta=\langle x,y\rangle/(\|x\|\|y\|)$。

### 必背不等式

- Cauchy–Schwarz：$|\langle x,y\rangle|\le\|x\|\|y\|$。
- Triangle：$\|x+y\|\le\|x\|+\|y\|$。
- 若 $x\perp y$：$\|x+y\|^2=\|x\|^2+\|y\|^2$。

> 內積測量方向相似度；正交時相似度為 0。

### 常見陷阱

- 複數內積漏共軛，會破壞正定性。
- 正交不表示其中一個向量必為 0。

> **考前速記：內積生出長度、角度、距離與正交。**`,

36: String.raw`## 7-2 Gram–Schmidt 正交化及 QR 分解

### 先決條件

- 內積、投影、線性獨立與基底。

### Gram–Schmidt

$$u_1=v_1,$$
$$u_k=v_k-\sum_{j=1}^{k-1}\frac{\langle v_k,u_j\rangle}{\langle u_j,u_j\rangle}u_j,$$
再令 $q_k=u_k/\|u_k\|$。

### 手算步驟

1. 第一向量直接保留。
2. 新向量減去在既有正交方向上的所有投影。
3. 檢查結果非零。
4. 最後再正規化，可減少根號運算。

> $v_k$ − 已知方向的影子 = 新的垂直分量 $u_k$。

### QR 分解

若 $A=[v_1\cdots v_n]$ columns 獨立，則
$$A=QR,$$
$Q$ 的 columns orthonormal，$R=Q^HA$ 為上三角。

### 用途

- 最小平方：$Rx=Q^Hb$。
- 建立 orthonormal basis。
- QR iteration 近似特徵值。

### 常見陷阱

- 投影分母是 $\langle u_j,u_j\rangle$，不是 $\|u_j\|$。
- 原向量相依時會出現 $u_k=0$。
- 數值計算偏好 modified GS，穩定性較好。

> **考前速記：GS 逐一減影子；Q 收方向，R 收係數。**`,

37: String.raw`## 7-3 正交投影

### 先決條件

- 內積、正交基底與 Gram–Schmidt。

### 投影公式

$$\operatorname{proj}_u b=\frac{\langle b,u\rangle}{\langle u,u\rangle}u.$$

若 $Q$ 的 columns 是 $W$ 的 orthonormal basis：
$$\hat b=QQ^Hb,\qquad P=QQ^H.$$

一般滿 column rank 的 $A$：
$$P=A(A^HA)^{-1}A^H.$$

### 最小平方步驟

1. $Ax\approx b$，殘差 $r=b-A\hat x$。
2. 最佳近似要求 $r\perp\mathcal C(A)$。
3. 得 $A^HA\hat x=A^Hb$。
4. 滿 column rank 時，$\hat x=(A^HA)^{-1}A^Hb$。
5. 投影向量是 $A\hat x=Pb$。

> 直角圖：$b=\hat b+r$，$\hat b\in W$、$r\in W^\perp$；垂直距離最短。

### 投影矩陣性質

- $P^2=P$。
- 正交投影另有 $P^H=P$。
- image$(P)=W$，kernel$(P)=W^\perp$。

### 常見陷阱

- $\hat x$ 是係數，$A\hat x$ 才是投影向量。
- $A^HA$ 可逆需要 columns 獨立。
- 實務數值計算 QR 通常比 normal equations 穩定。

> **考前速記：最佳近似的殘差必與可用子空間正交。**`,

38: String.raw`## 7-4 正交補空間

### 先決條件

- 內積、子空間、kernel 與 image。

### 定義

$$W^\perp=\{v:\langle v,w\rangle=0\ \text{對所有 }w\in W\}.$$

有限維時：

- $V=W\oplus W^\perp$。
- $(W^\perp)^\perp=W$。
- $\dim W+\dim W^\perp=\dim V$。
- $U\subseteq W\Rightarrow W^\perp\subseteq U^\perp$。

### 四大基本子空間

$$\mathcal N(A)=\mathcal C(A^H)^\perp,$$
$$\mathcal N(A^H)=\mathcal C(A)^\perp.$$

> $\mathbb F^n=$ row space $\oplus$ null space；$\mathbb F^m=$ column space $\oplus$ left null space。

### 求 $W^\perp$ 基底

1. 把 $W$ 的生成向量共軛轉置後排成 rows。
2. 解 $Ax=0$。
3. 解空間基底就是 $W^\perp$ 基底。

### 常見陷阱

- $W^\perp$ 不是「不在 W」的所有向量，而是與 W 每個向量都正交。
- $U\cap W=\{0\}$ 不代表 $U\perp W$。

> **考前速記：row ⟂ null；column ⟂ left null。**`,

39: String.raw`## 8-1 伴隨算子

### 先決條件

- 內積、共軛轉置與線性映射矩陣。

### 定義

$$\langle Tx,y\rangle=\langle x,T^*y\rangle.$$

標準複數內積與 orthonormal basis 下：
$$[T^*]=[T]^H.$$
實數情況為 $A^T$。

### 計算步驟

1. 確認內積與基底是否標準 orthonormal。
2. 標準情況直接取 conjugate transpose。
3. 若內積的 Gram matrix 為 $G$，則
   $$A^*=G^{-1}A^HG.$$
4. 代回內積等式驗證。

### 必背性質

- $(S+T)^*=S^*+T^*$。
- $(cT)^*=\bar cT^*$。
- $(ST)^*=T^*S^*$。
- $(T^*)^*=T$。
- $(T^{-1})^*=(T^*)^{-1}$。
- $(\operatorname{im}T)^\perp=\ker T^*$。

> 把 $T$ 從內積左邊搬到右邊，就變成 $T^*$。

### 常見陷阱

- 古典伴隨 adj$(A)$ 與共軛轉置 $A^H$ 完全不同。
- 非 orthonormal basis 下不能直接把矩陣共軛轉置。

> **考前速記：伴隨是算子跨過內積符號時的樣子。**`,

40: String.raw`## 8-2 正規算子與矩陣

### 先決條件

- 伴隨、特徵值、orthonormal basis 與對角化。

### 定義與定理

$$A^HA=AA^H.$$

複內積空間的 spectral theorem：
$$A\text{ normal}\iff A\text{ 可被 unitary diagonalization}.$$

即存在 unitary $U$ 使 $U^HAU=D$。

### 類別比較

| 類型 | 條件 | 特徵值 |
|---|---|---|
| Hermitian | $A^H=A$ | 實數 |
| skew-Hermitian | $A^H=-A$ | 純虛數或 0 |
| unitary | $A^HA=I$ | $|\lambda|=1$ |
| normal | $A^HA=AA^H$ | 可么正對角化 |

前三類都是 normal。

### 判定步驟

1. 算 $A^H$。
2. 比較 $A^HA$ 與 $AA^H$。
3. 或證明存在 orthonormal eigenbasis。

> Hermitian、skew-Hermitian、unitary 都包含在 normal 類中，但彼此不完全包含。

### 常見陷阱

- 一般實 normal 矩陣可能有複特徵值。
- 可對角化不一定能么正對角化；後者才等價於 normal。

> **考前速記：normal 的真正價值＝有 orthonormal eigenbasis。**`,

41: String.raw`## 8-3 么正及正交算子的特性

### 先決條件

- 內積、伴隨與 orthonormal basis。

### 定義

- Unitary：$U^HU=UU^H=I$。
- Orthogonal：$Q^TQ=QQ^T=I$。

因此 $U^{-1}=U^H$、$Q^{-1}=Q^T$。

### 等價性質

- columns 形成 orthonormal basis。
- rows 形成 orthonormal basis。
- 保長度、內積、距離與角度。

### 特徵值與行列式

- unitary：$|\lambda|=1$。
- orthogonal 的實特徵值只能是 $\pm1$，也可能有成對複根。
- $|\det U|=1$；$\det Q=\pm1$。

| $\det Q$ | 幾何意義 |
|---:|---|
| $+1$ | 旋轉／保持方向 |
| $-1$ | 含反射／翻轉方向 |

> 單位圓經 orthogonal matrix 後仍是單位圓，只改方向、不改形狀。

### 判定步驟

1. 確認是方陣。
2. 檢查 columns 自身內積為 1、彼此為 0。
3. 或直接驗 $Q^TQ=I$、$U^HU=I$。

### 常見陷阱

- orthogonal matrix 是 columns orthonormal，不是「矩陣彼此正交」。
- 複特徵值不必為 $\pm1$，但模長必為 1。

> **考前速記：unitary／orthogonal＝不改長度與角度。**`,

42: String.raw`## 8-5 正定及正半定算子與矩陣

### 先決條件

- Hermitian 矩陣、特徵值、二次型與主子式。

### 定義

通常先假設 $A=A^H$：

- 正定 PD：$x^HAx>0$，對所有 $x\ne0$。
- 正半定 PSD：$x^HAx\ge0$，對所有 $x$。
- 負定／負半定：不等號反向。
- 不定：二次型可正也可負。

### 判定比較

| 方法 | PD | PSD |
|---|---|---|
| 特徵值 | 全部 $>0$ | 全部 $\ge0$ |
| Sylvester | leading principal minors 全正 | 不可只看 leading |
| principal minors | 全正 | 全非負 |
| Cholesky | $A=LL^H$ 且對角正 | 需廣義處理 |

### 二階快速判定

$$A=\begin{bmatrix}a&b\\b&d\end{bmatrix}$$
正定 $\iff a>0$ 且 $ad-b^2>0$。

### 計算步驟

1. 確認 Hermitian／symmetric。
2. 小矩陣可看 principal minors。
3. 已知 spectrum 就看特徵值符號。
4. $A=B^HB$ 必 PSD；$B$ 滿 column rank 時 PD。

> $x^TAx=c$：PD 形成橢圓／橢球；特徵向量給主軸，特徵值控制曲率。

### 常見性質

- PD 可逆且 det $>0$；PSD 不一定可逆。
- $A$ PD $\Rightarrow A^{-1}$ PD。

### 常見陷阱

- PSD 要看所有 principal minors，不能只看 leading minors。
- 對角元素全正不保證正定。
- 非對稱二次型看 $(A+A^T)/2$。

> **考前速記：正定＝每個非零方向能量皆正；最快看特徵值或 Sylvester。**`

};
