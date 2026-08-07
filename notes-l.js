// 線性代數筆記資料 (來源: @chi-hsu HackMD 線代筆記)
window.NOTES_DATA = window.NOTES_DATA || {};
window.NOTES_DATA.l = {

0: `## 1-1 矩陣及矩陣運算

1. 矩陣分割（滿簡單，略）

2. **共軛轉置** conjugate transpose
   - 定義：$A^T$ 後，裡面 element 取共軛，$a_{ij}\\rightarrow \\overline{a_{ij}}$
   - $(A^H)^H = A$
   - $(AB)^H = B^H A^H$
   - $(\\alpha A \\pm \\beta B)^H = \\overline{\\alpha}A^H\\pm \\overline{\\beta}B^H$

3. **轉置** transpose
   - $(A^T)^T = A$
   - $(AB)^T = B^T A^T$
   - $(\\alpha A \\pm \\beta B)^T = \\alpha A^T\\pm \\beta B^T$

4. **跡數** trace
   - 定義：對角線元素合
   - $tr(\\alpha A \\pm \\beta B)=\\alpha\\, tr(A)\\pm \\beta\\, tr(B)$
   - $A \\in F^{m \\times n},\\ B \\in F^{n \\times m},\\ tr(AB)=tr(BA)$
   - 證明：用 sigma 把裡面元素操作一下就完成了
   - $tr(A^T A)=0 \\implies A=O$`,

1: `## 1-2 反矩陣

- 反矩陣 (inverse matrix) = 非奇異矩陣 (nonsingular matrix)
  - 只有 $n \\times n$ 矩陣存在反矩陣
  - $(AB)^{-1} = B^{-1}A^{-1}$
  - $(A_1 A_2 \\cdots A_k)^{-1} = A_k^{-1} A_{k-1}^{-1} \\cdots A_1^{-1}$
    - 證明 inverse = 某串算式，不是要你求 inverse，而是要你把它跟某人相乘得到 $I$
    - $I$ 不是 $I$，而是 $AA^{-1}$

- 求 $n \\times n$ 矩陣的 inverse，時間複雜度 $O(n^3)$

> 其他練習：例17, 18，精選範例3, 5`,

2: `## 1-3 列基本運算

1. **elementary row operation** — 對矩陣 A 的三種操作
   - 第一型列運算：A 的 i, j 列交換，$r_{ij}(A)$
   - 第二型列運算：A 的第 i 列乘 k 倍，$k\\neq 0$，$r_i^{(k)}(A)$
   - 第三型列運算：A 的第 i 列乘 k 倍加到第 j 列，$r_{ij}^{(k)}(A)$

2. **row elementary matrix**
   - 用法和例子看 p1-35 例22

> 其他練習：精選範例4, 5`,

3: `## 1-4 線性方程組

1. **擴增矩陣** Augmented matrix：$[A|b]$ 是 $Ax=b$ 的擴增矩陣

2. $Ax=b$ 有解（unique 或 infinitely）稱作 **consistent**，否則稱作 **inconsistent**

3. **齊次/非齊次** Homogeneous/nonhomogeneous
   - $Ax=0$ 為齊次線性系統，他的解叫做齊次解，且他必有 trivial solution **0**
   - $Ax\\neq 0$ 為非齊次線性系統

4. **列梯形式** row-echelon form (ref)
   - 所有 0 列在非 0 列下方
   - 每一列最左邊的非 0 項愈下方愈靠右
   - 每一列最左邊的非 0 項為 1
   - 每個矩陣都 row equivalent 某個唯一 row echelon form
   - 用高斯消去法 (Gaussian elimination)

5. **簡化列梯形式** reduced row echelon form (rref)
   - 為列梯形式
   - 每一列最左邊非 0 項所在的行，其他元素為 0
   - 每個矩陣都 row equivalent 某個唯一 reduced row echelon form
   - 用 Gauss-Jordan 消去法
   - <font color=red>考試若規定用某某消去法，一定要做到最後一步</font>

6. 這張有關 rank 的內容，直接看第四章

> 其他練習：精選範例3, 5`,

4: `## 1-5 可逆矩陣充要條件

- $A,B \\in F^{m \\times n}$，A 列等價於 B $\\iff$ 存在可逆矩陣 $P \\in F^{m \\times m}$ 使得 $B=PA$

- Let $A\\in F^{n \\times n}$，下列敘述等價：
  1. A is 可逆 (invertible)
  2. $Ax=0$ 只有 0 解
  3. $xA=0$ 只有 0 解
  4. A（行/列）等價於 $I_n$
  5. A 是若干（行/列）基本矩陣乘積
  6. $A$ 具左反 $B\\in F^{n \\times n}$，且 $A^{-1}=B$
  7. $A$ 具右反 $C\\in F^{n \\times n}$，且 $A^{-1}=C$
  8. $\\forall b \\in F^{n \\times 1},\\ Ax=b$ 有解
  9. $\\forall b \\in F^{1 \\times n},\\ xA=b$ 有解
  10. $\\forall b \\in F^{n \\times 1},\\ Ax=b$ 有唯一解
  11. $\\forall b \\in F^{1 \\times n},\\ xA=b$ 有唯一解
  12. $\\det(A) \\neq 0$
  13. $rank(A)=\\dim(RS(A))=\\dim(CS(A))=n$
  14. $adj(A)$ is invertible
  15. $\\ker(A) = Lker(A)=\\{0\\}$
  16. A 為行/列獨立

- 上面證明都滿經典的，最好都做一次

> 其他題目：精選範例3, 4, 5`,

5: `## 1-6 LU 分解

**定義**：$A \\in F^{m \\times n}$，$L\\in F^{m \\times m}$ 為下三角矩陣，$U \\in F^{m \\times n}$ 是樞元(pivot)未必為 1 的列梯形矩陣，$A=LU$

**步驟**：參考 p1-76

**LDU 分解**：
- L, U 跟上面一樣，$D\\in F^{m \\times m}$ 是對角矩陣

**LU 分解求 $Ax=b$ 的解**：
- let $A=LU$，so $Ax=b \\Rightarrow LUx=b$
- let $Ux=y$，then $Ly=b$
- 解 $Ly=b$ 的 y
- 解 $Ux=y$ 的 x

**Permutation matrix**：把 $I$ 的行 or 列做任意排列，得到的矩陣

> ⚠️ LU 分解過程不能做列交換，因此並非每個矩陣皆可做 LU 分解

> 其他題目：精選範例1, 2, 3`,

6: `## 1-7 基本行運算

- **elementary column operation** — 對矩陣 A 的三種操作
  - 第一型行運算：A 的 i, j 行交換，$c_{ij}(A)$
  - 第二型行運算：A 的第 i 行乘 k 倍，$k\\neq 0$，$c_i^{(k)}(A)$
  - 第三型行運算：A 的第 i 行乘 k 倍加到第 j 行，$c_{ij}^{(k)}(A)$

- **column elementary matrix**：用法和例子看 p1-91 例46

- 基本運算 elementary operation 指基本列運算 或 基本行運算
- 基本矩陣 elementary matrix 指列基本矩陣 或 行基本矩陣

> 其他練習：精選範例1, 2`,

7: `## 2-1 二階行列式

**定義**：$A=\\begin{pmatrix} a & b\\\\ c & d \\end{pmatrix} \\in F^{2 \\times 2}$，定義 A 的行列式 Determinant 為 $ad-bc$

計做 $\\det(A)$ 或 $|A|$`,

8: `## 2-2 高階行列式

1. 定義：略，反正都會寫。只須注意 $A \\in F^{1 \\times 1}$ 時 $\\det(A)=a_{11}$

2. **餘因子**：略，會求就好，他就是算古典伴隨矩陣 (adj) 或反矩陣時會用到的那個咚咚

3. $\\det(A) = \\det(A^T)$

> 其他練習：精選範例2, 4`,

9: `## 2-3 行列式的性質

1. Let $A \\in F^{n \\times n},\\ n\\geq 2$，A 有兩行 or 兩列相同，$\\det(A)=0$

2. Let $A \\in F^{n \\times n}$：
   - $\\det$ 行交換 $r_{ij}(A)$ or 列交換 $c_{ij}(A)$，$\\det(A) \\rightarrow -\\det(A)$
   - $\\det$ 某行/列乘 $k$，$\\det(A) \\rightarrow k\\,\\det(A)$
   - 某行/列乘 k 加上另一行/列，det 不變：$\\det(A) \\rightarrow \\det(A)$

3. $A, B \\in F^{n \\times n},\\ \\det(AB)=\\det(A)\\det(B)$

4. $\\det(\\alpha A) = \\alpha^n \\det(A)$

5. **skew-symmetric**：$A^T = -A$

6. If A is invertible，$\\det(A^{-1})=\\dfrac{1}{\\det(A)}$

7. [Vandermonde matrix](https://en.wikipedia.org/wiki/Vandermonde_matrix)

8. $A, B, C\\in F^{n \\times n}$：
$$\\det\\begin{pmatrix} A & C\\\\ O & B \\end{pmatrix} = \\det\\begin{pmatrix} A & O\\\\ C & B \\end{pmatrix} = \\det(A)\\det(B)$$

9. Upper/Lower triangular matrix 的 $\\det(A) = \\prod_{i=1}^{n} a_{ii}$（對角線元素相乘）

> 其他練習：精選範例1, 5, 11`,

10: `## 2-4 古典伴隨矩陣

1. 略，會求就好

2. $A\\in F^{n \\times n}$ is invertible，$A^{-1}=\\dfrac{1}{\\det(A)}\\,adj(A)$

3. $A\\in F^{n \\times n}$ is invertible，$adj(A)^{-1}=\\dfrac{A}{\\det(A)}$

4. $A$ is invertible $\\iff adj(A)$ is invertible

5. **克拉瑪公式** Cramer's rule（略）

> 其他練習：p2-46 例26，精選範例5, 7`,

11: `## 3-1 向量空間

假設 V 為非空集合，F 為一個體，滿足十大公設，稱 V 為佈於 F 的**向量空間** (vector space)，$\\forall u,v,w \\in V;\\ \\forall \\alpha ,\\beta \\in F$：

1. 唯一存在 $u+v \\in V$
2. 唯一存在 $\\alpha \\cdot v \\in V$
3. $u+v=v+u$
4. $(u+v)+w=u+(v+w)$
5. $v+0=0+v=v$
6. $-v \\in V,\\ v+(-v)=(-v)+v=0$
7. $\\alpha\\cdot(u+v)=\\alpha\\cdot u+ \\alpha\\cdot v$
8. $(\\alpha + \\beta)\\cdot v = \\alpha\\cdot v + \\beta\\cdot v$
9. $(\\alpha\\beta)\\cdot v = \\alpha\\cdot(\\beta\\cdot v)$
10. $1\\cdot v = v$

**口訣**：
- 唯一存在 (1, 2)、單位元 (5, 10)
- 加法反 (6)、交換結合 (3, 4)
- 乘分配交換結合 (7, 8, 9)

> 其他練習：精選範例1, 2, 3`,

12: `## 3-2 子空間

1. **子空間** (subspace)
   - 假設 $(V,+,\\cdot)$ 為一個佈於 F 的向量空間，若 W 為 V 的子集且 $(W,+,\\cdot)$ 仍為一個佈於 F 的向量空間，稱 W 為 V 的子空間
   - V 為 V 的子空間；$\\{0\\}$ 稱為零空間 (zero space)，為任何向量空間的子空間

2. **==證明某 subset S 是否為子空間==（p3-15 例5）**
   1. 證明零矩陣（零空間）$O$ 在 S 中
   2. 已知 $A, B\\in S$，證明 $\\alpha A + \\beta B$ 在 S 中

3. **子空間充要條件**
   - 假設 $(V,+,\\cdot)$ 為一個佈於 F 的向量空間，且 $W \\subseteq V,\\ W \\neq \\emptyset$，則
   - $(V,+,\\cdot)$ 為 $(W,+,\\cdot)$ 的子空間
   - $\\iff\\ \\forall \\alpha, \\beta \\in F,\\ u,v \\in W,\\ \\alpha u+\\beta v\\in W$

4. 子空間必要條件：若 W 為 V 的子空間，則 $0 \\in W$，且 $v \\in W \\implies -v \\in W$

5. $W_1 \\cap W_2$ 也是 V 的子空間

6. **和空間**：$W_1+W_2+...+W_k = \\{w_1+w_2+...+w_k\\,|\\,w_i \\in W_i\\}$
   - $W_1 + W_2$ 為 V 的子空間

7. **四個基本子空間**，$A \\in F^{n \\times m}$：
   - $CS(A)=\\{Ax\\,|\\,x \\in F^{n \\times 1}\\}$，A 的行空間
   - $RS(A)=\\{xA\\,|\\,x \\in F^{1 \\times m}\\}$，A 的列空間
   - $ker(A)=\\{x \\in F^{n \\times 1},\\ Ax=0\\}$，A 的核空間
   - $Lker(A)=\\{x \\in F^{1 \\times m},\\ xA=0\\}$，A 的左核空間

8. A 列等價於 B：$RS(A)=RS(B)$，$ker(A)=ker(B)$
   A 行等價於 B：$CS(A)=CS(B)$，$Lker(A)=Lker(B)$

> 其他練習：p3-16 例6, p3-17 例7, p3-19 定理3-4`,

13: `## 3-3 生成與線性獨立

1. 線性組合（略）

2. **生成空間** span
   - $S \\subseteq V,\\ span(S)=\\{v\\,|\\,v\\text{ 為 }S\\text{ 的一個線性組合}\\}$
   - $span(\\phi)=\\{0\\}$

3. **線性獨立集**
   - $\\forall v_1, v_2,...v_k \\in V$，if $\\alpha_1 v_1+\\alpha_2 v_2+...+\\alpha_k v_k=0$ 則 $\\alpha_1=\\alpha_2=...=\\alpha_k=0$

4. **線性相依集**
   - $v_1, v_2,...v_k \\in V$，存在有限個不全為 0 的純量 $\\alpha_1,\\alpha_2,...\\alpha_k \\in F$ 使得 $\\alpha_1 v_1+\\alpha_2 v_2+...+\\alpha_k v_k=0$

5. **[Wronskian](https://en.wikipedia.org/wiki/Wronskian)** 最好直接看課本
   - 算出來 W 後，求 $W(x)=\\det(W)$
   - $W(x)=0\\ \\forall x \\in [a,b] \\implies$ linear dependent
   - $W(0)\\neq 0\\ \\exists x \\in [a,b] \\implies$ linear independent

> 其他練習：例15, 25, 26, 27，精選範例4, 8, 9`,

14: `## 3-4 基底與維度

1. **基底** basis
   - 定義：滿足以下兩個條件，稱 $\\beta$ 為 V 的一組基底，$\\beta$ 的元素個數稱為 V 的**維度** dimension
   - $\\beta$ 生成 V，即 $span(\\beta)=V$
   - $\\beta$ 為線性獨立集

2. S 為 V 的基底 $\\iff$ S 為最小生成集 $\\iff$ S 為最大獨立集

3. $$\\dim(W_1+W_2) = \\dim(W_1)+\\dim(W_2)-\\dim(W_1 \\cap W_2)$$

> 其他練習：例31, 33, 40, 42，推論3-4，精選範例2, 6, 12, 13`,

15: `## 3-5 直和

1. **獨立子空間**
   - $W_1, W_2, ...W_k$ 為 V 的子空間，若 $W_1\\cap W_2\\cap ...W_k=\\{0\\}$，稱 $W_1, W_2, ...W_k$ 為獨立子空間

2. $W_1, W_2, ...W_k$ 為獨立子空間
   - $\\iff$ if $w_1+ w_2+ ...w_k=0$，then $w_1=w_2=...w_k=0$，$w_i \\in W_i$
   - $\\iff\\ \\dim(W_1+ W_2+ ...W_k)=\\dim(W_1)+\\dim(W_2)+...\\dim(W_k)$

3. **直和** direct sum
   - 滿足下列兩條件（$W_1, W_2, ...W_k$ 為 V 的子空間）：
     - $V=W_1+W_2+...W_k$
     - $W_1, W_2, ...W_k$ 為獨立子空間
   - 記做 $V=W_1 \\oplus W_2\\oplus ... W_k$`,

16: `## 4-1 線性映射

1. **線性轉換/映射** Linear transformation/mapping
   - $\\forall u,v \\in V,\\ T(u+v)=T(u)+T(v)$
   - $\\forall \\alpha \\in V,\\ T(\\alpha v)=\\alpha T(v)$

2. **線性映射充要條件**
   - $\\forall \\alpha, \\beta \\in F,\\ u,v \\in V,\\ T(\\alpha u+\\beta v)=\\alpha T(u)+\\beta T(v)$
   - 證明是否為線性映射，用這個方法比較快

3. **線性映射必要條件**
   - $T(0)=0$
   - $\\forall v \\in V,\\ T(-v)=-T(v)$
   - $\\forall u,v \\in V,\\ T(u-v)=T(u)-T(v)$
   - ⚠️ 必要條件：線性映射一定有這些性質，但有這些性質不一定線性映射！

4. **矩陣形狀變換**（以下都是乘在欲變換之矩陣的**左邊**！！！）

   - **旋轉** rotation：沿著該軸逆時針轉 $\\theta$ 度，沿著的軸為 1
   
     ex. counterclockwise about z-axis：$\\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$

   - **鏡射** reflection：沒提到的向量軸為 -1，其他為 1
   
     ex. reflection to/about yz-plane：$\\begin{pmatrix} -1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$

   - **投影** projection：沒提到的那個軸被銷掉，乘 0，其他為 1
   
     ex. project onto xy-plane：$\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$

   - **擴張/收縮** dilation/Squeezing：被收縮的向量乘 k
   
     ex. dilation of factor 3：$\\begin{pmatrix} 3 & 0 & 0 \\\\ 0 & 3 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$

   - **平移** translation：二維的平移需用三維矩陣，位移量在最右行
   
     ex. translation $[2\\ \\ 3]^T$：$\\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{pmatrix}$

> 其他練習：精選範例1, 3, 9`,

17: `## 4-2 座標化

1. **座標向量**
   - 定義：把某向量轉到另一個向量空間後，用該向量空間的係數表示此向量
   $$x=\\begin{bmatrix} \\alpha_1 \\\\ \\alpha_2 \\\\ \\vdots \\\\ \\alpha_n \\end{bmatrix}$$

2. **本節重點：定理4-5**
   - $\\forall a,b \\in F,\\ u,v \\in V,\\ [au+bv]_{\\beta} = a[u]_{\\beta}+b[v]_{\\beta}$
   - $u=v \\iff [u]_{\\beta}=[v]_{\\beta}$
   - $\\forall x \\in F^{n \\times 1}$，唯一存在 $v \\in V$ 使得 $[v]_{\\beta}=x$

3. **同構** (isomorphic)
   - 定義：T: V --> V'
     - T 為線性映射
     - T 為 1-to-1 function
     - T 為 onto function
   - T 稱作 V 至 V' 的線性同構函數，稱 V 與 V' 同構，$V \\cong V'$

4. $\\text{同維} \\iff \\text{同構} \\iff \\text{等價關係(equivalence)}$

5. 從 $\\beta=\\{u_1, u_2,\\cdots u_n\\}$ 轉到 $\\gamma=\\{v_1, v_2,\\cdots v_n\\}$ 的**座標轉換矩陣** (change of coordinate matrix) 記做 $[I]^{\\gamma}_{\\beta}$

> 其他練習：例20, 22, 24，精選範例3, 5`,

18: `## 4-3 矩陣表示法與換底公式

**比較 4-2, 4-3**：
- 4-2 轉移矩陣 (transition matrix) 為 $[I]^A_B$，必定為 $n \\times n$
  - 像形容詞，上例中形容 B 的單位矩陣，在 A 空間中長什麼樣子（A, B 必同維）
- 4-3 相對於 $\\beta$ 及 $\\gamma$ 的矩陣表示法，為 $[T]^{\\gamma}_{\\beta}$，可為 $n \\times m$
  - 像動詞，把他乘在 $\\beta$ 空間的矩陣左邊，就是把原本 $\\beta$ 空間的向量變成 $\\gamma$ 空間的形狀

1. **同空間的換底公式**
   $$[T]^{\\gamma}_{\\gamma} = [I]^{\\gamma}_{\\beta} [T]^{\\beta}_{\\beta} [I]^{\\beta}_{\\gamma}$$
   其中 $[T]^{\\gamma}_{\\gamma}$ 常被簡寫為 $[T]_{\\gamma}$

2. **不同空間的換底公式**
   $$[T]^{\\gamma'}_{\\gamma} = [I]^{\\gamma'}_{\\beta'} [T]^{\\beta'}_{\\beta} [I]^{\\beta}_{\\gamma}$$

> 其他練習：例28, 30，精選範例6, 7, 8, 10`,

19: `## 4-4 核空間與像集

- **直像** direct image：$T(S)=\\{T(v)|\\ v\\in S\\}$
- **反像** inverse image：$T^{-1}(S')=\\{v\\in V|\\ T(v)\\in S'\\}$
- **核空間** kernel space = null space：$ker(T)=\\{ v \\in V |\\ T(v)=0\\}$
- **像** range = image：$R(T)=T(V)=\\{T(v)|\\ v \\in V\\}$
- **核數** nullity：$nullity=\\dim(\\ker(T))$
- **秩** rank：$rank(T) = \\dim(R(T))$

**維度定理**：
$$\\dim(ker(T)) + \\dim(R(T)) = nullity(T) + rank(T)=\\dim(V)$$

**T 的一對一/映成性質**：
- T 是一對一函數 $\\iff \\ker(T)=\\{0\\}$
- 若 T 是一對一函數 $\\implies \\dim(V) \\le \\dim(V')$
- 若 T 是映成函數，$\\implies \\dim(V) \\ge \\dim(V')$
- 若 T 是一對一且映成函數，$\\implies \\dim(V) = \\dim(V')$

**A 為一對一函數**：
- $\\iff N(A)=\\{0\\}$，$Ax=0$ 只有零解
- $\\iff$ A 為行獨立
- $\\iff$ A 保獨立

**A 為映成函數**：
- $\\iff R(A)=F^{m \\times 1}$，行生成 $F^{m \\times 1}$
- $\\iff$ A 保生成

**面積、體積**：
- $A=[a_1,a_2]$ 為 $2\\times 2$ 矩陣，由 $a_1, a_2$ 圍出來的平行四邊形面積為 $|\\det(A)|$
- $A=[a_1,a_2,a_3]$ 為 $3\\times 3$ 矩陣，體積為 $|\\det(A)|$
- 原空間 S 上的面積/體積為 r，經過 A 矩陣線性變換後，T(S) 面積/體積為 $r|\\det(A)|$

> ⚠️ 行獨立 $\\nrightarrow$ 列獨立；行相依 $\\nrightarrow$ 列相依
> ⚠️ 求行空間用行銷去；求列空間用列銷去，用反會出事！！！

> 其他練習：例33, 34, 35，精選範例1, 4, 6, 7, 13（最好精選範例全寫）`,

20: `## 4-5 矩陣的秩

- 行秩 $rr(A)=\\dim(RS(A))$，列秩 $cr(A)=\\dim(CS(A))$
- if $rr(A)=cr(A)$，$rank(A)=rr(A)=cr(A)$

**維度定理（另一種表示法）**：$A \\in F^{m \\times n}$
$$rank(A)+nullity(A)=n$$

**重要不等式**：
- $rank(AB) \\leq \\min\\{rank(A), rank(B)\\}$
- $rank(A+B) \\leq rank(A) + rank(B)$

**A 有左反矩陣** $\\iff$：
- $rank(A)=n$，$\\dim(RS(A))=n$，$\\dim(CS(A))=n$
- A 為行獨立，A 列生成 $F^{1 \\times n}$

**A 有右反矩陣** $\\iff$：
- $rank(A)=m$，$\\dim(RS(A))=m$，$\\dim(CS(A))=m$
- A 為列獨立，A 行生成 $F^{m \\times 1}$`,

21: `## 4-6 線性映射的合成與可逆

- $[T+U]^{\\gamma}_{\\beta}=[T]^{\\gamma}_{\\beta}+[U]^{\\gamma}_{\\beta}$
- $[\\alpha T]^{\\gamma}_{\\beta} = \\alpha [T]^{\\gamma}_{\\beta}$
- $[TU]^{\\omega}_{\\beta}=[T]^{\\omega}_{\\gamma}[U]^{\\gamma}_{\\beta}$

都是早就知道的東西

> 其他練習：精選範例2`,

22: `## 5-1 相似性

- $A, B \\in F^{n \\times n}$，若存在 $P \\in F^{n \\times n}$ 使得 $P^{-1}AP = B$，稱 B 相似於 A，記做 $A \\sim B$
  - A 相似於 B 跟 B 相似於 A，順序不是很重要，反正是 iff 的關係

- $\\sim$ 是一個等價關係：$A\\sim A$；$A\\sim B \\Rightarrow B\\sim A$；$A\\sim B$ and $B\\sim C \\Rightarrow A\\sim C$

- **換底公式、對角化有相似的關係**

- $A\\sim B \\implies$：
  - $tr(A)=tr(B)$
  - $\\det(A)=\\det(B)$
  - $rank(A)=rank(B)$
  - $nullity(A)=nullity(B)$

> 其他練習：例2，精選範例4`,

23: `## 5-2 不變子空間

- **不變子空間**：$T \\in \\mathcal{L}(V,V)$，若 $w \\in W \\implies T(w) \\in W$，W 為 T-invariant subspace

- $T \\in \\mathcal{L}(V,V)$：$\\{0\\}$, V, ker(T), Im(T) 皆為 T 不變子空間

（資工系似乎少考）`,

24: `## 5-3 特徵根及特徵向量

- $A \\in F^{n \\times n},\\ \\lambda \\in F$，若存在 $x \\in F^{n \\times 1},\\ x \\neq 0$ 使得 $Ax=\\lambda x$：
  - $\\lambda$：特徵根 (eigenvalue)
  - $x$：特徵向量 (eigenvector)

- $\\lambda$ 為 A 的特徵根 $\\iff \\det(A-\\lambda I)=0$

- **特徵多項式** characteristic polynomial：$p(x)=\\det(A - xI)=char_A(x)$

- ⚠️ 不可先將 A 做列運算到上三角矩陣再計算特徵根，因為列運算不保證特徵根不變

- If $A \\sim B \\implies$：
  - $p_A(x)=p_B(x)$，A, B 具有相同特徵根
  - ⚠️ A, B **未必**具有相同特徵向量！

- $A,B \\in F^{n \\times n}$，AB 和 BA 有相同特徵根

- A 為可逆矩陣 $\\iff$ 0 不為 A 的特徵根

- If $Ax=\\lambda x$：
  - A 為可逆矩陣，則 $\\frac{1}{\\lambda}$ 為 $A^{-1}$ 相對於 x 的特徵根
  - $\\forall m \\in \\mathbb{N},\\ \\lambda^m$ 為 $A^m$ 相對於 x 的特徵根
  - $1 + \\lambda$ is an eigenvalue of $I+A$：$(I+A)x=Ix+Ax=x+\\lambda x=(1+\\lambda)x$

- **技巧**：爆開 $A^TA$ 算特徵根→算到世界末日；正解：先求 $AA^T$ 特徵根，剩下的補 0

> 其他練習：例14, 17, 22, 23, 28，精選範例4, 5, 10, 11`,

25: `## 5-4 對角化

- **可對角化** Diagonalizable：$A \\in F^{n \\times n}$，若存在一可逆矩陣 $P \\in F^{n \\times n}$ 使得 $P^{-1}AP=D$ 為對角矩陣，稱 A 可對角化

- **Defective matrix**：不可對角化的矩陣（少於 n 個線性獨立特徵向量）

- **代數重數** algebraic multiplicity：特徵根 $\\lambda$ 的重根數，記做 $am(\\lambda)$

- **幾何重數**：$\\dim(V(\\lambda)) = gm(\\lambda) = n - rank(A-\\lambda I)$

- $gm(\\lambda) \\leq am(\\lambda)$

- If $p_A(x)$ 可分解成 $(\\lambda_1 - x)(\\lambda_2 - x)...(\\lambda_n - x)$：
  - $\\det(A) = \\lambda_1 \\lambda_2 ... \\lambda_n$（含重根）
  - $tr(A) = \\lambda_1 + \\lambda_2 +...+ \\lambda_n$（含重根）

- **重要例題（超重要，直接背）**：對角線為 a，其他值皆為 b 的 $n\\times n$ 矩陣：
  - $\\lambda_1 = a-b$，特徵向量 $\\text{span}\\left\\{\\begin{bmatrix}1\\\\-1\\\\0\\\\0\\end{bmatrix}\\begin{bmatrix}1\\\\0\\\\-1\\\\0\\end{bmatrix}\\begin{bmatrix}1\\\\0\\\\0\\\\-1\\end{bmatrix}\\right\\}$
  - $\\lambda_2 = a+b(n-1)$（第一行的和），特徵向量 $\\text{span}\\left\\{\\begin{bmatrix}1\\\\1\\\\1\\\\1\\end{bmatrix}\\right\\}$

- **可對角化充要條件**：
  - A 有 n 個線性獨立特徵向量
  - $p_A(x)$ 可分解且所有 eigenvalue 皆滿足 $gm(\\lambda) = am(\\lambda)$

- **可同步對角化** Simultaneously diagonalizable：
  - If $A, B \\in F^{n \\times n}$，A, B 皆可對角化，則 A, B 可同步對角化 $\\iff AB=BA$

> 其他練習：例29, 30, 31, 35, 37, 39, 42, 45, 47，範例3, 5, 7, 10, 11`,

26: `## 5-5 冪等算子與矩陣

- **冪等矩陣** idempotent matrix = **投影矩陣** projection matrix
  - $A \\in F^{n \\times n}$，$A^2 = A$

> 其他練習：精選範例4`,

27: `## 5-6 對角化的應用

- $f(A)=Pf(D)P^{-1}$

- **二階矩陣的特徵多項式**：$p_A(x) = x^2 - tr(A)\\,x + \\det(A)$

- **三階矩陣的特徵多項式**：
$$p_A(x) = x^3 - tr_1(A)\\,x^2 + tr_2(A)\\,x - tr_3(A)$$
  - $tr_1(A)$：一般的 trace
  - $tr_2(A)$：對角線上任兩個元素，為 $2\\times 2$ 行列式的對角元素，把所有可能行列式相加
  - $tr_3(A)$：就是 $\\det(A)$（A 為 $3\\times 3$）

**題型**：
- 解微方（難！）
- 解遞迴（用離散的線性解比較快！）
- 解高次矩陣

> 一定要練過題目！其他練習：例57, 60, 62, 64`,

28: `## 5-7 特徵根的近似解法

skip`,

29: `## 5-8 Markov 鍊

- 每行的機率必為 1
- 狀態向量合必為 1
- 所有 $\\lambda \\leq 1$，且必存在 $\\lambda = 1$
- **穩定狀態向量**：$Px=x$，可對角化且 $\\lambda = 1$
  - 此時的 $v(1)=ker(\\lambda -1)=x$ 即為穩定狀態

- 定理5-42 和下面的例79 一定要做
- 難以言傳，務必寫過題目

> 其他練習：精選範例2, 6`,

30: `## 6-1 冪零算子/矩陣

- **冪零矩陣**：$A \\in F^{n \\times n}$，若存在正整數 k 使得 $A^k=O$，則 A 稱為冪零矩陣，最小正整數 k 稱為 A 的**指標** index`,

31: `## 6-3 Jordan 型

- 記得 J 從左上到右下，要按 $am(\\lambda)$ 來排序（大到小）

**Jordan 標準型**：把一個矩陣化成 Jordan 型，方便計算 $A^n$ 等

> 其他練習：例18，精選範例4`,

32: `## 6-4 Cayley-Hamilton 定理及其應用

- 理論基礎薄弱，但台大偶爾會考題 10 分的嚇人
- 理論上都找的到不用這個定理的解法（爆破 or 觀察）

**好用時機**：
- 找 $A^{-1}$
- 無法對角化的矩陣高次

> 其他練習：例22, 23, 29，精選範例9, 10`,

33: `## 6-5 Jordan 型的應用

**用途**：無法對角化的矩陣 A，求 $A^n$

- 課本寫的滿清楚的
- 看到四階（含）以上的矩陣求 $A^n$ 或 P，不論是用對角化 or 用 Jordan，需評估一下值不值得硬幹

> 其他練習：例30, 31, 32`,

34: `## 6-6 極小多項式 Minimal polynomial

- 條件：
  1. $\\deg(f(x)) \\geq 1$，且 f(x) 最高項係數 = 1，稱作 monic polynomial
  2. $f(A) = O$
  3. 對任意多項式 g(x) 滿足 $g(T)=O$，$\\deg(f(x)) \\leq \\deg(g(x))$

- **Example**：
  - $p_A(x) = (x-2)(x-3)^3$
  - $m_A(x) \\in \\{(x-2)(x-3),\\ (x-2)(x-3)^2,\\ (x-2)(x-3)^3\\}$
  - 然後就從 $m_A(x)$ 中，次方最小的開始 try，第一個為 $O$ 的就是極小多項式

> 長得很像 Cayley-Hamilton 的應用，極小多項式的次方通常比特徵多項式小，要慢慢 try
>
> 練習：例39, 40, 41，精選範例4, 10`,

35: `## 7-1 內積

- **內積** Inner product（$\\forall u,v,w \\in V$）：
  - $\\langle u+v,w \\rangle = \\langle u,w \\rangle + \\langle v,w \\rangle$
  - $\\langle \\alpha u, v \\rangle = \\alpha\\langle u,v \\rangle$
  - $\\langle u,v \\rangle = \\overline{\\langle v,u \\rangle}$
  - $\\forall v \\in V,\\ v \\neq 0,\\ \\langle v,v \\rangle > 0$

- **長度** norm：$\\|v\\| = \\sqrt{\\langle v,v \\rangle}$

- **Cauchy-Schwarz inequality**：$|\\langle u,v \\rangle| \\leq \\|u\\|\\,\\|v\\|$

- **triangle inequality**：$\\|u+v\\| \\leq \\|u\\|+\\|v\\|$

- **畢氏定理**：if $u \\perp v,\\ \\|u+v\\|^2=\\|u\\|^2+\\|v\\|^2$

- **單範正交集** Orthonormal set：$\\forall u,v \\in S,\\ u \\neq v,\\ \\|u\\|=\\|v\\|=1,\\ \\langle u,v \\rangle=0$

> 其他練習：例1, 3, 5, 10, 15，精選範例2, 4, 6, 12`,

36: `## 7-2 Gram-Schmidt 正交化及 QR 分解

- $S=\\{v_1, v_2, v_3...\\}$ 為內積空間，且 $v \\in S$，可以把 v 表示成 S 中向量的線性組合：
$$v=\\frac{\\langle v,v_1 \\rangle}{\\langle v_1,v_1 \\rangle} v_1 + \\frac{\\langle v,v_2 \\rangle}{\\langle v_2,v_2 \\rangle} v_2 + \\frac{\\langle v,v_3 \\rangle}{\\langle v_3,v_3 \\rangle} v_3 + \\ldots$$

- **Gram-Schmidt 正交化過程**：直接看例24

- **QR 分解**：直接看例32

- 題型沒啥變化，但**極容易計算錯誤**，務必小心寫

> 其他練習：例26, 28, 30, 31, 34`,

37: `## 7-3 正交投影

- V 為內積空間，W 為 V 的子空間，$\\beta=\\{v_1, v_2, ...v_k\\}$ 為 W 的一組**正交基底**，$v \\in V$：
  - 正交向量唯一存在，記做 $proj_W v$
  - $$proj_W v = \\sum_{i=1}^{k} \\frac{\\langle v,v_i \\rangle}{\\langle v_i,v_i \\rangle} v_i$$（正交投影公式）

- **Hermitian matrix**：$A^H = (\\overline{A})^T = \\overline{A^T}$
  - $ker(A^H A) = ker(A)$，$rank(A^H A) = rank(A)$

- $A \\in F^{m \\times n}$ 行獨立，$W=R(A),\\ b \\in F^{m \\times 1}$：
  - $proj_W b = A(A^H A)^{-1}A^H b$
  - 其中 $A(A^H A)^{-1}A^H$ 稱作**正交投影矩陣** orthogonal projection matrix

- $x \\in F^{n \\times 1}$ 使 $\\|Ax-b\\|$ 最小 $\\iff A^HAx = A^H b$（**normal equation**）
  - normal equation 必定有解
  - A 為行獨立，唯一解；否則 x 有無限多解
  - x 稱為**最小平方解** Least square solution

**兩個投影公式比較**：
| 公式 | 可用時機 |
|------|---------|
| $proj_W v = \\sum \\frac{\\langle v,v_i \\rangle}{\\langle v_i,v_i \\rangle} v_i$ | W 需為正交基底 |
| $proj_A b = A(A^H A)^{-1}A^H b$ | A 為行獨立，只能用於歐氏空間和標準內積 |

- $A=QR$ 為 A 的 QR 分解：$\\|Ax-b\\|$ 最小 $\\iff Rx=Q^H b$

> 其他練習：例35, 37, 38, 39, 42, 46, 49，精選範例16`,

38: `## 7-4 正交補空間

- $S \\subseteq V$，定義 $S^{\\perp}=\\{v \\in V|\\,\\langle v,s \\rangle=0,\\ \\forall s \\in S\\}$
- V 為內積空間，W 為 V 的子空間：
  - $\\dim(V) = \\dim(W)+\\dim(W^{\\perp})$
  - $W^{\\perp \\perp} = W$

- V 為內積空間，W 為 V 的子空間，P 為 V 在 W 上的正交投影算子：
  - $proj_{W^{\\perp}}v = v - proj_W v = (I-P)v$
  - $I-P$ 為 V 在 $W^{\\perp}$ 上的正交投影算子

- **四個關係**（可想成 T 翻進去變倒的，N 變 R，R 變 N）：
  - $R(A^T)^{\\perp} = N(A)$
  - $R(A)^{\\perp} = N(A^T)$
  - $N(A^T)^{\\perp} = R(A)$

- **極小解** Minimal solution：$Ax=b$ 的極小解，令為 s，對其他滿足 $Ax=b$ 的解 u，$\\|s\\|\\leq \\|u\\|$
  - 先解 $AA^T x = b$
  - 取 x 為某一解，則 $A^T x$ 為極小解

- **點到面距離**：點 $P(x_0,y_0,z_0)$ 到 $E: ax+by+cz+d=0$ 的距離：
$$d = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$$

- **面到面距離**：$E_1: ax+by+cz+d_1=0$ 到 $E_2: ax+by+cz+d_2=0$ 的距離：
$$d = \\frac{|d_1-d_2|}{\\sqrt{a^2+b^2+c^2}}$$

---

### 投影公式整理

| 方法 | 公式 |
|------|------|
| 正交投影 | $proj_A b = A(A^H A)^{-1}A^H b$ |
| 最小平方解 | $(A^HAx=A^Hb)$ 的解 |
| 極小解 | 先解 $AA^T u = b$，再解 $s=A^Tu$ |

> 其他練習：例56, 63, 64, 65, 68, 69`,

39: `## 8-1 伴隨算子

- **伴隨算子** $T^*$ adjoint operator：$T \\in \\mathcal{L}(V,V')$，若存在 $T^*: V \\rightarrow V$ 為線性映射使得 $\\langle T(u),v \\rangle = \\langle u,T^*(v) \\rangle,\\ \\forall u,v \\in V$
  - 唯一存在
  - $\\beta = \\{v_1, v_2 ...v_n\\}$ 為 V 的一組單範正交 (orthonormal) 基底
  - $[T^*]_{\\beta} = [T^*]_{\\beta}^{H}$

- **A commute with B**：$AB = BA$

> 其他練習：精選範例2, 3`,

40: `## 8-2 正規算子與矩陣

| 類型 | 定義 | 特徵根 | 特徵向量 |
|------|------|--------|---------|
| **正規** normal | $A^H A=A A^H$ | — | 相異特徵根對應特徵向量互正交 |
| **Hermitian** | $A^H = A$ | 實數 | 相異特徵根對應特徵向量必正交 |
| **skew-Hermitian** | $A^H = -A$ | 0 或虛數 | 相異特徵根對應特徵向量必正交 |
| **symmetric** | $A^T = A$ | 實數（同 Hermitian） | — |
| **skew-symmetric** | $A^T = -A$ | 0 或純虛數 | — |
| **么正** unitary | $A^H A = I$（$A \\in \\mathbb{C}^{n\\times n}$）| $\\|\\lambda\\|=1$ | 相異特徵根對應特徵向量必正交，$\\|\\det(A)\\|=1$ |
| **正交** orthogonal | $A^T A = I$（$A \\in \\mathbb{R}^{n\\times n}$）| $\\lambda=\\pm 1$ | 相異特徵根對應特徵向量必正交，$\\det(A)=\\pm 1$ |

**重要性質**：$\\forall A \\in \\mathbb{R}^{m \\times n}$：
- $AA^T$ 和 $A^T A$ 都必為 symmetric，且可正交對角化
- $AA^T$ 和 $A^T A$ 皆必為半正定

> 其他練習：精選範例5`,

41: `## 8-3 么正及正交算子的特性

$A \\in \\mathbb{C}^{n \\times n}$（$A \\in \\mathbb{R}^{n \\times n}$），下列敘述等價：
- A 為么正矩陣（A 為正交矩陣）
- $A^H A = I$（$A^T A = I$）
- A 的行向量形成單範正交集
- A 的列向量形成單範正交集

> 其他練習：例12，精選範例2, 3, 4`,

42: `## 8-5 正定及正半定算子與矩陣

- **二次式** quadratic form：$Q(x) = x^H Ax$

- **正定** positive definite：$Q(x) > 0\\ \\forall x \\neq 0$，即所有特徵根 $> 0$

- **正半定** positive semi-definite：$Q(x) \\geq 0\\ \\forall x \\neq 0$，即所有特徵根 $\\geq 0$

- **負定/負半定**：類比以上

- $A$ 為正定 $\\iff$ 所有 leading principal minor > 0

- $A$ 為正半定 $\\iff$ 所有 principal minor $\\geq 0$

> ⚠️ 這章非常抽象，務必練習`

};
