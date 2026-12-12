
const paths={
book:'M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2zM12 7v14',
file:'M6 3h8l5 5v13H5V3ZM14 3v6h5M9 13h6M9 17h4',
chart:'M4 3v17h17M8 15l4-5 3 2 5-7',
plan:'M4 5h6v5H4zM14 14h6v5h-6zM14 5h6M4 19h6M7 10v4h10',
next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',arrow:'M4 12h16m-7-7 7 7-7 7',
play:'M7 4v16l13-8Z',pause:'M7 5v14M17 5v14',sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
hint:'M9 18h6M10 21h4M8 15c0-2-3-3-3-7a7 7 0 1114 0c0 4-3 5-3 7z',
film:'M3 4h18v16H3zM3 9h18M6 4l3 5m3-5 3 5m3-5 3 5M10 13l4 2-4 2z',
plus:'M4 12h16M12 4v16',check:'m4 12 6 6L21 6',time:'M12 3a9 9 0 1 0 .001 0M12 7v5l3 2',eye:'M2 12Q12-3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 .001 0',refresh:'M3 11a9 9 0 1 1 2 7M3 4v7h7',print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Z'};
const ico=k=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(k=='pause'?3.5:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const $=id=>document.getElementById(id),app=$('app'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");


const guide = {
  1: {
    name: '代数式与等式',
    question: '哪一项不属于代数式？A. 3　B. x(x＋1)　C. m＋n＝n＋m　D. (1/2)y。',
    answer: '选 C。m＋n＝n＋m 是一个等式。',
    steps: [
      '先找有没有把两个式子连起来的等号。',
      '单独一个数也可以是代数式，C 中等号左右的 m＋n 和 n＋m 各是一个代数式。',
      '遮住 C 的等号和右边，只剩 m＋n，再想想整句和这一个式子有什么不同。'
    ],
    trap: '只看有没有字母，容易把数字 3 排除，也容易漏看等号。',
    seen: '看清题目要求，判断每个选项的整体含义。'
  },
  2: {
    name: '识别非负数',
    question: '在 3又1/6、−|−7|、−0.1、−(−22/7)、−100、0、0.213213…（213 循环）、3.14 中，有几个非负数？',
    answer: '选 B，共 5 个。其中 4 个是正数，还有 0。',
    steps: [
      '先化简两个容易看错的数，−|−7|＝−7，−(−22/7)＝22/7。',
      '非负数包括正数和 0，所以圈出 3又1/6、22/7、0、循环小数和 3.14。',
      '再数一次，3 个负数加上这 5 个数，刚好凑齐原来的 8 个。'
    ],
    trap: '把非负数当成正数会漏掉 0，绝对值符号外面的负号也要保留。',
    seen: '正数和零都属于非负数。'
  },
  3: {
    name: '乘积为 1 与倒数',
    question: '方框中的数乘以 −2 等于 1，方框里应填什么数？',
    answer: '选 D，填 −1/2。',
    steps: [
      '要得到正数 1，另一个因数也要是负数。',
      '乘积为 1 的两个数互为倒数，2 的倒数是 1/2。',
      '代回去算，(−1/2)×(−2)＝1。'
    ],
    trap: '相反数相加得 0，倒数相乘得 1。看清题里用的是乘法。',
    seen: '先想一想，什么数和原数相乘等于 1？'
  },
  4: {
    name: '代数式的书写',
    question: '选出书写规范的代数式。A. 18×b　B. 1又1/4 直接乘 x　C. −b/a²。D 项 m 和 2n 之间的符号在照片中不够清晰。',
    answer: 'C 的负号在分数前，分子为 b，分母为 a²（a≠0），写法规范。D 项待核原卷。',
    steps: [
      '数与字母相乘，通常省略乘号，把数字写在前面，18×b 写作 18b。',
      '带分数作系数时先化成假分数，1又1/4 乘 x 写作 (5/4)x。',
      '读回 C，意思是 b 除以 a 的平方后取相反数。再核对 D 的原符号。'
    ],
    trap: '若 D 为 m÷2n，应改用分数线并写清除数。若为 m＋2n，则本身也规范，不能凭模糊符号定错。',
    seen: '本题 D 项的符号待核对，暂不作为评估依据。'
  },
  5: {
    name: '用乘方表示重复相乘',
    question: '7 位老妇人每人赶 7 头驴，每头驴驮 7 只口袋，每袋装 7 个面包，每个面包附 7 把餐刀，每把餐刀有 7 只刀鞘。共有多少只刀鞘？',
    answer: '选 C，7⁶＝117649 只。',
    steps: [
      '从 7 个人开始，每往下一层就乘一次 7。',
      '人、驴、口袋、面包、餐刀、刀鞘共有六层，乘式中就有六个 7。',
      '从刀鞘倒着数回人，检查有没有漏掉最开始的 7 个人。'
    ],
    trap: '指数表示相同因数的个数。只数乘号会少算一个因数。',
    seen: '把每一层的 7 依次写出来，确认最后问的是什么。'
  },
  6: {
    name: '补齐一组再求组数',
    question: 'm 名学生按每组 6 人分组，只有一组少 2 人，一共有多少组？',
    answer: '选 A，共 (m＋2)/6 组。',
    steps: [
      '想象给少人的那一组补上 2 人，组数不变，人数变为 m＋2。',
      '补完后每组都是 6 人，总人数除以每组人数就是组数。',
      '用 16 人检验，可以分成 6、6、4 三组，(16＋2)÷6 也得 3。'
    ],
    trap: '“少 2 人”描述的是还差多少才能满组。要算满组时的总人数，应把缺的人补上。',
    seen: '组数没有变，想想怎样把没坐满的一组补齐。'
  },
  7: {
    name: '数轴上到原点的距离',
    question: '数轴上到原点的距离等于 5 个单位长度的点表示哪些数？',
    answer: '−5 和 5，也可写作 ±5。',
    steps: [
      '从原点 0 向右数 5 格，得到 5。',
      '再向左数 5 格，得到 −5，两个点与原点的距离相同。',
      '把两个点分别代回，|5|＝5，|−5|＝5。'
    ],
    trap: '距离只有大小，点却有左右两个方向。只写一个数就少了一个位置。',
    seen: '在原点的两边各找一次。'
  },
  8: {
    name: '最大公因数',
    question: '甲数＝2×2×3，乙数＝2×3×3。求两数的最大公因数。',
    answer: '2×3＝6。',
    steps: [
      '把甲乙两行中的相同质因数一一配对。',
      '能配成一对 2 和一对 3，每对只取一个相乘，得到 6。',
      '原来两数是 12 和 18，分别除以 6 得 2 和 3，已经没有大于 1 的公因数。'
    ],
    trap: '同一个因数不能重复配对。甲多出的 2、乙多出的 3 都不能再取。',
    seen: '先圈出两边共有的质因数。'
  },
  9: {
    name: '相反数与倒数',
    question: '写出 −2 的相反数和 1又2/3 的倒数。',
    answer: '第一空 2，第二空 3/5。',
    steps: [
      '−2 和 2 到原点的距离相同，方向相反。',
      '先把 1又2/3 化成 5/3，再交换分子、分母得到 3/5。',
      '检验两对数，−2＋2＝0，(5/3)×(3/5)＝1。'
    ],
    trap: '带分数要整体取倒数，只把 2/3 颠倒会漏掉整数部分。',
    seen: '一个看和是否为零，另一个看积是否为一。'
  },
  10: {
    name: '小时与分钟的换算',
    question: '把 2 小时 25 分换成小时，用最简分数表示。',
    answer: '145/60＝29/12 小时，与 2又5/12 小时相等。',
    steps: [
      '2 小时是 120 分钟，加上 25 分钟共 145 分钟。',
      '1 小时有 60 分钟，所以每分钟是 1/60 小时，把 145/60 的分子分母同时除以 5。',
      '反过来算，(29/12)×60＝145 分钟，正好是 2 小时 25 分。'
    ],
    trap: '25 分钟不能直接写成 0.25 小时。若题目明确指定假分数，再按指定形式填写。',
    seen: '先把分钟写成一小时的几分之几，别丢掉整小时。'
  },
  11: {
    name: '相反意义的量',
    question: '规定盈利 50 元记作 ＋50 元，亏损 20 元应记作多少元？',
    answer: '−20 元。',
    steps: [
      '不赚不赔作为 0，盈利方向为正。',
      '亏损和盈利方向相反，亏损 20 元就写 −20 元。',
      '试着把 −20 元读出来，意思是比原来少 20 元。'
    ],
    trap: '数字 20 只说了变化的大小，还要用正负号说明方向。',
    seen: '对照盈利规定的符号，再写亏损。'
  },
  12: {
    name: '通分、负号与相同因数配对',
    question: '依次计算 ① −1/3＋1/2　② −(−1)²　③ 0.125⁸×(−8)⁸。',
    answer: '① 1/6　② −1　③ 1。圈在第三空。',
    steps: [
      '第一空先通分，−2/6＋3/6＝1/6。第二空先算括号里负一的平方得 1，再取相反数得 −1。',
      '第三空把两个八次方展开，一个有 8 个 0.125，另一个有 8 个 −8。乘法可以交换顺序，每个 0.125 都配一个 −8。',
      '每一对的积是 −1，共有 8 对。把 8 个 −1 两两相乘得到 4 个 1，最后的积为 1。'
    ],
    trap: '负号外面有没有括号，决定哪些数一起乘。第三空可以用展开配对解决，不必另背幂的运算法则。',
    seen: '重点练第 3 空，按相同的个数配对。'
  },
  13: {
    name: '把相反数、倒数关系代入',
    question: 'a、b 互为相反数，c、d 互为倒数，求 (a＋b)²＋cd。',
    answer: '0²＋1＝1。',
    steps: [
      '把“互为相反数”写成 a＋b＝0。',
      '把“互为倒数”写成 cd＝1，再把这两组量整体换进原式。',
      '例如取 2、−2 和 3、1/3，代入也得到 1。'
    ],
    trap: '两对字母用的关系不同，第一对看和，第二对看积。',
    seen: '两对数满足的条件不同，分开代入。'
  },
  14: {
    name: '用字母表示两位数',
    question: '一个两位数的十位数字为 5，个位数字为 a，怎样表示这个两位数？',
    answer: '50＋a，其中 a 是 0 到 9 中的一个整数。',
    steps: [
      '十位上的 5 表示 5 个十，也就是 50。',
      '个位上的 a 表示 a 个一，合起来就是 50＋a。',
      '取 a＝3 试一试，50＋3＝53，十位和个位都符合题意。'
    ],
    trap: '在代数式中 5a 表示 5 乘 a，不表示把 5 和 a 两个数字接起来。',
    seen: '十位上的 5 表示五个十。'
  },
  15: {
    name: '两个绝对值的和为零',
    question: '已知 |x−1|＋|y＋3|＝0，求 y−x−1/2 的值。',
    answer: 'x＝1，y＝−3，所求值为 −3−1−1/2＝−9/2。',
    steps: [
      '把绝对值想成距离。两个距离都不会小于 0，加在一起是 0，只能各自都为 0。',
      '要让 x−1 和 y＋3 都等于 0，就应有 x＝1、y＝−3。',
      '先代回条件检验，再按 y 在前、x 在后的顺序代入所求的式子。'
    ],
    trap: 'y＋3＝0 时 y 应是 −3。代入前还要看清求的是 y−x 还是 x−y。',
    seen: '从两段距离的和入手，再按题目给的顺序代入。'
  },
  16: {
    name: '比较两个负数',
    question: '在 −4又2/3 和 −|−4又3/4| 之间应填 >、< 还是 ＝？',
    answer: '填 >。左边为 −56/12，右边为 −57/12。',
    steps: [
      '右边先算绝对值，得到 4又3/4，再添上外面的负号。',
      '把两个带分数中的分数部分通分，2/3＝8/12，3/4＝9/12。',
      '两个数都在 0 左边，离 0 近的更大，所以左边的数大。'
    ],
    trap: '绝对值符号外面还有一个负号，不能把右边当成正数。',
    seen: '看清竖线外的负号，在数轴上比较大小。'
  },
  17: {
    name: '从小棒数量写出通式',
    question: '用同样长的小棒摆一排正方形，相邻两格共用一条边。1 格用 4 根，2 格用 7 根。摆 8 格和摆 n 格各需要几根？n 为正整数。',
    answer: '8 格用 25 根，n 格用 4＋3(n−1)＝3n＋1 根。',
    steps: [
      '先围好第一格，用 4 根。接第二格时，左边那根已经有了，只添 3 根。',
      '8 格只有后面 7 格要添，4＋3×7＝25。同样，n 格只添 n−1 次。',
      '用 n＝1 检验，4＋3×0＝4。再用 n＝2 检验，4＋3×1＝7。'
    ],
    trap: '若写成 4＋3n，把 1 代进去会算出 7 根。第一格已摆好，又给它加了 3 根，等于提前摆出了第二格。',
    seen: '重点练第 2 空，区分格数和增加的次数。'
  },
  18: {
    name: '数轴上到两点的距离之和',
    question: '数轴上的 A 表示 −4，B 表示 1。点 Q 到 A、B 的距离之和等于 5，用不等式写出 Q 所表示的数 x 的所有可能值。',
    answer: '−4 ≤ x ≤ 1，包括两个端点。',
    steps: [
      '从 −4 到 1 一共 5 格。Q 在中间时，两段距离拼起来恰好是这 5 格。',
      '在 −4 处，两段是 0 格、5 格。在 1 处，两段是 5 格、0 格，所以两端都能选。',
      '若移到区间外，多出来的一段要走两遍。例如移到 −5，距离和为 1＋6＝7，超过 5。'
    ],
    trap: '只写两个端点会漏掉中间的点。只写中间又会漏掉端点。试试 −4、0 和 1，三个位置都符合。',
    seen: '中间、端点、外侧分别试一个位置。'
  },
  19: {
    name: '有理数加减与凑整',
    question: '计算 −3.19＋2又19/21＋(−6.81)−(−2又2/21)。',
    answer: '−10＋5＝−5。',
    steps: [
      '减去一个负数，等于加上它的相反数，最后一项变为加 2又2/21。',
      '把两个负小数凑成 −10，两个带分数的分数部分相加为 1，整数部分相加为 4。',
      '合并得 −10＋5＝−5。负数部分离 0 更远，结果应为负。'
    ],
    trap: '调换加数位置时要连同它前面的符号一起移动。',
    seen: '把能凑整的项放在一起。'
  },
  20: {
    name: '乘方与分数除法的顺序',
    question: '计算 24÷(−1/3)−3²×(−2)³。',
    answer: '−72−(−72)＝0。',
    steps: [
      '先算乘方，3²＝9，(−2)³＝−8。',
      '前一项 24÷(−1/3)＝24×(−3)＝−72，后一项 9×(−8)＝−72。',
      '两个相同的数相减为 0，也可写成 −72＋72＝0。'
    ],
    trap: '前一项除以 −1/3 要乘 −3，最后减去的整个乘积也是负数。',
    seen: '先做乘方，再处理符号和乘除。'
  },
  21: {
    name: '分项计算与负号的位置',
    question: '计算 (−11/12＋3/4)×(−4²)＋(2又1/3)÷(−3又1/2)。',
    answer: '前一项 8/3，后一项 −2/3，和为 2。',
    steps: [
      '先算乘法项。−11/12＋9/12＝−1/6，−4²＝−16，所以 (−1/6)×(−16)＝8/3。',
      '再算除法项。把带分数化成假分数，(7/3)÷(−7/2)＝(7/3)×(−2/7)＝−2/3。',
      '最后合并。8/3−2/3＝6/3＝2，检查第一项为正、第二项为负。'
    ],
    trap: '原题括号包住了 −4²，指数只写在 4 上。−4²＝−(4×4)，而 (−4)² 才等于 16。',
    seen: '把两项分开，先看清平方的范围。'
  },
  22: {
    name: '用乘法分配律简算',
    question: '计算 (−48)×(5/6−1＋7/12−1/8)。',
    answer: '−40＋48−28＋6＝−14。',
    steps: [
      '48 能被 6、12、8 整除，把 −48 分别乘进括号更方便。',
      '四个乘积依次为 −40、＋48、−28、＋6，注意两个负数相乘得正数。',
      '正数合计 54，负数合计 −68，合并得到 −14。'
    ],
    trap: '分配时别漏掉中间的 −1，(−48)×(−1)＝48。',
    seen: '分配时把每一项原来的符号带上。'
  },
  23: {
    name: '去括号、合并同类项与代入',
    question: '先化简 (3a−2b−c)−[6b−4c−2(a＋b)]−a，再代入 a＝−1/2、b＝−1、c＝2 求值。',
    answer: '化简为 4a−6b＋3c，代入得 −2＋6＋6＝10。',
    steps: [
      '先处理小括号，中括号里为 6b−4c−2a−2b＝4b−4c−2a。',
      '中括号前有减号，去掉括号后得 3a−2b−c−4b＋4c＋2a−a，同类项合并得 4a−6b＋3c。',
      '代入时给负数加括号。4×(−1/2)−6×(−1)＋3×2＝10。'
    ],
    trap: '中括号前的减号会影响里面每一项，尤其注意 −(−2a)＝＋2a。',
    seen: '先去括号，再合并同类项。'
  },
  24: {
    name: '用大三角形减去小三角形',
    question: '长方形宽 12、高 6，从左上角连到右下角。上边中点到右边一点再连一条线，这个点距右下角为 x。对角线上方的大三角形，去掉右上角的小三角形后就是阴影。用 x 表示阴影面积 S，再求 x＝2 时的面积。',
    answer: 'S＝12×6÷2−6×(6−x)÷2＝18＋3x。当 x＝2 时，S＝24。',
    steps: [
      '对角线把长方形分成面积相等的两半，上方三角形的面积是 36。',
      '右上角小三角形的两条直角边分别为 12−6＝6 和 6−x，面积为 3(6−x)。',
      '大三角形减去小三角形，36−3(6−x)＝18＋3x。代 x＝2 得 24，小于 36，大小合理。'
    ],
    trap: 'x 标在右边的下半段，小三角形用的是上面那段 6−x。减掉整个小三角形时要保留括号。',
    seen: '分清整条边和阴影所用的那段高。'
  },
  25: {
    name: '逐日涨跌与两次手续费',
    question: '上周五每股 20 元，本周一到五每天比上一个交易日每股依次变化 ＋4、−2、＋4.5、−2.5、−3 元。求周四收盘价。若上周五买入 1000 股、本周五全部卖出，两次各按当次成交额的 1‰ 收费（每 1000 元收 1 元），最终赚或赔多少？',
    answer: '周四每股 24 元，周五每股 21 元，最终赚 959 元。',
    steps: [
      '从每股 20 元接着往下算，周一至周五依次为 24、22、26.5、24、21 元。',
      '买入花 20000 元，卖出得 21000 元。每 1000 元收 1 元，两次手续费分别为 20 元和 21 元。',
      '价差赚了 1000 元，扣掉两次手续费得 1000−20−21＝959 元。'
    ],
    trap: '周四收盘价只算到周四。卖出手续费按卖出时的成交额算，不能照抄买入时的费用。',
    seen: '先确定问题问到哪一天。手续费部分选做。'
  },
  26: {
    name: '方向、位置与总路程',
    question: '从 C 出发，向东 1 千米到 D，再向东 4 千米到 B，向西 10 千米到 A，最后回 C。以 C 为 0，向东为正，每格 1 千米。标出 A、B、D，说明 A 的方位与距离。出发有 1 升油，每千米耗油 0.04 升，够回 C 吗？',
    answer: 'D 为 1，B 为 5，A 为 −5。A 在 C 以西 5 千米。全程 20 千米，耗油 0.8 升，够用。',
    steps: [
      '先标位置。D 在 1，B 在 1＋4＝5，A 在 5−10＝−5。',
      '从 A 回 C 还要走 5 千米，往西走的路也计入路程。全程 1＋4＋10＋5＝20 千米。',
      '20×0.04＝0.8 升，比 1 升少 0.2 升，所以可以回到出发点。'
    ],
    trap: '回到原点只说明最后的位置为 0。耗油看实际走过的每一段，来回的路都要算。',
    seen: '先确认读题情况，再区分位置与路程。'
  },
  27: {
    name: '读懂新定义的连除规则',
    question: '题目把 n 个相同的非零数 a 从左到右连除，记作 a 的“圈 n 次方”。这里用 D(a,n) 表示。① 求两个除方的值。② 判断哪项说法错误。③ 把新运算和普通乘方放在一起计算。小圈内数字需对照纸卷。',
    answer: '按照片暂读示范，不作确定评分。① 若为 D(2,3) 和 D(−3,4)，结果是 1/2 和 1/9。② 按可辨选项应选 C。③ 若为 12²÷D(−1/3,4)×D(−1/2,5)−D(−1/3,6)＋3³，结果为 −182。',
    steps: [
      '先把圈次写成连除。3 个 2 相除是 2÷2÷2＝1/2。4 个 −3 相除是 1÷(−3)÷(−3)＝1/9。',
      '先排除。A 中非零数自除为 1。B 中 1 连除仍是 1。D 中第一个数为负，以后每除一次负数变一次号，奇数个为负，偶数个为正。若 C 为 D(3,4)＝D(4,3)，左边是 1/9，右边是 1/4，所以错。',
      '若第三问圈次依次为 4、5、6，先展开算出 9、−8、81。普通平方和立方照常计算，144÷9×(−8)−81＋27＝−182。'
    ],
    trap: '圈内的数是参与相除的数的个数。4 个数中间只有 3 个除号，必须从左到右依次算。',
    seen: '自选拓展。部分上标待核对，先用能确认的规则练习。'
  }
};

// Use identical givens in the question and its feedback without storing derived data.
function gapGivens(id, seed) {
  const mode = seed % 3, round = Math.floor(seed / 3);
  const pick = (list, index = round) => list[index % list.length];
  switch (id) {
    case 6: {
      const size = pick([5, 8, 7, 6, 9], seed), gap = 1 + (round + mode + 1) % 4;
      const count = 4 + seed % 6, total = count * size;
      return {size,gap,count,total};
    }
    case 10: {
      const h = 1 + (round + mode) % 4, m = pick([35, 18, 45, 24, 16, 42, 15, 50, 32, 48, 21], seed);
      return {h,m};
    }
    case 12: {
      const d = pick([4, 5, 8, 2, 10, 20, 25], seed), a = 1 / d;
      const b = -d * pick([1, 2, 2, 1, 2], seed), n = pick([5, 4, 3, 6], seed);
      return {d,a,b,n};
    }
    case 18: {
      const a = -(2 + seed % 7), b = 2 + (seed * 3) % 5, width = b - a;
      return {a,b,width};
    }
    case 21: {
      const k = 3 + seed % 5, whole = 1 + (round + mode) % 3, top = 2 * whole + 1;
      const d = pick([5, 3, 4, 3, 7, 5, 6].filter(v => v !== top), seed);
      return {k,whole,top,d};
    }
    case 24: {
      const w = 10 + 2 * (seed % 6), h = 6 + (round + mode) % 4;
      const d = 4 + 2 * (round % 3), x = 2 + (seed + 1) % 4;
      return {w,h,d,x};
    }
    case 25: {
      const base = 12 + (seed * 7) % 17, fee = 1 + round % 3;
      const up = 3 + round % 4, back = pick([2, 4, 1], seed), last = mode === 2 ? -(up + 1) : 2 + seed % 3;
      return {base,fee,up,back,last};
    }
    case 26: {
      const a = 2 + seed % 5, b = 3 + (round + 2*mode) % 6, c = a + b + 2 + round % 5;
      const end = a + b - c, distance = a + b + c - end, rate = 3 + (round + mode) % 4;
      return {a,b,c,rate,end,distance};
    }
    case 27: {
      const a = mode === 1 ? 2 + round % 5 : -(2 + seed % 5);
      const n = mode === 0 ? 3 + round % 2 : mode === 1 ? 4 + round % 2 : 5 + round % 2;
      return {a,n};
    }
    default: return {};
  }
}

// Each three seeds form a practice cycle. A saved id and seed reproduce the same card.
function makeCard(id, seed = 0) {
  const mode = seed % 3, round = Math.floor(seed / 3);
  const pick = (list, index = round) => list[index % list.length];
  const show = n => String(n).replace('-', '−');
  const wrap = n => n < 0 ? '(' + show(n) + ')' : String(n);
  const plus = n => (n < 0 ? ' − ' : ' + ') + Math.abs(n);
  const power = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n];
  function frac(n, d) {
    let a = Math.abs(n), b = Math.abs(d);
    while (b) [a, b] = [b, a % b];
    if (d < 0) a = -a;
    return d === a ? String(n / a) : (n / a) + '/' + (d / a);
  }
  const card = (q, fields, values, tip, why) => ({q, fields, answers: values.map(String), tip, why});
  function select(q, right, others, tip, why, label = '选一项') {
    const choices = others.slice();
    choices.splice((id * 7 + seed * 3 + round * 2) % (choices.length + 1), 0, right);
    return {...card(q, [label], [right], tip, why), choices};
  }
  switch (id) {
    case 1: {
      const k = 3 + seed % 7, v = pick(['a','x','t','m']);
      const expression = `${k}${v} + 2`, equation = `${expression} = ${k * 3 + 2}`;
      if (mode === 1) return select(
        `每盒有 ${v} 支笔，拿了 ${k} 盒，又拿了 2 支散装笔。哪一项是表示总支数的代数式？`,
        expression, [equation, `${k}(${v} + 2)`, `${k} + 2${v}`],
        '先算所有整盒里的支数。散装的两支放在每一盒里，还是单独放在旁边？',
        `${k} 盒有 ${k}${v} 支，散装的只加一次，合起来是 ${expression}。如果再用等号把这个式子和总支数连起来，整个句子就是等式。`);
      if (mode === 2) return select(
        `下面哪一项本身是代数式？`,
        String(k), [equation, `${v} + ${k} > 2`, `${v} = ${k}`],
        '找出哪些写法在比较左右两边。',
        `单独一个数 ${k} 也能表示一个量，是代数式。带“=”的是等式，带“>”的是不等式。`);
      return select('下面哪一项整体不属于代数式？', equation,
        [String(k), expression, `${v}(${v} + ${k})`], '先找一找有没有符号把两个量联系起来，说明它们相等。',
        `${equation} 用等号说明两个量相等，整体是等式。单独的数、字母和用运算符号连接的式子都可以是代数式。`);
    }
    case 6: {
      const {size,gap,count,total} = gapGivens(id,seed);
      if (mode === 1) return card(
        `有 ${total + gap} 人排队，每辆车坐 ${size} 人。开走的车都坐满了，还有 ${gap} 人没上车。开走了几辆车？`,
        ['开走的车（辆）'], [count], '先想想，没上车的人算不算在车上的人数里？',
        `没上车的要扣掉。上车的有 ${total + gap} − ${gap} = ${total} 人，开走了 ${total} ÷ ${size} = ${count} 辆车。`);
      if (mode === 2) return card(
        `把 ${total - gap} 本图书摆到书架上，每层放 ${size} 本。只有最后一层还差 ${gap} 本才摆满。一共用了几层？`,
        ['层数'], [count], '想象把最后一层也补满。',
        `空位也属于用过的那一层。补满后有 ${total - gap} + ${gap} = ${total} 个位置，所以用了 ${total} ÷ ${size} = ${count} 层。`);
      return select(`m 名同学分组，每组 ${size} 人，只有一组比标准少 ${gap} 人。哪一项表示总组数？`,
        `(m + ${gap}) ÷ ${size}`, [`(m − ${gap}) ÷ ${size}`, `m ÷ ${size} + ${gap}`, `m ÷ ${size} − ${gap}`],
        '把那一组补到和别的组一样多，需要怎样调整总人数？',
        `少的是 ${gap} 个人。先补齐，总人数就成了 m + ${gap}。每组都是 ${size} 人，总组数为 (m + ${gap}) ÷ ${size}。`);
    }
    case 10: {
      const {h,m} = gapGivens(id,seed);
      const mins = h * 60 + m, result = frac(mins, 60);
      if (mode === 1) return card(`一段录音长 ${result} 小时，一共多少分钟？`,
        ['分钟数'], [mins], '把 60 分钟平均分成分母所表示的份数，一份是多少分钟？', `1 小时有 60 分钟，先把 60 除以分母，再乘分子。 60 × (${result}) = ${mins} 分钟。`);
      const q = mode === 0 ? `把 ${h} 小时 ${m} 分换算成小时，用最简分数表示。`
        : `上午 8 时整出发，${8 + h} 时 ${m} 分到达。全程用了多少小时？用最简分数表示。`;
      return card(q, ['小时数（填分数）'], [result], mode===2?'从 8 时整到到达前的整点，经过了几小时？再加上剩下的分钟。':'先把整段时间都换成分钟。',
        `共 ${h} 小时 ${m} 分，即 ${h} × 60 + ${m} = ${mins} 分。每小时 60 分，所以有 ${mins}/60 小时，约分得 ${result} 小时。`);
    }
    case 12: {
      const {d,a,b,n} = gapGivens(id,seed);
      const factor = a * b, result = factor ** n;
      const q = mode === 1 ? `把 ${n} 张写着 ${a} 的卡片和 ${n} 张写着 ${show(b)} 的卡片放在一起。将所有卡片上的数相乘，积是多少？`
        : mode === 0 ? `计算 ${a}${power(n)} × ${wrap(b)}${power(n)}。`
        : `计算 ${wrap(b)}${power(n)} × ${a}${power(n)}。`;
      return card(q, ['乘积'], [result], `先取一个 ${a} 和一个 ${show(b)} 相乘。`,
        `两种数各有 ${n} 个。乘法可以交换顺序。每个 ${a} 配一个 ${show(b)}，每对的积为 ${show(factor)}。一共 ${n} 对，${Array(n).fill(wrap(factor)).join(' × ')} = ${show(result)}。${n%2?'负数两两相乘后还剩一个，积为负。':'负数恰好可以两两配对，积为正。'}`);
    }
    case 15: {
      const x = (mode === 1 ? -1 : 1) * (2 + seed % 5);
      const y = (mode === 1 ? 1 : -1) * (1 + (seed + 2) % 7);
      const d = pick([2, 3, 4, 5], seed);
      const condition = mode === 1 ? `数轴上，点 x 到 ${show(x)} 的距离与点 y 到 ${show(y)} 的距离之和为 0。`
        : `已知 |x${plus(-x)}| + |y${plus(-y)}| = 0。`;
      const [s, t, a, b] = mode === 2 ? ['x','y',x,y] : ['y','x',y,x];
      const explain = mode === 1 ? '距离都不能是负数，和为 0，只能两点都与各自的目标重合。'
        : '两个绝对值都不小于 0，和为 0，说明绝对值里的两个式子都等于 0。';
      const result = frac((a - b) * d - 1, d);
      return card(`${condition}求 x、y 和 ${s} − ${t} − 1/${d} 的值。`, ['x','y','式子的值'], [x,y,result],
        '两个都不会小于零的量，加起来为零，各自能是多少？',
        `${explain}所以 x = ${show(x)}，y = ${show(y)}。代入得 ${show(a)} − ${wrap(b)} − 1/${d} = ${show(a - b)} − 1/${d} = ${show(result)}。`);
    }
    case 16: {
      const k = 2 + seed % 7, d = pick([3, 4, 5, 6, 8], round);
      const [a,b] = (seed + Math.floor(round / 2) + (mode === 2 ? 1 : 0)) % 2 ? [d + 1,d] : [d,d + 1];
      const l = `−(${k} + ${a-1}/${a})`, r = `−(${k} + ${b-1}/${b})`;
      const sign = a < b ? '>' : '<';
      if (mode === 1) {
        const c = (k * 10 + 3) / 10, f = (k * 10 + 7) / 10, [u,v] = round % 2 ? [f,c] : [c,f];
        return select(`早晨气温是 −${u} ℃，晚上是 −${v} ℃。什么时候气温更高？`,
          u < v ? '早晨' : '晚上', [u < v ? '晚上' : '早晨','一样高'],
          '在温度计上标出两次的读数，哪个刻度在上面？',
          `两次都在 0 ℃ 以下。−${c} ℃ 比 −${f} ℃ 离 0 ℃ 更近，所以${u < v ? '早晨' : '晚上'}气温更高。`);
      }
      const left = mode === 2 ? `−|${l}|` : l, right = mode === 2 ? r : `−|${r}|`;
      const den = a * b;
      return select(`在空格里填比较符号。 ${left}  □  ${right}`, sign, ['<','>','='].filter(v=>v!==sign),
        '先算绝对值，再检查绝对值号外面还有什么符号。',
        `外面的负号要保留，两边化成 ${l} 和 ${r}。只比较两个数到 0 的距离。整数部分相同，把分数部分通分，分别是 ${(a-1)*b}/${den} 和 ${(b-1)*a}/${den}。两数都为负，离 0 近的更大，所以应填 ${sign}。`);
    }
    case 17: {
      if (mode === 1) {
        const count = 6 + round % 10, d = 2 + round % 5;
        return card(`步道一侧从起点到终点共装了 ${count} 盏灯，起点、终点各有一盏。相邻两盏灯相距 ${d} 米，步道长多少米？`,
          ['间隔数','步道长（米）'], [count - 1, d * (count - 1)], '先画两盏灯，数一数中间有几段。再加一盏，多了几段？',
          `第一盏灯在起点。每多一盏就多一段，所以有 ${count} − 1 = ${count - 1} 段，长 ${count - 1} × ${d} = ${d * (count - 1)} 米。`);
      }
      const [name,k] = pick([['三角形',3],['六边形',6],['正方形',4],['五边形',5]], round + mode);
      const lead = `用小棒摆${name}，每条边用一根。每添一个都只和前一个共用一条边。`;
      const n = 5 + round % 9;
      if (mode === 2) return card(`${lead}摆 ${n} 个，摆好第一个后还要添几次？一共用多少根？`,
        ['添加次数','总根数'], [n-1, k + (k-1)*(n-1)], '先画出第一个，想想还剩几个没摆。',
        `第一个用 ${k} 根，剩下 ${n-1} 个各用 ${k-1} 根，所以添 ${n-1} 次，共 ${k} + ${k-1} × ${n-1} = ${k+(k-1)*(n-1)} 根。`);
      return select(`${lead}摆 n 个这样的图形（n 是正整数），一共用多少根？`,
        `${k} + ${k-1}(n − 1)`, [`${k} + ${k-1}n`, `${k}n`, `${k-1}n`],
        '试一试只摆一个时，哪些式子的结果已经不对了？',
        `第一个要 ${k} 根。再添一个，共用的边已经摆过，只需 ${k-1} 根。还有 n − 1 个要添，合计 ${k} + ${k-1}(n − 1) 根。`);
    }
    case 18: {
      const {a,b,width} = gapGivens(id,seed);
      if (mode === 1) {
        const past = 1 + round % 4, length = width + 2 * past;
        return card(`笔直的街道上，书店在数轴的 ${show(a)}，公园在 ${b}，每格 1 千米。从书店走到车站，再从车站走到公园，每一段都直接走，共走 ${length} 千米。车站可能在哪两个位置？`,
          ['左边的数','右边的数'], [a-past,b+past], '先求书店到公园直接走有多远。',
          `直接走是 ${width} 千米，多走了 ${length} − ${width} = ${2*past} 千米。车站在两端外面，超出端点的路走了两次。单程是 ${2*past} ÷ 2 = ${past} 千米。车站在 ${show(a)} − ${past} = ${show(a-past)} 或 ${b} + ${past} = ${b+past}。`);
      }
      const lead = `数轴上 A 表示 ${show(a)}，B 表示 ${b}。点 P 到 A 和 B 的距离之和为 ${width}。`;
      const why = `从 ${show(a)} 到 ${b} 刚好 ${width} 格。P 在中间时，两段拼起来正好。在端点时有一段长为 0，也符合。跑到外面就多走了一段来回。`;
      if (mode === 2) return card(`${lead}如果 P 只能停在整数上，它最小能取几？最大能取几？一共有几个整数可以选？`,
        ['最小值','最大值','整数个数'], [a,b,width + 1], '先把 P 放在 A 上，检查距离和。',
        `${why}所以从 ${show(a)} 到 ${b} 的整数全都可以。间隔有 ${width} 个，算上起点有 ${width + 1} 个整数。`);
      return select(`${lead}哪一项列出了 P 所有可能的位置？`, 'A 和 B 之间的所有点，包含两端',
        ['只有 A 和 B 两点','A 和 B 之间的所有点，不含两端','只在线段 AB 外面'], '先把 P 放在 0，算算两段距离的和。', why);
    }
    case 21: {
      const {k,whole,top,d} = gapGivens(id,seed);
      const first = mode === 1 ? `(−${k})²` : `(−${k}²)`, term = mode === 1 ? -k : k;
      const part = mode === 2 ? 2 : 4;
      const start = `(−${(part-1)*k+part}/${part*k} + ${part-1}/${part})`;
      const q = `${mode===0?'以两个大项之间的加号为界，分别算出前一项、后一项，再求和。':'计算 '}${start} × ${first} + (${whole} + 1/2) ÷ (−${top}/${d})。结果用整数或最简分数表示。`;
      const result = frac(2 * term - d, 2);
      if (mode === 1) return card(
        `小松把 (−${k})² 算成了 −${k*k}。请帮他改正，再计算 ${start} × (−${k})² + (${whole} + 1/2) ÷ (−${top}/${d})。`,
        ['正确的平方','整个算式'], [k*k,result], '平方时，先看负号有没有被括在底数里。',
        `(−${k})² = (−${k}) × (−${k}) = ${k*k}。前面两分数通分，(−${3*k+4} + ${3*k})/${4*k} = −1/${k}，乘 ${k*k} 得 −${k}。做除法时乘除数的倒数， ${top}/2 × (−${d}/${top}) = ${show(frac(-d,2))}。合计 −${k} − ${frac(d,2)} = ${show(result)}。`);
      return card(q, mode===0?['前一项','后一项','整个算式']:['整个算式'], mode===0?[k,frac(-d,2),result]:[result], '先给第一个括号里的两个分数通分。',
        `通分后相加得到 (−${(part-1)*k+part} + ${(part-1)*k})/${part*k} = −1/${k}。−${k}² 的负号在平方外，值为 −${k*k}，所以前一项为 ${k}。后面除以负分数，改成 ${top}/2 × (−${d}/${top}) = ${show(frac(-d,2))}。合计 ${k} − ${frac(d,2)} = ${show(result)}。`);
    }
    case 24: {
      const {w,h,d,x} = gapGivens(id,seed);
      const big = w * h / 2, small = (h-x) * d / 2;
      if (mode === 1) return card(
        `直角三角形纸片的两条直角边长 ${w} 厘米和 ${h} 厘米。在两条直角边上各取一点，沿连线剪下直角所在的小三角形。较长的直角边剪去 ${d} 厘米，较短的直角边还剩 ${x} 厘米。图中虚线表示剪口 EF。剪掉多少平方厘米？剩下多少平方厘米？`,
        ['剪掉的面积','剩下的面积'], [small, big-small], '在原来长为 ' + h + ' 厘米的边上，BF 和 FC 哪一段随小三角形被剪掉了？',
        `剪掉的两条直角边长 ${d} 和 ${h} − ${x} = ${h-x} 厘米。剪掉的面积是 ${d} × ${h-x} ÷ 2 = ${small}。原面积为 ${w} × ${h} ÷ 2 = ${big}，还剩 ${big} − ${small} = ${big-small} 平方厘米。`);
      const lead = `长方形 ABCD 从左上角起顺时针标号，AB = ${w}，BC = ${h}。E 在上边 AB 上，EB = ${d}。F 在右边 BC 上，FC = ${mode === 2 ? x : 'x'}。`;
      if (mode === 2) return card(`${lead}求 BF 的长和四边形 AEFC 的面积。`,
        ['BF 的长','四边形面积'], [h-x, big-small], '先看右边的 BC 被分成哪两段。',
        `BF = BC − FC = ${h} − ${x} = ${h-x}。三角形 ABC 的面积是 ${w} × ${h} ÷ 2 = ${big}。去掉三角形 EBF 的面积 ${d} × ${h-x} ÷ 2 = ${small}，得到 ${big-small}。`);
      return select(`${lead}哪一个式子表示四边形 AEFC 的面积？`,
        `${big} − ${d/2}(${h} − x)`, [`${big} − ${d/2}x`, `${big} − ${d}(${h} − x)`, `${2*big} − ${d/2}(${h} − x)`],
        '先画出长方形，连 AC。把 AEFC 补成三角形 ABC，需要补上哪个小三角形？',
        `三角形 ABC 的面积是 ${w} × ${h} ÷ 2 = ${big}。右上角三角形 EBF 的高 BF = ${h} − x，面积是 ${d} × (${h} − x) ÷ 2。相减得到 ${big} − ${d/2}(${h} − x)。`);
    }
    case 25: {
      const {base,fee,up,back,last} = gapGivens(id,seed);
      const sale = base + up - back + last, net = (sale - base)*1000 - (sale + base)*fee;
      const fees = `买入、卖出各收费一次，每次按当次成交金额每满 1000 元收 ${fee} 元。`;
      const lead = mode === 1
        ? `一次模拟集市上，班级以每份 ${base} 元买了 1000 份材料包。每份先涨了 ${up} 元，再跌了 ${back} 元，最后又涨了 ${last} 元，班级按最后的价格全部卖出。`
        : `在模拟交易中，按每股 ${base} 元买入 1000 股。接下来三天每股的涨跌依次为 +${up} 元、−${back} 元、${last > 0 ? '+' : ''}${show(last)} 元，第三天收盘时全部卖出。`;
      const item = mode === 1 ? '份' : '股';
      return card(`${lead}${fees}卖出时每${item}多少元？扣完费用后赚或亏了多少元？赚填正数，亏填负数。`,
        ['卖出单价（元）','盈亏（元）'], [sale,net], '先从买入单价开始，把每次涨跌按顺序加进去。',
        `卖出单价是 ${base} + ${up} − ${back}${plus(last)} = ${sale} 元。买入金额有 ${base} 个千元，收费 ${base*fee} 元。卖出金额有 ${sale} 个千元，收费 ${sale*fee} 元。最后是 (${sale} − ${base}) × 1000 − ${base*fee} − ${sale*fee} = ${show(net)} 元，即${net < 0 ? '亏' : '赚'}了 ${Math.abs(net)} 元。`);
    }
    case 26: {
      const {a,b,c,rate,end,distance} = gapGivens(id,seed);
      if (mode === 1) return card(
        `在一条直跑道上，起跑线为 0，向右为正。小雨先向左跑 ${a} 米，继续向左跑 ${b} 米，再向右跑 ${c} 米。此时她的位置用哪个数表示？接着她直接跑回起点，全程跑了几米？`,
        ['返回前的位置','总路程（米）'], [-end,distance], '先给三段移动分别标上正负号。',
        `位置为 −${a} − ${b} + ${c} = ${-end}。回起点还要跑 ${-end} 米。路程把每段长度相加，共 ${a} + ${b} + ${c} + ${-end} = ${distance} 米。`);
      const fuel = distance * rate / 100, x = mode === 2 ? -end : end;
      const [out,back,calc] = mode === 2 ? ['西','东',`−${a} − ${b} + ${c}`] : ['东','西',`${a} + ${b} − ${c}`];
      return card(`一条直路上，车站为 0，向东为正，每格 1 千米。摩托车从车站向${out}骑 ${a} 千米，再向${out}骑 ${b} 千米，接着向${back}骑 ${c} 千米到 A，最后直接回车站。每千米耗油 0.0${rate} 升。A 对应什么数？全程多远？共用油多少升？`,
        ['A 对应的数','路程（千米）','用油（升）'], [x,distance,fuel], '先算到 A 时的位置，向东加，向西减。最后回程的长度留到算路程时再用。',
        `A 对应 ${calc} = ${show(x)}，回车站还需 ${-end} 千米。全程 ${a} + ${b} + ${c} + ${-end} = ${distance} 千米，耗油 ${distance} × 0.0${rate} = ${fuel} 升。`);
    }
    case 27: {
      const {a,n} = gapGivens(id,seed);
      const chain = Array(n).fill(wrap(a)).join(' ÷ ');
      let den = 1;
      const steps = [`${wrap(a)} ÷ ${wrap(a)} = 1`];
      for (let j = 2; j < n; j++) {
        steps.push(`${show(frac(1,den))} ÷ ${wrap(a)} = ${show(frac(1,den*a))}`);
        den *= a;
      }
      const tip = '先只写前两个数的除法，算完再往右看。';
      const why = `有 ${n} 个数，只有 ${n-1} 个除号。从左往右算，${steps.join('，')}。`;
      if (mode === 1) return card(`按键游戏开始时屏幕显示 ${a}，每按一次键就把屏幕上的数除以 ${a}。连续按 ${n-1} 次，第一次按完显示几？最后显示几？`,
        ['第一次按完','最后的数'], [1,frac(1,den)], '先写出刚开始的数和第一次按键后的算式。', `开始的数也要写上，得到 ${chain}。${why}`);
      return card(`规定“${wrap(a)} 的圈 ${n} 次方”表示把 ${n} 个 ${wrap(a)} 从左到右依次相除。要写几个除号？最后的结果是多少？用最简分数表示。`,
        ['除号个数','计算结果'], [n-1,frac(1,den)], tip, `把新规则写成普通算式，得到 ${chain}。${why}`);
    }
    default: throw new RangeError('未知题号 ' + id);
  }
}

const micros = {
  1: [
    ['圈出题目里的“不”', '哪一项不属于代数式？', '先圈出这个“不”字。看到单独一个三，你会因为它没有字母就选它吗？'],
    ['一个数也算', '3　　x(x+1)　　y/2', '三本身就是一个数。后面两个式子，给字母取好值，也都能算出一个数。'],
    ['把等号暂时遮住', 'm+n　　n+m', '先把等号遮住。看，左边是一个加法算式，右边也是。它们各自都是代数式。'],
    ['再把等号放回去', 'C　m+n = n+m', '放回等号，整句话在说两边相等。题目问的是整个式子，所以选第三项。']
  ],
  6: [
    ['哪一组少了人', '6 人一组，只有一组少 2 人', '我们先找找，哪一组还没坐满？只有一组少了两个人。这一组有四人，其他组都坐满了。'],
    ['先补齐空位', 'm + 2', '现在有这么多同学，还空着两个位置。要把空位也算进去，就得加二。'],
    ['用总座位数分组', '(m + 2) ÷ 6', '把空位也算进去，每组刚好有六个座位。让总座位数除以六，就知道一共有几组了。'],
    ['换成十六人检验', '(16 + 2) ÷ 6 = 3', '试试十六个人吧。六人，六人，四人，刚好三组。十六加二，再除以六，结果也是三。']
  ],
  10: [
    ['一小时分成几份', '2 小时 25 分', '二十五分钟，能直接写成零点二五小时吗？想想看，时钟的分针走完一圈，要多少分钟呢？'],
    ['把一小时分成六十份', '25 分 = 25/60 小时', '一小时有六十分钟。每分钟占一小时的六十分之一。二十五分钟，就等于六十分之二十五小时。'],
    ['分子分母一起约分', '2 + 25/60 = 2 + 5/12', '分子和分母同时除以五，得到十二分之五小时。别忘了前面还有两整小时。'],
    ['换回分钟检验', '2又5/12 = 29/12，29/12 × 60 = 145 分', '两小时加上十二分之五小时，读作二又十二分之五小时。写成假分数是十二分之二十九小时，换回分钟正好是一百四十五分钟。']
  ],
  12: [
    ['八次方是什么意思', '0.125⁸ × (−8)⁸', '这两个八次方要分别算出大数吗？先想想，八次方表示有几个相同的因数。'],
    ['展开后重新排队', '8 个 0.125，8 个 (−8)', '展开以后，有八个零点一二五和八个负八。乘法能交换顺序，让它们两两配对。'],
    ['每一对都等于负一', '0.125 × (−8) = −1', '零点一二五就是八分之一，乘负八正好是负一。这样一共有八个负一相乘。'],
    ['两个负一配成一组', '1 × 1 × 1 × 1 = 1', '两个负一相乘得一，八个负一可以分成四组。四个一相乘，结果还是一。']
  ],
  15: [
    ['两段距离能抵消吗', '|x−1| + |y+3| = 0', '绝对值可以看成到零的距离。两段距离加起来是零，能有一段大于零吗？'],
    ['两项都只能是零', 'x−1 = 0，y+3 = 0', '距离都不会是负的，谁也抵消不了谁。所以两个绝对值里面的数都得是零。'],
    ['谁加三才等于零', 'x = 1，y = −3', '一减一是零。再想想，谁加三会回到零？是负三。把它们代回去核对一下。'],
    ['按题目顺序代入', '−3 − 1 − 1/2 = −9/2 = −4又1/2', '负三减一，再减去二分之一，等于负二分之九。写成带分数，就是负四又二分之一。']
  ],
  16: [
    ['外面的负号去哪了', '−4又2/3　□　−|−4又3/4|', '左边读作负四又三分之二。看右边，竖线里的数是负四又四分之三，竖线外面还有一个负号。'],
    ['先求距离再取相反数', '−|−4又3/4| = −4又3/4', '负四又四分之三的绝对值，是四又四分之三。再添上外面的负号，得到负四又四分之三。'],
    ['比较谁离零远', '2/3 = 8/12，3/4 = 9/12', '把负五和负四之间分成十二小格。从负四出发，三分之二是十二分之八，向左走八格。四分之三是十二分之九，向左走九格。'],
    ['数轴上越靠右越大', '−4又2/3 > −4又3/4', '绿色的点比橙色的点靠右一格。所以，负四又三分之二，大于负四又四分之三。']
  ],
  21: [
    ['平方算到了谁', '−4² = −16，(−4)² = 16', '仔细看看，负号在平方的里面，还是外面呢？原题先算四的平方，再加上负号，得到负十六。'],
    ['先算第一项', '(−11/12 + 3/4) × (−16)', '四分之三是十二分之九。括号里合成负六分之一，再乘负十六，得到三分之八。'],
    ['再算第二项', '2又1/3 ÷ (−3又1/2) = −2/3', '二又三分之一，除以负三又二分之一。先化成假分数，再乘除数的倒数。三分之七乘负七分之二，等于负三分之二。'],
    ['把两项合在一起', '8/3 − 2/3 = 6/3 = 2', '第一项是正的，第二项是负的。八个三分之一减去两个，剩六个，正好是二。']
  ],
  24: [
    ['阴影在哪个三角形里', '12 × 6 ÷ 2 = 36', '沿对角线把长方形分成两半。阴影在上面的大三角形里，这一半的面积是三十六。'],
    ['小三角形的高是哪段', '底 12 − 6 = 6，高 6 − x', '看看右上角的空白。底是十二减六，高是右边整条边减掉下面那段。'],
    ['从大三角形里减去空白', '36 − 6(6−x)÷2 = 18 + 3x', '空白的小三角形，面积是十八减去三倍的 x。用大三角形的面积减去它。最后，阴影面积是十八加上三倍的 x。'],
    ['代入二再验算', '18 + 3 × 2 = 24', '下面那段长二，空白的高就长四。空白面积是十二，三十六减十二，果然是二十四。']
  ],
  25: [
    ['先读懂千分之一', '1‰ 表示每 1000 元收 1 元', '千分之一，就是每一千元，收一元。买入和卖出各收一次，两次的金额，可能不一样。'],
    ['周四收盘价是多少', '20+4−2+4.5−2.5 = 24', '上周五每股二十元。跟着表格算到周四是二十四元，周五再跌三元，剩二十一元。'],
    ['分开算两次费用', '手续费　买入 20 元，卖出 21 元', '一千股买入花两万元，手续费二十元。卖出成交两万一千元，手续费二十一元。'],
    ['用差价扣掉两次费用', '1000 − 20 − 21 = 959 元', '每股涨一元，一千股共赚一千元。再扣掉两次手续费，最后赚九百五十九元。']
  ],
  26: [
    ['向东走记作正数', 'D = 0 + 1 = 1', '先把出发点标成零，向东是正方向。第一段向东走一千米，所以停在正一。'],
    ['从上一站继续走', 'B = 1 + 4 = 5', '接下来，又往东走了四千米。我们要从刚才的一出发，接着走到五。这里离起点五千米。'],
    ['向西穿过原点', 'A = 5 − 10 = −5', '从五向西走十千米，走五千米回到原点，再走五千米，就在出发点以西五千米。'],
    ['回到零也要耗油', '1+4+10+5=20，20×0.04=0.8', '回程还有五千米，全程二十千米。每千米耗油零点零四升，共用零点八升，一升够用。']
  ],
  27: [
    ['先看题目怎样规定', '(−3)÷(−3)÷(−3)÷(−3)', '先别被这个新记号难住了。它表示连续相除。数一数，四个负三排在一起，中间有几个除号呢？'],
    ['从最左边开始', '(−3) ÷ (−3) = 1', '同一级的除法按从左到右的顺序算。先算前两个负三相除，得到一。'],
    ['把结果接着往下除', '1 ÷ (−3) = −1/3', '现在轮到第三个负三。用刚才的一除以负三，得到负三分之一。还剩最后一个负三。'],
    ['最后检查除号个数', '(−1/3) ÷ (−3) = 1/9', '负三分之一再除以负三，得到正九分之一。回头数一数，三个除号都用完了。']
  ]
};

paths.language='M3 5h12M8 3v2M5 8c1 4 4 7 8 8M12 5c-1 5-4 10-9 12M12 21l5-12 5 12m-8-4h6';
const routes=[['paper','file','试卷精讲'],['story','play','动画课堂'],['films','screen','讲解视频'],['english','language','英语学习'],['learn','book','今日学习'],['plan','plan','期末安排'],['log','plus','学习档案'],['report','chart','家长报告']];
const key='zhixin.math.public.v2',until='2027-01-22',origin='2026-12-12',core=[17,6,1,24,18,16,15,26,12,21,10,25], marked=[...core,27],nums=Array.from({length:27},(_,i)=>i+1);
const fresh=()=>({v:2,attempts:[],thinking:{},reasons:{},extra:[],viewed:{},pending:{},exam:'',proof:{},mistakes:{},initial:{}});let state=fresh(),localOK=true,readError=false;
// Keep the last read version, so a second tab can't silently roll back a different subject.
let savedText=null,saveConflict=false;
try{
 savedText=localStorage.getItem(key);
 if(savedText!==null){const data=JSON.parse(savedText);if(data?.v!==2)throw Error();state={...state,...data}}
}catch{localOK=false;readError=true}
function storageLabel(){
 $('storage').textContent=localOK?'记录仅保存在当前浏览器 · 换设备前请在学习档案中导出备份':'暂时无法保存，离开前请导出备份';
 document.querySelector('.user').innerHTML='<i class="dot"></i>'+(localOK?'本机保存':'<b class="warn">尚未保存</b>')+'<span>· 上海预初</span>';
 if(localOK){$('saveAlert')?.remove();return}
 if($('saveAlert'))return;
 const alert=document.createElement('aside');alert.id='saveAlert';alert.setAttribute('role','alert');
 alert.innerHTML='<div><b>本页的新进度尚未保存</b><p></p></div><button type="button" class="btn">导出本页备份</button><button type="button" class="btn flat">重新载入</button>';
 alert.querySelector('p').textContent=saveConflict?'其他标签页已有不同记录。请先备份本页，再载入最新进度。':'请先备份本页，检查浏览器的存储权限及剩余空间。';
 const [backup,reload]=alert.querySelectorAll('button');
 backup.onclick=()=>downloadStudyData(alert);
 reload.onclick=()=>{if(confirm('重新载入会丢弃本页未保存的改动。已备份并确认继续吗？')){window.removeEventListener('beforeunload',warnStudyLoss);location.reload()}};
 document.body.append(alert)
}
function downloadStudyData(container){
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
 link.href=url;link.download='知新学习备份-'+day()+'.json';container.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function warnStudyLoss(e){if(!localOK&&$('saveAlert')){e.preventDefault();e.returnValue=true}}
// A section edited on just one side can be preserved. Don't infer an answer order
// if both tabs edited the same history, or resurrect data replaced by a restore.
function reconcileStudy(oldText,newText){
 const conflict=()=>{saveConflict=true;throw Error('Concurrent edits')};
 if(!newText)conflict();
 const base={...fresh(),...JSON.parse(oldText||'{}')},incoming=JSON.parse(newText);
 if(incoming?.v!==2||incoming.restoredAt!==base.restoredAt)conflict();
 const eq=(x,y)=>x===y||JSON.stringify(x)===JSON.stringify(y);
 function combine(base,ours,theirs,level){
  const result={...ours};
  for(const k of new Set([...Object.keys(base),...Object.keys(theirs)])){
   if(['__proto__','constructor','prototype'].includes(k))conflict();
   const a=base[k],b=ours[k],c=theirs[k];
   if(eq(a,c)||eq(b,c))continue;
   if(eq(a,b)){if(c===undefined)delete result[k];else result[k]=c;continue}
   if(level==='english'&&['last','speed','reviewRound'].includes(k))continue;
   if((level==='root'&&k==='english'||level==='english'&&['log','drafts','writing','help','sheets','pendingVariant'].includes(k))&&b&&c)
    result[k]=combine(a||{},b,c,k);
   else conflict()
  }
  return result
 }
 return combine(base,state,{...fresh(),...incoming},'root')
}
function applyStudyUpdate(next){
 if(next===state)return;
 // Older lesson controls keep the original history object.
 if(state.thinking!==next.thinking){
  for(const k of Object.keys(state.thinking))delete state.thinking[k];
  Object.assign(state.thinking,next.thinking);next.thinking=state.thinking
 }
 for(const k of Object.keys(state))if(!Object.hasOwn(next,k))delete state[k];
 Object.assign(state,next)
}
function save(){
 try{
  if(readError||saveConflict)throw Error();
  const raw=localStorage.getItem(key),next=raw===savedText?state:reconcileStudy(savedText,raw),out=JSON.stringify(next);
  if(out!==raw)localStorage.setItem(key,out);
  savedText=out;applyStudyUpdate(next);localOK=true;
  window.removeEventListener('beforeunload',warnStudyLoss)
 }catch{localOK=false;window.addEventListener('beforeunload',warnStudyLoss)}
 storageLabel();return localOK
}
function readOtherStudyTab(){
 if(!localOK||saveConflict)return;
 try{
  const raw=localStorage.getItem(key);if(raw===savedText)return;
  const next=reconcileStudy(savedText,raw);
  applyStudyUpdate(next);savedText=raw
 }catch{localOK=false;storageLabel()}
}
let reportRefreshTimer;
window.addEventListener('storage',e=>{
 if(e.key!==null&&e.key!==key)return;
 if(document.querySelector('dialog[open]'))return;
 if(['#report/english','#report/school'].includes(location.hash)){
  const panel=location.hash;
  clearTimeout(reportRefreshTimer);
  reportRefreshTimer=setTimeout(()=>{
   if(location.hash!==panel||document.querySelector('dialog[open]'))return;
   const y=scrollY,select=$('frSubject'),subject=select?.value,focused=select&&document.activeElement===select;
   const marks=new Set([...app.querySelectorAll('details[open]>summary')].map(s=>s.textContent));
   render();
   const after=$('frSubject');
   if(subject&&after&&[...after.options].some(o=>o.value===subject)){
    after.value=subject;after.dispatchEvent(new Event('change'));if(focused)after.focus({preventScroll:true})
   }
   for(const el of app.querySelectorAll('details>summary'))if(marks.has(el.textContent))el.parentElement.open=true;
   window.scrollTo(0,y)
  },400);
  return
 }
 if(['#report','#report/english','#report/school','#learn','#plan'].includes(location.hash)&&!document.querySelector('main input:focus,main textarea:focus,main select:focus'))render()
});

const day=(d=new Date())=>[d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-'),addDays=(date,n)=>{let d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return day(d)},diff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000),md=x=>x?Number(x.slice(5,7))+'月'+Number(x.slice(-2))+'日':'';
const tag=(x,t=false)=>`<span class="tag ${t?'wait':''}">${x}</span>`, lead=(a,b,c='')=>`<div class="lead"><div><h1>${a}</h1><p class="sub">${b}</p></div>${c}</div>`;
const nameOf=i=>({6:'缺两人的分组',12:'乘方中的配对',15:'两段距离的和为零',17:'数小棒，找规律',18:'两段距离之和',21:'分项计算与负号',24:'阴影面积与代入',25:'连续涨跌',26:'位置与路程',27:'读懂新运算'}[i]||guide[i].name);
const brief=i=>({1:'只有一个数，也可以是代数式吗？',6:'只差两个人，为什么还要加二？',10:'25 分钟，为什么不能写成 0.25 小时？',12:'十六个因数，怎样配对更好算？',15:'两段距离能互相抵消吗？',16:'两个负数，谁在数轴的右边？',17:'第一格摆好了，\n还要再添几次？',18:'小球在哪里，\n两段路加起来都是 5？',21:'负号在平方里面，还是外面？',24:'右上角的小三角形有多高？',25:'每天有涨有跌，怎样算到周四？',26:'回到原点，走过的路也变成零吗？',27:'四个数连除，要算几次除法？'}[i]);
const oral={1:'把等号遮住后，左右两边各是什么？放回去又是什么？',6:'为什么补的是人数？如果是多出两个人还没上车，怎么算？',10:'一刻钟是多少小时？换回分钟核对一下。',12:'不算大数，先说说两个负一相乘得几。换成七对会怎样？',15:'假如第一段距离是 1，另一段要多长才能加起来是 0？这可能吗？',16:'先在数轴上找出竖线里的数。它离 0 多远？竖线外的负号会把结果变成什么数？',17:'只摆 1 格，要添几次？只摆 2 格呢？用自己的式子验一下。',18:'把点放到端点，再往外挪 1 格。总路程为什么多了 2 格？',21:'先指给我看，哪部分被平方了？哪一步开始改成乘倒数？',24:'把右边整条边描出来，哪一段已经给了你？还剩多长？',25:'如果只问周四收盘，表中哪一天的数据不能算进去？',26:'把每一站的坐标写在上面，每一段路长写在下面，哪一行能直接相加？',27:'先用手指着每一个除号，算完一个就划掉一个。'};
const phases=['同类练习','换个情境','隔周复测'],reasonChoices=['待确认','没来得及','没读懂题意','不会列式','计算卡住','其他原因'];
const blocked=i=>i===26&&!state.reasons[26]&&!Object.values(state.dec26?.data?.[26]?.parts||{}).some(p=>p.tries?.length)&&!state.pending[26]&&!state.attempts.some(a=>a.id===26)&&!related(26).length, group=i=>[8,10].includes(i)?'复习':[1,4,6,14,17,23,24].includes(i)?'第 2 章':i===27?'拓展':'第 1 章';
function scope(i){return ({6:'情境列式',8:'前置复习',10:'前置复习',12:'用乘法交换和结合配对',15:'非负性与代入',17:'规律应用',18:'先画数轴，范围写法看进度',21:'综合运算，先分项',23:'一次式综合',24:'面积与列式',25:'涨跌必练，手续费自选',26:'数轴应用',27:'新定义，自选'}[i]||'基础巩固')}
const listFor=i=>state.attempts.filter(a=>a.id===i);
// An edit to one question must not renew every other result in the same entry.
const schoolLinkTime=(row,i)=>row.linkTimes?.[i]??row.stamp;
function related(i){
 const today=day();
 return state.extra.filter(e=>e.subject==='数学'&&e.date<=today&&['hit','miss'].includes(e.links?.[i]))
  .sort((x,y)=>y.date.localeCompare(x.date)||schoolLinkTime(y,i)-schoolLinkTime(x,i))
}
function status(i){
 const list=listFor(i),last=list.at(-1),paper=related(i)[0],again=paper?.links[i]==='miss'&&(!last||paper.date>last.date||paper.date===last.date&&schoolLinkTime(paper,i)>last.time);
 const now=day();let phase=0,due=now,done=false,txt='先听讲解';
 if(again)txt='新记录又错了';
 else if(last){
  if(last.ok&&last.ind){
   phase=last.phase+1;
   if(phase===3){done=true;txt='已独立复测';phase=2;due=''}
   else {due=addDays(last.date,phase===1?2:7);txt=phases[phase]}
  } else {phase=last.phase;due=addDays(last.date,1);txt='换题再试'}
 }
 const saved=state.pending[i];
 if(saved)return {...saved,i,active:true,txt:again?'同类又错，继续作答':'继续作答',done:false,again};
 return {i,phase,seed:(list.filter(x=>x.phase===phase).length)*3+phase,due,done,txt,again,active:false};
}
function priority(){
 let today=day(),week=weekNow(),dayN=Math.max(0,diff(today,origin)),index=core.indexOf.bind(core);
 let pool=core.filter(i=>!blocked(i)||related(i).length||listFor(i).length).map(status).filter(s=>!s.done&&s.due<=today);
 let score=s=>s.active?-10000:s.again?-9000:listFor(s.i).length?-6000+diff(s.due,today): (Math.floor(index(s.i)/4)===week?-500:0)+index(s.i);
 return pool.sort((a,b)=>score(a)-score(b));
}
function weeks(){
 const dates=['2026-12-12','2026-12-19','2026-12-26','2027-01-02','2027-01-09','2027-01-16','2027-01-23'];
 if(state.exam&&state.exam<'2027-01-16'){
  let days=diff(state.exam,origin);let end=days>=5?days:5;
  for(let i=1;i<=5;i++)dates[i]=addDays(origin,Math.floor(end*i/5))
 }
 return dates
}
function weekNow(){return Math.max(0,weeks().slice(0,6).filter(d=>d<=day()).length-1)}
const weeksText=[['把数量关系说清楚','用一格、两格检验通式。遇到“少两人”，先画空位再列式。','能说出总个数与新增次数相差 1。'],['把位置画在数轴上','依次试端点、内部、外部。分两行记录位置和走过的路。','能解释越过端点 1 格为什么总路程多 2 格。'],['把计算拆成两项','圈出平方的底数，分别写两项的符号。最后用时间换算和涨跌练检查。','能在纸上指出第一步，并独立复算。'],['混合练习，换个问法','从最近有提示或失误的题型抽取三道新题。先独立做，再讲判断依据。','去掉题型提示，仍能说出为什么这样列式。'],['独立复测，检查迁移','优先完成到期的隔周题。再用最近的学校练习核对有没有重复出错。','隔周新题首答正确，能口述原因。'],['留作机动，少量回看','临考前只回看两处最常卡住的步骤。考完后记下新证据，留出休息时间。','按学校安排收尾，不赶题量。']];

let current=0,stage=0,step=0,player=null,playing=false,muted=false,pt=0,routeNow='',pass=0;
const btn=(act,txt,cls='',props='')=>'<button type="button" class="btn '+cls+'" data-act="'+act+'" '+props+'>'+txt+'</button>';
const go=(dest,txt,cls='')=>'<a class="btn '+cls+'" href="#'+dest+'">'+txt+'</a>';
const lessons=[['一排正方形要用几根小棒？','1 个正方形用 4 根，2 个用 7 根。像这样摆成一排，n 个要用几根？','图形规律','先摆好第一格，再摆到第三格。中间加了几次？','摆好第一格后，再摆到第 n 格，要添几次小棒？'],['小球可以停在哪里？','A 表示 −4，B 表示 1。小球到 A、B 的距离之和等于 5，它可以停在哪里？','数轴距离','拖动小球或滑块，试试两个端点，距离之和变了吗？','小球走出线段后，多出来的路算了几次？']];


const clips={"a1": ["one", "先只摆一个，试试你的式子", "4 + 3 × 1 = 7 根", "先别急，咱们只摆一个正方形，试试看。把格数换成一，四加三乘一，算出来是七根。"], "a2": ["extra", "多出来的 3 根，能放在哪儿？", "1 格只用 4 根", "你看，四根小棒，已经围好一格了。把多出来的三根接上去，咦，怎么变成两格了呢？"], "b1": ["two", "两格真的要 8 根吗？", "4 × 2 = 8 根？", "如果每一格都用四根，两格就得用八根。我们把这两个正方形拼起来，看看会发生什么。"], "b2": ["shared", "中间这条边，两格共用", "4 + 4 − 1 = 7 根", "你发现了吗？中间有两根小棒叠在一起。抽走一根，两个格子还是完整的。这条边，只要数一次。"], "c1": ["missing", "第一格也能只用 3 根吗？", "3 × 1 = 3 根？", "每格都只用三根，行不行呢？先摆第一格试试看。还缺哪条边？"], "c2": ["close", "第一格没有邻居", "3 + 1 = 4 根", "第一格的左边，没有邻居，也就没有边可以借。补上这一根，正好围成一个正方形。"], "s1": ["first", "一格一格地数", "1 格用 4 根", "我们先把第一格摆好。四条边，用了四根小棒。到这儿，还没接上新的格子呢。"], "s2": ["common", "第二格为什么只添 3 根？", "4 + 3 = 7 根", "看看第二格。左边这条边，第一格已经有了。再添上面、右边和下面这三根，就够了。"], "s3": ["build", "盯住每一次添加", "3 格，只添了 2 次", "从一格到两格，添了一次。从两格到三格，又添了一次。你看，摆了三格，只添了两次。"], "s4": ["rule", "格数减 1，才是添加的次数", "4 + 3 × (n − 1) = 3n + 1", "开头的四根，已经摆好了第一格。所以，添的次数要比格数少一。每添一格，再用三根小棒。"], "s5": ["verify", "拿原题的 8 格验一验", "4 + 3 × 7 = 25 根", "用八格来验一验吧。第一格用了四根，后面还有七格，每格添三根。一共二十五根，正好对上了。"], "d1": ["zero", "只看两个端点，会漏掉谁？", "把小球放在 0", "如果只选两个端点，会不会漏掉什么呢？我们试试两个端点之间的零。看看它离两头各有多远。"], "d2": ["parts", "中间的 0 也符合", "4 + 1 = 5 格", "往左四格，往右一格，加起来也是五格。原来，除了两个端点，中间的点也可以。"], "e1": ["toA", "小球能不能停在端点？", "从 0 移到 −4", "如果你觉得不能选端点，咱们就试试看。把小球移到负四，它离左边的端点还有多远呢？"], "e2": ["edge", "距离是 0，也能相加", "0 + 5 = 5 格", "小球正好停在左边的端点，距离就是零。到右边还有五格。零加五还是五，所以左边的端点也能选。"], "f1": ["out", "再向左移 1 格", "−4 → −5", "把小球从负四，再往左挪一格，停在负五。这时候，两段距离加起来，还是五格吗？"], "f2": ["twice", "这 1 格两条路都要走", "1 + 6 = 7 格", "到左边的端点，走一格。到右边呢？刚才那一格还得再走一遍，再走五格。多出来的这一格，算了两次。"], "n1": ["base", "先看两端相距多远", "1 − (−4) = 5 格", "咱们先看数轴。从负四走到一，正好要走五格。接下来，把小球放在这两个端点之间。"], "n2": ["balance", "一边多 1 格，另一边就少 1 格", "两段拼起来，始终是 5 格", "让小球往右走一格。它离左边的端点远了一格，离右边的端点呢，正好近了一格。两段拼起来，还是一样长。"], "n3": ["edges", "两头也都要算进去", "0 + 5 = 5 + 0 = 5", "停在左边，是零加五。停在右边，是五加零。你看，两个端点都可以选。"], "n4": ["range", "把所有能停的位置连起来", "−4 ≤ x ≤ 1", "中间的每一个点都可以，两头也可以。我们把这一整段涂亮。别忘了，两个端点都要画成实心点。"], "ask1": ["", "", "", "先想一想。刚摆好第一格，还没接第二格。这时候，你又添过几次小棒呢？"], "ask2": ["", "", "", "想一想。小球在两个端点之间，向右走一格。两段距离的和，变了几格呢？"], "no1": ["", "", "", "刚才的四根，已经围好了第一格。再看旁边，第二格还没开始摆，所以，一次也没添。"], "no2": ["", "", "", "往右走一格，一段多了一格，另一段少了一格。正好抵消，两段距离的和没有变。"]},voices={
 "a1": "audio/a1.mp3",
 "a2": "audio/a2.mp3",
 "b1": "audio/b1.mp3",
 "b2": "audio/b2.mp3",
 "c1": "audio/c1.mp3",
 "c2": "audio/c2.mp3",
 "s1": "audio/s1.mp3",
 "s2": "audio/s2.mp3",
 "s3": "audio/s3.mp3",
 "s4": "audio/s4.mp3",
 "s5": "audio/s5.mp3",
 "d1": "audio/d1.mp3",
 "d2": "audio/d2.mp3",
 "e1": "audio/e1.mp3",
 "e2": "audio/e2.mp3",
 "f1": "audio/f1.mp3",
 "f2": "audio/f2.mp3",
 "n1": "audio/n1.mp3",
 "n2": "audio/n2.mp3",
 "n3": "audio/n3.mp3",
 "n4": "audio/n4.mp3",
 "ask1": "audio/ask1.mp3",
 "ask2": "audio/ask2.mp3",
 "no1": "audio/no1.mp3",
 "no2": "audio/no2.mp3",
 "m1_0": "audio/m1_0.mp3",
 "m1_1": "audio/m1_1.mp3",
 "m1_2": "audio/m1_2.mp3",
 "m1_3": "audio/m1_3.mp3",
 "m6_0": "audio/m6_0.mp3",
 "m6_1": "audio/m6_1.mp3",
 "m6_2": "audio/m6_2.mp3",
 "m6_3": "audio/m6_3.mp3",
 "m10_0": "audio/m10_0.mp3",
 "m10_1": "audio/m10_1.mp3?v=a3d97670ba3",
 "m10_2": "audio/m10_2.mp3",
 "m10_3": "audio/m10_3.mp3?v=65adff2ebfb",
 "m12_0": "audio/m12_0.mp3",
 "m12_1": "audio/m12_1.mp3",
 "m12_2": "audio/m12_2.mp3",
 "m12_3": "audio/m12_3.mp3",
 "m15_0": "audio/m15_0.mp3",
 "m15_1": "audio/m15_1.mp3",
 "m15_2": "audio/m15_2.mp3",
 "m15_3": "audio/m15_3.mp3?v=c2ecd007a06",
 "m16_0": "audio/m16_0.mp3?v=867bcc1b5a3",
 "m16_1": "audio/m16_1.mp3?v=c238e683fb4",
 "m16_2": "audio/m16_2.mp3?v=9482d06c6e2",
 "m16_3": "audio/m16_3.mp3?v=26f227a8355",
 "m21_0": "audio/m21_0.mp3",
 "m21_1": "audio/m21_1.mp3",
 "m21_2": "audio/m21_2.mp3?v=19e7e188de1",
 "m21_3": "audio/m21_3.mp3",
 "m24_0": "audio/m24_0.mp3",
 "m24_1": "audio/m24_1.mp3",
 "m24_2": "audio/m24_2.mp3",
 "m24_3": "audio/m24_3.mp3",
 "m25_0": "audio/m25_0.mp3",
 "m25_1": "audio/m25_1.mp3",
 "m25_2": "audio/m25_2.mp3",
 "m25_3": "audio/m25_3.mp3",
 "m26_0": "audio/m26_0.mp3",
 "m26_1": "audio/m26_1.mp3",
 "m26_2": "audio/m26_2.mp3",
 "m26_3": "audio/m26_3.mp3",
 "m27_0": "audio/m27_0.mp3",
 "m27_1": "audio/m27_1.mp3",
 "m27_2": "audio/m27_2.mp3",
 "m27_3": "audio/m27_3.mp3",
 "g1": "audio/g1.mp3",
 "g6": "audio/g6.mp3",
 "g10": "audio/g10.mp3",
 "g12": "audio/g12.mp3",
 "g15": "audio/g15.mp3",
 "g16": "audio/g16.mp3",
 "g17": "audio/g17.mp3",
 "g18": "audio/g18.mp3",
 "g21": "audio/g21.mp3",
 "g24": "audio/g24.mp3",
 "g25": "audio/g25.mp3",
 "g26": "audio/g26.mp3",
 "g27": "audio/g27.mp3",
 "t17": "audio/t17.mp3",
 "t18": "audio/t18.mp3",
 "t6": "audio/t6.mp3",
 "t24": "audio/t24.mp3",
 "t21": "audio/t21.mp3",
 "t12": "audio/t12.mp3",
 "t15": "audio/t15.mp3",
 "t16": "audio/t16.mp3?v=cd71a61a9d4",
 "t10": "audio/t10.mp3?v=8c73a2a5393",
 "t25": "audio/t25.mp3",
 "t26": "audio/t26.mp3",
 "t1": "audio/t1.mp3",
 "t27": "audio/t27.mp3",
 "h1": "audio/h1.mp3",
 "h6": "audio/h6.mp3",
 "h10": "audio/h10.mp3",
 "h12": "audio/h12.mp3",
 "h15": "audio/h15.mp3",
 "h16": "audio/h16.mp3",
 "h21": "audio/h21.mp3?v=7017e43b294",
 "h25": "audio/h25.mp3",
 "h26": "audio/h26.mp3",
 "h27": "audio/h27.mp3"
}, histories=state.thinking ||= {};
const ideas=[
 [['4 + 3n','a1 a2 s2 s3 s4 s5','核对有没有把第一格也算成一次添加'],['4n','b1 b2 s3 s4 s5','两格共用的边只数一次'],['3n','c1 c2 s2 s3 s4 s5','第一格没有邻边可借'],['4 + 3(n − 1)','s1 s2 s3 s4 s5','解释为什么少加一次'],['记不清','s1 s2 s3 s4 s5','从第一格开始数'],['我有别的想法','s1 s2 s3 s4 s5','用一个、两个分别检验']],
 [['只有 −4 和 1','d1 d2 n2 n3 f1 f2 n4','检查有没有漏掉中间的点'],['只选中间，不含两端','e1 e2 n2 n3 f1 f2 n4','距离为零时也可以相加'],['外面也可以','f1 f2 n2 n3 n4','找出两条路重叠的部分'],['从 −4 到 1，含两端','n1 n2 n3 f1 f2 n4','说明为何区间内不变，区间外变长'],['记不清','n1 n2 n3 f1 f2 n4','先试一个中间点'],['我有别的想法','n1 n2 n3 f1 f2 n4','用端点、区间内外各一点检验']]
];
let track=[],pick=-1,inGate=false,frame=0,gateSeen=false,preAudio=null;
function seq(i){return ideas[current][i][1].split(' ')}
const T=(x,y,txt,c='#143f3e',s=19,w=600)=>sheetMath.svg(x,y,txt,c,s,w);
const clip01=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=clip01(x);return x*x*(3-2*x)},ramp=(t,a,b)=>smooth((t-a)/(b-a));
function seg(x,y,X,Y,col,width=3,other=''){return `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${col}" stroke-linecap="round" stroke-width="${width}" ${other}/>`}
const ink='#16373d',green='#067467',amber='#c05c1f',red='#b44226',grey='#486364',och='#9c441e';
function rod(x,y,length,vertical=false,col=green,opacity=1,w=12){
 return `<g transform="translate(${x} ${y}) rotate(${vertical?90:0})" opacity="${opacity}"><rect x="1" y="${-w/2+2.5}" width="${length-2}" height="${w}" fill="#28443e" opacity=".19" rx="${w/2}"/><rect x="1" y="${-w/2}" width="${length-2}" height="${w}" fill="${col}" rx="${w/2}"/><rect x="4" y="${1.5-w/2}" width="${length-8}" height="${w*.22}" fill="#fff" opacity=".33" rx="2"/></g>`
}
function square(x,y,u,first,col,progress=1,w=12){
 let g=first?rod(x,y,u,true,col,1,w):'';
 [[x,y,false],[x+u,y,true],[x,y+u,false]].forEach(([a,b,d],j)=>{
  let p=smooth(3*progress-j);g+=rod(a,b-16*(1-p),u,d,col,p,w)
 });return g;
}
function sticks(k,t){
 const sq=(x,y,u=110)=>square(x,y,u,true,green);
 const out=(raw)=>`<svg viewBox="0 0 480 241" class="stage" role="img" aria-label="${clips[k]?.[1]||'摆正方形'}">${raw}</svg>`;
 let g='',u=110,y=61;
 if(k==='cover'){
  for(let j=0;j<3;j++){g+=square(75+110*j,y,u,!j,j?amber:green)+T(130+110*j,128,j+1,j?och:green,24)}
  return out(g+T(130,33,'4 根',green)+T(295,33,'每次添几根？',och)+T(240,220,'先想一想，你会怎样列式？',grey,18,500))
 }
 if(k==='a1'||k==='a2'){
  const join=k==='a1'?0:ramp(t,.39,.78),x=83+47*join,extra=x+u+83*(1-join);
  g+=sq(x,y)+T(x+55,36,'要摆 1 格',green);
  const p=k==='a1'?ramp(t,.38,.78):1;
  g+=square(extra,y,u,false,red,p);
  if(p>.3)g+=T(extra+55,36,join>.74?'变成 2 格':'多算 3 根',red);
  if(join<.92)g+=T(x+u+(extra-x-u)/2,125,'+',red,27);
  return out(g+T(240,221,join>.74?'接上这 3 根，就多了一格':'这 4 根已经围好了第一格',ink,19))
 }
 if(k==='b1'||k==='b2'){
  let a=k==='b1'?ramp(t,.55,.95):1,d=k==='b1'?0:ramp(t,.45,.8),x=85+45*a,r=285-45*a;
  g+=sq(x,y)+square(r,y,u,false,amber);
  g+=rod(r+(1-d)*7,y-58*d,u,true,red,1-d);
  if(a>.85)g+=T(240,33,d>.75?'两格共用 1 根':'这条边数了两次',d>.75?green:red);
  return out(g+T(240,221,d>.75?'4 + 3 = 7 根':a>.85?'中间叠了两根':'先各摆一格，每格 4 根',ink))
 }
 if(k==='c1'||k==='c2'){
  const a=k==='c1'?0:ramp(t,.35,.7);
  g+=square(185,y,u,false,amber)+seg(185,y,185,y+u,red,3,'stroke-dasharray="5 6"')+rod(125+60*a,y,u,true,green,a);
  return out(g+T(240,34,a>.95?'补上第 4 根':'少了左边这根',a>.95?green:red)+T(240,220,a>.95?'第一格要先用 4 根':'三个边，围不成一格'))
 }
 if(k==='s5'){
   for(let i=0;i<8;i++){let x=32+i*52,p=i?ramp(t,.26+.065*i,.35+.065*i):1;
     g+=square(x,92,52,!i,i?amber:green,p,8);
     if(p>.6)g+=T(x+26,125,i+1,i?och:green,18);
   }
   return out(g+T(58,63,'4 根',green)+T(266,63,'7 组，每组 3 根',och)+T(240,204,'第一格 + 后面的七格'))
 }
 if(k==='s1')return out(sq(185,y)+T(240,36,'4 根',green)+T(240,218,'1 格，添了 0 次'))
 if(k==='s2'){
  g+=sq(130,y)+square(240,y,u,false,amber,ramp(t,.32,.86));
  return out(g+T(240,35,'这条边已经有了',green)+seg(240,42,240,54,green,2.5)+T(240,219,'2 格，添了 1 次'))
 }
 let count=1;
 for(let j=0;j<3;j++){
   const x=75+j*110,a=j===0||k==='s4'?1:ramp(t,j===1?.07:.45,j===1?.34:.74);
   g+=square(x,y,u,!j,j?amber:green,a);
   if(a>.8){count=j+1;g+=T(x+55,35,j?'第 '+j+' 次':'起点',j?och:green,19)+T(x+55,124,j?'+3':'4',j?och:green,24)}
 }
 if(k==='s4')g+=seg(186,192,405,192,amber,2)+T(296,223,'剩下 n − 1 格',och)+T(130,223,'第一格',green);
 else g+=T(240,222,count+' 格，添了 '+(count-1)+' 次');
 return out(g)
}
function numberline(k,t,man=null){
 const X=v=>240+(v+1)*41, A=X(-4),B=X(1),view=man!==null;
 let p=0,s=1,U=1,V=1,total='',include=false;
 if(view||k==='cover'){p=view?man:0;total=view?'你选的位置是 '+p:'小球可以停在哪里？'}
 if(k==='n1'){U=0;V=0;total='两个端点相距 5 格'}
 if(k==='d1'){p=-4+4*ramp(t,.2,.85);U=V=0;total='试试中间的 0'}
 if(k==='d2'){U=ramp(t,.03,.26);V=ramp(t,.28,.5);total='0 是线段中间的一个点'}
 if(k==='e1'){p=-4*ramp(t,.12,.74);total='一直走到左端点'}
 if(k==='e2'){p=-4;total='重合时，距离就是 0'}
 if(k==='f1'){p=-4-ramp(t,.16,.72);total='比左端点再往左 1 格'}
 if(k==='f2'){p=-5;U=ramp(t,0,.15);V=ramp(t,.19,.58);total='多出的这 1 格，走了两遍'}
 if(k==='n2'){p=-3+ramp(t,.04,.27)+ramp(t,.32,.58)+ramp(t,.63,.87);total='左边变长多少，右边就变短多少'}
 if(k==='n3'){p=-4+5*ramp(t,.4,.66);total='两头都可以停'}
 if(k==='n4'){p=1;U=V=0;total='实心点表示端点也算';include=true}
 const P=X(p), num=v=>String(+v.toFixed(1)).replace('-','−');let g='';
 for(let i=-6;i<=4;i++){g+=seg(X(i),147,X(i),138,grey,2)+T(X(i),174,num(i),ink,16,500)}
 g+=seg(17,147,463,147,ink,2)+ '<path d="M469 147l-11-5v10Z" fill="#153440"/>';
 if(include||k==='n1'){
  const l=include?ramp(t,.02,.6):1;
  g+=seg(A,147,A+(B-A)*l,147,green,7)+T(219,62,include?'每一个点都符合':'5 格',green,22)+seg(A,87,A+(B-A)*l,87,green,3)+seg(A,82,A,96,green)+seg(A+(B-A)*l,82,A+(B-A)*l,96,green);
 }
 const outside=P<A-1||P>B+1;
 if(outside&&(view||k==='f2')){let q=P<A?A:B;g+=`<rect x="${Math.min(P,q)-3}" y="41" width="${Math.abs(P-q)+6}" height="107" rx="5" fill="#f7b534" opacity=".27"/>`}
 if(U>0){
 g+=seg(A,147,A,106,green,2)+seg(A,106,A+(P-A)*U,106,green,5);
 if(U>.7)g+=T((A+P)/2,92,num(Math.abs(p+4))+' 格',green,18)}
 if(V>0){
 g+=seg(B,147,B,53,amber,2)+seg(B,53,B+(P-B)*V,53,amber,5);
 if(V>.7)g+=T((B+P)/2,37,num(Math.abs(p-1))+' 格',och,18)}
 if((k==='f2'||view)&&outside){
  const q=P<A?A:B;
  const hi=k==='f2'?ramp(t,.53,.84):1;
  g+=seg(P,53,P+(q-P)*hi,53,red,7)+seg(P,106,P+(q-P)*hi,106,red,7);
 }
 for(const [v,name] of [[-4,'A'],[1,'B']]){g+=T(X(v),195,name,green,17)+`<circle cx="${X(v)}" cy="147" r="6" fill="${green}"/>`}
 if(!include&&k!=='n1'){
 g+=seg(P,50,P,147,ink,1.5,'stroke-dasharray="4 4"')+`<circle cx="${P}" cy="147" r="10" fill="#153440" stroke="#fff" stroke-width="2.5"/><circle cx="${P-2.7}" cy="144" r="2.9" fill="#b2dce1"/>`}
 return `<svg class="stage axis-stage" role="img" aria-label="${total}" viewBox="0 0 480 241">${g}${T(240,227,total,ink,18)}</svg>`;
}
function graphFrame(k,t,topic){return topic?numberline(k,t):sticks(k,t)}


const variants=[
 {head:'摆 6 个正方形，先摆好第一格以后呢？',labs:['又添了几次','一共几根'],ans:[5,19],reason:'第一格已经用了 4 根，后面只剩 5 格。每格共用一条边，所以再添 5 次，每次 3 根。',say:'为什么添 5 次，而不是 6 次？',hint:'先画 6 个格子，划掉已经摆好的第一个。再数剩下的格子。',err:'每添一格只用 3 根，别忘了最开始的 4 根。'},
 {head:'如果距离之和改成 9 格，小球能停在哪两个位置？',labs:['左边的数','右边的数'],ans:[-6,3],reason:'原来两端相距 5 格，多出来的 4 格是同一段路走了两遍，每边只需向外多走 2 格。−4 − 2 = −6，1 + 2 = 3。',say:'为什么多出的 4 格要分成两份？',hint:'两端相距 5 格，现在多出 4 格。到两个端点都要经过超出线段的这一段，它到底有多长？',err:'用两个数分别检验。想想右边的位置和左边的位置，应该各自离最近的端点多远。'}
];
function diagnosis(){
 const h=histories[current];
 return `<div class="sheet"><div class="board chooseboard"><div class="boardtop"><b>${ico('film')}原卷第 ${17+current} 题</b><span>先想一想</span></div>${graphFrame('cover',1,current)}</div>
 <section class="pickbox"><h2>你现在是怎么想的？</h2><p class="sub">选最接近你想法的一项，听听为什么。记不清也没关系。</p>
 <div class="ideas">${ideas[current].slice(0,4).map(([s],i)=>btn('think'+i,'<span>'+('ABCD'[i])+'</span>'+s,'idea')).join('')}</div>
 <div class="spread row wrap">${btn('think4',ico('play')+'记不清，从头讲','flat')}${btn('think5','我有别的想法','flat')}</div>
 <div id="ownway"></div>${h?.last!=null?'<div class="lastpick">上次选了「'+ideas[current][h.last][0]+'」'+btn('replay','再听一遍','flat')+'</div>':''}</section></div>`
}
function choose(i,own=''){
 stop();pick=i;track=seq(i);step=0;inGate=false;gateSeen=false;
 let h=histories[current] ||= {choices:[],checks:[],tries:[]};
 h.choices.push({id:i,own,at:Date.now()});h.last=i;save();
 openLesson(true)
}
function openLesson(run=false){
 const el=$('learnbody');if(!el)return;
 sheetMath.set(el,`<div class="sheet teaching"><div class="reasonline"><span>你选的想法　<b>${ideas[current][pick][0]}</b></span>${btn('repick','换个想法','flat')}</div>
 <div class="board"><div class="boardtop"><b id="frameTitle"></b><span id="which"></span></div><div id="graph" class="${current?'canmove':''}"></div><div class="equation math" id="eq"></div>
 ${current?'<div class="lab"><button id="minus" data-act="left" aria-label="小球左移一格">−</button><input id="slider" type="range" min="-6" max="4" step="1" aria-label="小球位置"><button id="plus" data-act="right" aria-label="小球右移一格">+</button></div>':''}</div>
 <div class="vis"><p class="caption" id="caption" aria-live="polite"></p>
 <div class="controls"><button class="btn primary" id="play" data-act="play"></button>
 <button class="round" data-act="before" id="before" aria-label="上一步">${ico('prev')}</button>
 <div class="track">${track.map((k,i)=>`<button data-act="jump${i}" aria-label="第${i+1}步，${clips[k][1]}" title="${clips[k][1]}"></button>`).join('')}</div>
 <button class="round" data-act="after" id="after" aria-label="下一步">${ico('next')}</button><button class="round" id="mute" data-act="sound"></button></div><div role="status" id="avmsg" class="warn small"></div></div>
 <div id="breakpoint"></div><div id="explainzone"></div></div>`);
 if(run){speak();if(!onDesk()&&el.getBoundingClientRect().top>170)el.scrollIntoView({block:'start'})}else{draw();activeBtn()}
}
function controls(){
 if(!$('which'))return;
 $('which').textContent=(step+1)+' / '+track.length;
 $('before').disabled=step===0;$('after').disabled=step===track.length-1;
 document.querySelectorAll('.track button').forEach((b,i)=>b.className=i===step?'now':i<step?'past':'');
}
function draw(){
 let k=track[step],d=clips[k];if(!$('graph'))return;
 $('frameTitle').textContent=d[1];$('graph').innerHTML=graphFrame(k,1,current);
 sheetMath.put($('eq'),d[2]);sheetMath.put($('caption'),d[3],true);
 if(current){pt=({e1:-4,e2:-4,f1:-5,f2:-5,n3:1,n4:1})[k]??0;setSlider()}
 controls();
 $('explainzone').innerHTML=step===track.length-1?deskPractice():`<div class="lessoncta"><span class="sub">听完后，用自己的话讲给家长听。</span>${btn('testnow','我来试一试 '+ico('arrow'),'flat')}</div>`
}
function setSlider(){if($('slider')){$('slider').value=pt;$('minus').disabled=pt<=-6;$('plus').disabled=pt>=4}}
function activeBtn(){
 if(!$('play'))return;
 $('play').innerHTML=ico(playing?'pause':'play')+(playing?'暂停讲解':inGate?'继续讲解':player?.ended?'从头播放':player?'继续播放':'播放讲解');
 $('mute').innerHTML=ico(muted?'mute':'sound');
 $('mute').setAttribute('aria-label',muted?'开启声音':'关闭声音');$('mute').title=muted?'开启声音':'关闭声音';
}
function stop(clear=true){pass++;cancelAnimationFrame(frame);if(player)player.pause();if(preAudio){preAudio.pause();preAudio=null}playing=false;if(clear)player=null;activeBtn()}
function shortVoice(k){
 paperReader.pause();
 if(preAudio)preAudio.pause();if(muted)return;
 preAudio=new Audio(voices[k]);preAudio.playbackRate=deskSpeed;preAudio.play().catch(()=>{})
}
function animateLearn(id){
 const k=track[step],el=$('graph');if(!el)return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.innerHTML=graphFrame(k,1,current);return}
 let last=-1;
 function tick(){
   if(pass!==id||!player||!playing)return;
   let u=player.duration?player.currentTime/player.duration:0;
   if(u-last>=.034||last<0||u>=.99){
    el.innerHTML=graphFrame(k,u,current);last=u;
    if(current){const ball=el.querySelector('circle[r="10"]');if(ball){pt=Math.round((Number(ball.getAttribute('cx'))-240)/41-1);setSlider()}}
   }
   frame=requestAnimationFrame(tick)
 }
 tick()
}
function interactivePause(){
 inGate=true;gateSeen=true;playing=false;player=null;activeBtn();
 const q=current?'小球在两端之间向右移 1 格。两段距离的和改变了几格？':'第一格刚摆好，还没接第二格。到这一步，又添过几次 3 根？';
 $('breakpoint').innerHTML=`<div class="trybox"><span class="tag">停一下，想一想</span><h3>${q}</h3><div class="row wrap">${[0,1,2].map(i=>btn('checkpoint'+i,i+(current?' 格':' 次'))).join('')}</div><div id="checknote" role="status"></div></div>`;
 $('explainzone').innerHTML='';shortVoice('ask'+(current+1));
 $('breakpoint').scrollIntoView({block:'nearest'})
}
function check(v){
 const h=histories[current];h.checks.push(v);save();
 if(preAudio)preAudio.pause();
 const good=v===0;
 const msg=current?'一边多 1 格，另一边少 1 格，合起来没有变化。':'第一格是起点。接上第二格，才是第一次添 3 根。';
 if(!good)shortVoice('no'+(current+1));
 $('checknote').innerHTML=`<div class="feedback ${good?'':'help'}"><strong>${good?'想对了！':'再看看这一步。'}</strong>${msg}<div>${btn('continue','接着看 '+ico('arrow'),'primary')} ${btn('backtwo','再演一次','flat')}</div></div>`;
 $('checknote').scrollIntoView({block:'nearest'})
}
function speak(){
 paperReader.pause();
 if(playing){stop(false);return}
 if(inGate){jump(step+1,true);return}
 if(!player||player.ended){
  if(player?.ended){step=0;gateSeen=false}
  player=new Audio(voices[track[step]]);draw()
 }
 const id=++pass;playing=true;player.muted=muted;player.playbackRate=deskSpeed;activeBtn();animateLearn(id);
 player.onended=()=>{if(pass!==id)return;cancelAnimationFrame(frame);$('graph').innerHTML=graphFrame(track[step],1,current);
  if(step===1&&!gateSeen){interactivePause();return}
  if(step<track.length-1){step++;player=null;playing=false;speak()}else{playing=false;activeBtn();$('explainzone').scrollIntoView({block:'nearest'})}
 };
 player.play().catch(()=>{if(pass===id){stop();draw();$('avmsg').textContent='未能播放声音，可以用左右箭头逐步看图和字幕。'}})
}
function jump(s,run=playing){
 stop();inGate=false;$('breakpoint').innerHTML='';step=Math.max(0,Math.min(track.length-1,s));if(run)speak();else{draw();activeBtn()}
}
function move(p){
 stop();inGate=false;$('breakpoint').innerHTML='';pt=Math.max(-6,Math.min(4,p));setSlider();
 $('graph').innerHTML=numberline('free',1,pt);$('frameTitle').textContent='自己试一试';$('which').textContent='自由探索';
 $('eq').textContent=Math.abs(pt+4)+' + '+Math.abs(1-pt)+' = '+(Math.abs(pt+4)+Math.abs(1-pt))+' 格';
 $('caption').textContent=pt< -4||pt>1?'看重叠的那一段，去两个端点的路都要经过它。':pt===1||pt===-4?'一段为 0，另一段是 5，端点也满足条件。':'左边多多少，右边就少多少。两段合起来正好是 5。';
 $('explainzone').innerHTML=step===track.length-1?deskPractice():btn('testnow','我来试一试 '+ico('arrow'),'flat');
}
function deskPractice(){
 return onDesk()?`<details class="dc-practice"><summary>我来试一试</summary>${explain()}</details>`:explain()
}
function explain(){
 const v=variants[current],h=histories[current],prev=h.tries.at(-1);
 const success=prev&&prev[0]===v.ans[0]&&prev[1]===v.ans[1];
 return `<section class="trybox"><span class="tag">不看选项，自己算</span><h3>${v.head}</h3>
 <form id="verify"><div class="pair">${v.labs.map((n,j)=>`<label>${n}<input type="text" maxlength="8" autocomplete="off" name="p${j}" value="${esc(prev?.[j])}" required></label>`).join('')}</div>
 <div class="row wrap">${success?'':'<button class="btn primary">检查我的答案</button>'}${btn('exhint','给个提示','flat')}</div><div role="status" id="numfeed"></div></form>
 <div id="reflections">${success?reasonPanel():''}</div><div class="lessoncta"><span class="small">换一道题，还能用同一个方法吗？</span>${go('train/'+(17+current),'换一道题 '+ico('arrow'))}</div></section>`
}
function reasonPanel(){
 const v=variants[current],h=histories[current];return `<div class="feedback"><b>数字对了，再讲一讲理由。</b> <p>${v.say}</p></div>
 <details class="whykey" ${h.review?'open':''}><summary>讲完了，和家长一起核对理由</summary><p>${v.reason}</p>
 <div class="small">请家长按实际表现记录</div><div class="row wrap">${['独立讲清','提醒后讲清','还需要再讲'].map((r,i)=>btn('review'+i,r,h.review===r?'primary':'')).join('')}</div></details><p id="proof" class="small">${h.review?'家长记录 · '+h.review:'结果正确，解释待核对。'}</p>`
}
app.addEventListener('input',e=>{
 if(e.target.closest('#verify')){const f=$('verify');if(!f.querySelector('button.primary')){f.querySelector('.row').insertAdjacentHTML('afterbegin','<button class="btn primary">检查我的答案</button>')}
 $('reflections').innerHTML='';$('numfeed').innerHTML=''}
});
function verify(f){
 const v=variants[current],h=histories[current],vals=[f.p0.value,f.p1.value].map(s=>s.trim().replaceAll('−','-').normalize('NFKC'));
 if(vals.some(x=>!/^[-+]?\d+$/.test(x))){$('numfeed').textContent='请在两个空里分别填整数，负数要带负号。';return}
 const ns=vals.map(Number);h.tries.push(ns);h.review='';save();
 let feedback='';
 if(ns.some((n,i)=>n!==v.ans[i])){
  if(current){
    if(ns[0]===3&&ns[1]===-6)feedback='这两个数都找到了。请把较小的填在左边。';
    else{const n=ns[0]===-6?ns[1]:ns[0];
     feedback='用 '+n+' 试一试。到两端分别是 '+Math.abs(n+4)+' 和 '+Math.abs(n-1)+' 格，和是 '+(Math.abs(n+4)+Math.abs(n-1))+' 格。'+(Math.abs(n+4)+Math.abs(n-1)===9?v.err:v.hint)}
  }else feedback=ns[0]===6?'你把 6 格都当成后来添的了。第一格已经摆好，先从 6 里去掉它。':ns[0]!==5?v.hint:'添加次数对了。'+v.err;
 }
 $('numfeed').innerHTML=feedback?'<div class="feedback help">'+feedback+'</div>':'';
 $('reflections').innerHTML=feedback?'':reasonPanel();($('reflections').firstElementChild||$('numfeed')).scrollIntoView({block:'nearest'})
}
function parentProof(i){
 const h=histories[i];if(!h?.choices?.length)return '';
 const first=h.choices[0],t=h.tries.at(-1),v=variants[i];
 let stateText=t?(t.every((x,j)=>x===v.ans[j])?'数字正确，'+(h.review?'家长确认「' +esc(h.review)+'」':'解释待核对'):'答案还需再想一想'):'还未提交填空';
 return `<div class="note"><b>首次听课前的想法</b><p>${esc(first.own||ideas[i][first.id][0])}。${ideas[i][first.id][2]}。</p><p>这是本次回忆，不代表考试原答。</p>
 ${h.checks.length?'<p>中途提问首次回答 '+esc(h.checks[0])+(i?' 格':' 次')+'，'+(h.checks[0]?'需要再理解这一步。':'回答正确。')+'</p>':''}
 <p>课后填空　${stateText}${h.help?'（查看过提示）':''}</p></div>`
}
function teachAction(a){
 if(a==='think5'){$('ownway').innerHTML='<form id="customidea"><label>把自己的想法写在这里<input maxlength="100" required name="thought" placeholder="输入算式或一句话"></label><button class="btn primary">保存想法，听原理</button></form>';document.querySelector('#customidea input').focus()}
 else if(a.startsWith('think'))choose(+a.at(-1));
 else if(a==='replay'){pick=histories[current].last;step=0;track=seq(pick);inGate=false;gateSeen=false;openLesson(true)}
 else if(a==='repick'){stop();pick=-1;step=0;inGate=false;if(onDesk()){startDeskVoice(true);return true}learn();$('learnbody').scrollIntoView({block:'start'})}
 else if(a.startsWith('checkpoint'))check(+a.at(-1));
 else if(a==='continue')jump(step+1,true);
 else if(a==='backtwo'){gateSeen=false;jump(0,true)}
 else if(a==='testnow'){jump(track.length-1,false);
 const practice=$('explainzone').querySelector('.dc-practice');
 if(practice){practice.open=true;practice.querySelector('summary').focus({preventScroll:true})}
 $('explainzone').scrollIntoView({block:'nearest'})}
 else if(a==='exhint'){histories[current].help=true;save();$('numfeed').innerHTML='<div class="feedback help">'+variants[current].hint+'</div>'}
 else if(a.startsWith('review')){histories[current].review=['独立讲清','提醒后讲清','还需要再讲'][+a.at(-1)];save();$('reflections').innerHTML=reasonPanel();$('proof').scrollIntoView({block:'nearest'})}
 else return false;
 return true;
}



let drag=false;
function positionOnAxis(ev){
 const chart=document.querySelector('.axis-stage');if(!chart)return;
 const coords=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(chart.getScreenCTM().inverse());
 move(Math.round((coords.x-240)/41)-1)
}
app.addEventListener('pointerdown',e=>{if(e.target.closest('#graph.canmove')){drag=true;app.setPointerCapture(e.pointerId);positionOnAxis(e)}});
app.addEventListener('pointermove',e=>{if(drag)positionOnAxis(e)});
app.addEventListener('lostpointercapture',()=>drag=false);
app.addEventListener('input',e=>{if(e.target.id==='slider')move(+e.target.value)});

function board(id,s,t) {
  const mint='#c4ebdc',peach='#ffe1bc',line='#9fbdb3',soft='#fafff9',hot='#e6823d';
  const phase=(a=0.10,b=0.83)=>ramp(t,a,b),f=phase(),later=phase(.58,.94);
  const xy=(x,y)=>x+','+y;
  const box=(x,y,w,h,fill=soft,stroke='none',r=7,width=2,extra='')=>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
  const dot=(x,y,r=7,c=green,stroke='none',w=2)=>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const poly=(points,c,stroke='none',w=2)=>`<polygon points="${points}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const fade=(a,g)=>`<g opacity="${a}">${g}</g>`;
  const chip=(x,y,w,msg,c=green,bg=mint,size=19)=>box(x-w/2,y-18,w,36,bg,c,10,1.5)+T(x,y+6,msg,c,size);
  const arrow=(x,X,y,c,w=4)=>{
    let a=Math.sign(X-x),d=Math.min(10,Math.abs(X-x)*.45);
    return d<1?'':seg(x,y,X-a*d,y,c,w)+poly([xy(X,y),xy(X-a*d,y-d*.64),xy(X-a*d,y+d*.64)].join(' '),c);
  };
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const dash='stroke-dasharray="5 6"';
  const tick=(x,y,p,c=green)=>`<path d="M${x-9} ${y}l7 7 13 -15" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-p}"/>`;
  const axis=(x0,x1,y,j0,j1,unit)=>arrow(x0-18,x1+20,y,ink,2.5)+repeat(j1-j0+1,i=>{
    const x=x0+unit*i;
    return seg(x,y-6,x,y+5,ink,2)+T(x,y+29,String(i+j0).replace('-','−'),ink,17);
  });
  const note=(str,c=ink)=>T(240,216,str,c,19);
  let g='',label='';
  switch(+id){
    case 1:{
      label=['三个点也能表示一个数','代入数值后，三个式子各有一个值','等号两边分别是一个代数式','两边的色块顺序不同，总长度相等'][s];
      if(s<=1){
        const vals=['3','x(x+1)','y/2'],examples=['3','x = 2','y = 8'],totals=[3,6,4];
        for(let i=0;i<(s?3:1);i++){
          const x=s?91+i*149:240,n=totals[i];
          g+=chip(x,43,s?122:140,vals[i],i?green:och,i?mint:peach,24);
          if(s)g+=T(x,94,i?examples[i]:'已知数值',grey,17);
          g+=repeat(n,j=>{
            const a=phase(.05+j*.09,.33+j*.09);
            return dot(x+(j-(n-1)/2)*(s?19:52),(s?136:115)-24*(1-a),(s?7.5:17)*a,i?green:amber);
          });
          if(s)g+=fade(later,T(x,181,totals[i],i?green:och,26));
        }
        g+=note(s?'每一个都能表示一个数':'单独一个数，也是代数式',s?green:och);
      }else{
        const gap=s===2?40+12*f:52-12*f;
        for(let i=0;i<2;i++){
          const x=i?240+gap:240-gap-156;
          const part=(a,w,m,c,b)=>box(a,78,w,54,b,c,4)+T(a+w/2,113,m,c,25);
          g+=i?part(x,61,'n',och,peach)+part(x+61,95,'m',green,mint):
            part(x,95,'m',green,mint)+part(x+95,61,'n',och,peach);
          g+=T(x+78,51,i?'n + m':'m + n',ink,23);
          g+=seg(x,147,x+156,147,grey,2)+seg(x,141,x,153,grey,2)+seg(x+156,141,x+156,153,grey,2);
          g+=T(x+78,177,s===2?'一个代数式':'总长相同',grey,17);
        }
        const e=s===2?1-f:f;
        g+=fade(e,seg(222,100,258,100,amber,5)+seg(222,111,258,111,amber,5));
        g+=note(s===2?'把左右两边分开看':'用等号连接，整体就是等式',s===2?green:och);
      }
      break;
    }
    case 6:{
      label=['最后一组有四人，空着两个座位','把两个空位补齐，总数加二','每六个座位分成一组','十六名学生加两个空位，正好三组'][s];
      const n=s===3?3:2;
      const person=(x,y,c)=>dot(x,y-7,6,c)+box(x-11,y+1,22,12,c,'none',5);
      for(let i=0;i<n;i++){
        const last=i===n-1,y=n===3?36+59*i:51+92*i;
        const p=s===2?phase(.02+i*.38,.43+i*.38):1;
        g+=box(105,y-25,332,50,soft,line,12,1.5);
        if(s===2)g+=box(105,y-25,332*p,50,mint,green,12,2);
        g+=T(57,y+6,n===3?'第 '+(i+1)+' 组':last?'少 2 人':'满组',last?och:green,17);
        g+=repeat(6,j=>{
          const x=136+54*j,miss=last&&j>=4;
          if(!miss)return person(x,y,green);
          const p=s===2?1:phase(.15+.27*(j-4),.56+.27*(j-4));
          return box(x-19,y-18,38,36,peach,amber,7,1.6,dash)+
            (s===0?fade(p,T(x,y+7,'?',och,22)):fade(p,T(x,y+8-11*(1-p),'+',och,25)));
        });
      }
      if(n===2)g+=repeat(3,i=>dot(251+20*i,97,3,grey));
      g+=note(['满组有 6 人，少人的这组只有 4 人','绿色是同学，橙色是补上的空位','每框 6 个座位，数一数有几框','6 人 ＋ 6 人 ＋ 4 人，共占 3 组'][s]);
      break;
    }
    case 10:{
      label=['分针转过二十五分钟','一圈六十分钟，橙色占二十五格','每五分钟一组，橙色占十二组中的五组','两整圈再加二十五分钟，合计一百四十五分钟'][s];
      const cx=124,cy=112,R=79;
      const turn=s<2?25*f:s===2?25:145*f;
      const mins=turn%60;
      const pt=(a,r)=>[cx+Math.sin(a*Math.PI/30)*r,cy-Math.cos(a*Math.PI/30)*r];
      g+=dot(cx,cy,R+2,soft,green,3);
      g+=`<path d="M${cx} ${cy}L${cx} ${cy-R}A${R} ${R} 0 ${mins>30?1:0} 1 ${pt(mins,R).join(' ')}Z" fill="${peach}"/>`;
      g+=repeat(60,i=>seg(...pt(i,i%5?73:67),...pt(i,R-1),i%5?line:green,i%5?1.5:3));
      if(s===2)g+=repeat(12,i=>seg(cx,cy,...pt(i*5,R*phase(i*.046,i*.046+.27)),green,1.6));
      g+=seg(cx,cy,...pt(mins,64),amber,4)+dot(cx,cy,6,och);
      g+=T(cx,22,'0',grey,16)+T(cx+97,118,'15',grey,16)+T(cx,216,'30',grey,16)+T(cx-97,118,'45',grey,16);
      if(s===3){
        [60,60,25].forEach((v,i)=>{
          const y=56+i*54,p=Math.max(0,Math.min(v,turn-60*i));
          g+=box(250,y-10,120,21,soft,line,4)+box(250,y-10,p*2,21,i===2?amber:green,'none',4);
          g+=T(419,y+7,Math.round(p)+' 分',i===2?och:green,18);
        });
      }else if(s===0){
        g+=T(348,73,'一圈是 60 分钟',ink,19)+chip(348,121,153,Math.round(mins)+' 分钟',och,peach,24);
        g+=fade(later,T(348,172,'还不到半圈',grey,18));
      }else{
        g+=T(348,45,s===2?'5 分钟一组':'每格 1 分钟',ink,19);
        if(s===1)g+=repeat(60,i=>box(262+(i%10)*17.5,59+15*Math.floor(i/10),14,12,i<Math.round(mins)?peach:soft,i<Math.round(mins)?amber:line,2,1.2));
        if(s===2)g+=repeat(12,i=>box(265+(i%6)*29,78+34*Math.floor(i/6),22,26,i<5?peach:soft,i<5?amber:line,5,2));
        g+=T(348,182,s===2?'5 组 / 共 12 组':Math.round(mins)+' 格 / 共 60 格',och,22);
      }
      break;
    }
    case 12:{
      label=['两个八次方各展开为八个因数','上下两个因数配成一对','每一对相乘都得到负一','相邻的两个负一配成一组，得到四个一'][s];
      for(let i=0;i<8;i++){
        const x=51+54*i,p=phase(.02+i*.072,.28+i*.072);
        if(s<3){
          const dy=s===1?23*p:s===2?23:0;
          if(s>0)g+=fade(s===1?p:1,box(x-23,30,46,110,mint,green,10,1.5));
          const lane=(y,name,c,bg)=>box(x-20,y-18,40,36,bg,'none',7)+T(x,y+7,name,c,18);
          g+=fade(s===0?p:1,lane((s===0?49:31)+dy,'⅛',green,soft)+lane((s===0?122:139)-dy,'−8',och,peach));
          if(s>0)g+=fade(s===1?p:1,T(x,91,'×',ink,18));
          if(s===2)g+=fade(p,T(x,177,'−1',och,21));
        }else{
          const a=phase(.05+Math.floor(i/2)*.13,.44+Math.floor(i/2)*.13);
          if(i%2===0){
            g+=fade(a,box(x-21,41,96,64,peach,amber,11,2)+T(x+27,80,'×',och,19));
            g+=fade(a,seg(x+27,106,x+27,124,green,2)+chip(x+27,148,59,'1',green,mint,23));
          }
          g+=T(x,80,'−1',och,20);
        }
      }
      g+=note(['上排有 8 个八分之一，下排有 8 个负八','每列取上、下各一个因数','一共得到 8 个负一','每两列合成一个正一'][s]);
      break;
    }
    case 15:{
      label=['距离都是非负的，只要有一段大于零，总长就大于零','两段都缩到零，总长才是零','从一向左走一步，从负三向右走三步，都回到零','从负三减一，再减二分之一，停在负四又二分之一'][s];
      if(s<2){
        const a=s===0?f:1-phase(.1,.52), b=s===0?later:1-phase(.39,.85);
        const bars=(y,msg,u,v)=>{
          let x=147;
          return T(78,y+7,msg,ink,20)+seg(x,y,411,y,line,2,dash)+dot(x,y,5,ink)+
            box(x,y-11,105*u,22,green,'none',4)+box(x+105*u,y-11,146*v,22,amber,'none',4)+
            T(436,y+7,u+v>0?'> 0':'0',u+v>0?och:green,17);
        };
        g+=bars(42,'|x−1|',a,0)+bars(98,'|y+3|',0,b)+seg(34,130,458,130,line,2)+bars(161,'总长',a,b);
        g+=note(s?'两段都回到起点，总长才是 0':'只要有一段大于 0，总长就大于 0');
      }else if(s===2){
        g+=axis(54,426,120,-4,2,62);
        for(let i=0;i<2;i++){
          const start=i?364:116,p=i?phase(.07,.44):phase(.43,.87),x=start+(302-start)*p,c=i?green:amber;
          g+=dot(start,120,6,c)+arrow(start,x,i?86:63,c)+dot(x,120,7,c);
          g+=T(start,40,i?'x = 1':'y = −3',c,20)+T(i?333:206,i?76:46,i?'−1':'+3',c,17);
        }
        g+=tick(302,176,later)+note('两个起点不同，最后都回到 0');
      }else{
        const p=phase(.08,.47),q=phase(.50,.89),x=305-110*p-55*q;
        g+=axis(85,415,125,-5,-2,110);
        g+=arrow(305,305-110*p,71,green)+arrow(195,195-55*q,71,amber)+T(250,53,'−1',green,22)+T(168,48,'−1/2',och,21);
        g+=seg(x,81,x,123,grey,2,dash)+dot(x,125,9,amber)+fade(later,chip(140,188,100,'−4又1/2',och,peach));
      }
      break;
    }
    case 16:{
      label=['绝对值的竖线只管里面的数，外面还有一个负号','先得到正的距离，再取相反数回到零左边','把负五到负四分成十二格，从负四向左数八格和九格','负四又三分之二对应的点更靠右，所以较大'][s];
      if(s<2){
        g+=axis(55,425,131,-5,5,37);
        const left=240-4.75*37,right=240+4.75*37;
        const p=s?1:f,q=s?phase(.2,.8):0;
        g+=seg(240,111,240-(240-left)*p,111,amber,6)+dot(left,131,8,amber);
        if(s===0){
          g+=chip(176,51,53,'−',och,peach,27)+box(211,25,128,52,mint,green,10,1.5)+T(275,59,'|−4又3/4|',green,24);
          g+=note('只取竖线里面的数到 0 的距离');
        }else{
          const x=right-(right-left)*q;
          g+=seg(240,94,right,94,green,6)+arrow(right,x,58,amber)+dot(x,58,9,amber);
          g+=T(83,32,'−4又3/4',och,19)+T(397,32,'4又3/4',green,19);
          g+=note('同样的距离，方向相反');
        }
      }else{
        // Count the twelfths at the ticks rather than leaving dots between positions on pause.
        const count=(start,end,n)=>s===3?n:Math.floor(Math.min(1,Math.max(0,(t-start)/(end-start)))*n);
        const a=count(.01,.46,8),b=count(.46,.96,9),left=432-32*a,right=432-32*b;
        g+=arrow(27,461,112,ink,2.5)+repeat(13,i=>seg(48+i*32,104,48+i*32,120,ink,2));
        g+=T(48,146,'−5',ink,22)+T(432,146,'−4',ink,22);
        g+=arrow(432,left,76,green)+arrow(432,right,164,amber);
        g+=(a?seg(left,76,left,112,green,2,dash):'')+(b?seg(right,112,right,164,amber,2,dash):'');
        g+=dot(left,112,8,green)+dot(right,112,left===right?4:8,amber);
        const heading=(n,total,label)=>n===total?label+'　左移 '+n+' 格':n?'已经左移 '+n+' 格':'从 −4 出发';
        g+=T(240,40,heading(a,8,'−4又2/3'),green,22)+T(240,208,heading(b,9,'−4又3/4'),och,22);
        g+=T(69,72,'每格 1/12',ink,16);
        if(s===3)g+=arrow(144,144+32*f,134,green,3)+tick(397,41,later);
      }
      break;
    }
    case 21:{
      label=['四的平方前有负号得到负十六，两个负四相乘得正十六','十一份负的十二分之一，抵消九份后剩下两份负的','把两个数的大小换成六分之一为单位，十四份占二十一份的三分之二','从八个三分之一里去掉两个，剩六个，正好是两个整份'][s];
      if(s===0){
        for(let i=0;i<2;i++){
          const cx=133+i*214,c=i?green:och;
          g+=T(cx,32,i?'(−4) × (−4)':'− (4 × 4)',c,23);
          g+=repeat(16,j=>{
            const x=cx-39+j%4*26,y=65+Math.floor(j/4)*26;
            return fade(phase(.02+j*.032,.17+j*.032),box(x-11,y-11,22,22,i?mint:peach,c,5,1.3)+T(x,y+6,i?'+':'−',c,16));
          });
          g+=fade(later,T(cx,197,i?'+16':'−16',c,25));
        }
        g+=seg(240,29,240,194,line,2,dash);
      }else if(s===1){
        g+=T(240,30,'每一小格是十二分之一',ink,19);
        g+=repeat(12,i=>{
          let x=64+i*32,a=phase(.07+i*.05,.32+i*.05);
          const cell=(y,c,b,txt)=>box(x-14,y-15,28,30,b,c,5,1.6)+T(x,y+7,txt,c,19);
          const vanish=Math.max(0,1-1.55*a);
          return box(x-14,60,28,30,soft,line,5,1.5)+(i<11?fade(i<9?vanish:1,cell(75,och,peach,'−')):'')+
            (i<9?fade(vanish,cell(134-53*a,green,mint,'+')):'');
        });
        g+=fade(later,chip(240,178,268,'−2/12 = −1/6',och,peach,22));
      }else if(s===2){
        g+=T(240,32,'先比大小，每格是六分之一',ink,19);
        [14,21].forEach((n,j)=>{
          g+=T(51,81+j*61,j?'7/2':'7/3',green,19);
          g+=repeat(n,i=>fade(phase(.03+.018*i,.20+.018*i),box(95+i*17,61+j*61,15,27,j?mint:peach,j?green:och,2,1)));
        });
        g+=repeat(3,i=>fade(later,box(92+119*i,52,118,106,'none',i===2?line:green,5,2,dash)));
        g+=note('14 格占 21 格的 ⅔，异号相除得负数');
      }else{
        for(let i=0;i<3;i++){
          const x=38+i*139;
          g+=box(x,62,128,83,soft,line,9,2);
          g+=repeat(3,j=>i===2&&j===2?'':fade(i===2?1-f:1,box(x+4+41*j,67-(i===2?38*f:0),38,73,i===2?peach:mint,i===2?amber:green,5,2)+T(x+23+41*j,111-(i===2?38*f:0),'⅓',i===2?och:green,22)));
          if(i<2)g+=fade(later,T(x+64,178,'1 个整份',green,18));
        }
        g+=note('3 小份拼成 1 个整份');
      }
      break;
    }
    case 24:{
      label=['长方形沿对角线分为等大的两个三角形，每个面积三十六','右上方空白三角形的底为六，高为六减去下段的长度','绿色阴影是大三角形扣掉右上角空白后的部分','当下段长二时，上段长四，空白面积十二，阴影面积二十四'][s];
      const l=77,r=377,m=227,top=40,b=190;
      const h=s===3?3-f:3,y=b-25*h;
      g+=box(l,top,300,150,soft,line,0);
      if(s===0){
        g+=poly(`77,40 ${l+300*f},40 ${l+300*f},${40+150*f}`,mint);
        g+=seg(l,top,l+300*f,top+150*f,green,3);
        g+=fade(later,T(273,88,'36',green,27)+T(180,154,'36',grey,23));
      }else{
        const k=s===1?1-f:0;
        g+=poly(`77,40 227,40 377,${y} 377,190`,mint,green,2.5);
        const move=s===2?f:0;
        g+=`<g transform="translate(${9*move} ${-6*move})">`+
          poly(`227,40 377,40 377,${y}`,s===2?soft:peach,amber,2)+
          (s===3?fade(later,T(331,76,'12',och,21)):s===2?T(324,73,'减去',och,17):'')+'</g>';
        g+=seg(r+20,top,r+20,top+(y-top)*(1-k),amber,3)+seg(r+20,y,r+20,b,green,3);
        for(const Y of [top,y,b])g+=seg(r+15,Y,r+25,Y,grey,2);
        g+=T(437,(top+y)/2+6,s===3&&later>.5?'4':'6−x',och,20)+T(433,(b+y)/2+6,s===3&&later>.5?'2':'x',green,20);
        g+=seg(l,29,m,29,grey,2)+seg(m,29,r,29,amber,2);
        for(const X of [l,m,r])g+=seg(X,24,X,34,grey,2);
        g+=T(152,21,'6',grey,18)+T(302,21,'6',och,18);
        g+=T(290,125,s===3&&later>.5?'24':'S',green,24);
        if(s>1)g+=fade(s===3?later:1,T(183,170,s===3?'36 − 12':'大块减小块',ink,18));
      }
      g+=box(l,top,300,150,'none',ink,0,2)+T(227,218,'12',ink,19)+T(49,120,'6',ink,20);
      break;
    }
    case 25:{
      label=['每成交一千元付一元，成交金额翻倍，手续费也翻倍','把每天的涨跌依次加到前一天的收盘价上','买入两万元分成二十份，卖出两万一千元分成二十一份，每份收一元','一千元差价收入扣除两笔手续费，净赚九百五十九元'][s];
      if(s===0){
        g+=T(137,37,'成交金额',ink,19)+T(377,37,'手续费',ink,19);
        for(let i=0;i<2;i++){
          const p=phase(.08+i*.35,.49+i*.35),y=81+i*61;
          g+=chip(137,y,154,'1 000 元')+arrow(224,224+84*p,y,amber)+fade(p,chip(377,y,104,'1 元',och,peach));
        }
        g+=note('每多成交 1 000 元，就多收 1 元');
      }else if(s===1){
        const v=[20,24,22,26.5,24,21],points=v.map((n,i)=>[45+78*i,163-17*(n-20)]);
        g+=seg(27,180,460,180,line,2);
        points.forEach(([x,y],i)=>{
          const [X,Y]=points[Math.max(0,i-1)],p=i?phase(.04+.156*(i-1),.195+.156*(i-1)):1,c=i===4?amber:green;
          if(i)g+=seg(X,Y,X+(x-X)*p,Y+(y-Y)*p,green,3);
          g+=fade(p,seg(x,y,x,180,line,1.5,dash)+dot(x,y,i===4?8:6,c)+T(x,y-18,v[i],c,20));
          g+=T(x,211,['上周五','周一','周二','周三','周四','周五'][i],i===4?och:grey,17);
        });
      }else if(s===2){
        g+=T(240,29,'每格代表 1 000 元成交额',ink,18);
        for(let i=0;i<2;i++){
          let y=75+70*i;
          g+=T(46,y+6,i?'卖出':'买入',ink,18);
          g+=repeat(20+i,j=>fade(phase(.02+.37*i+.017*j,.16+.37*i+.017*j),box(78+j*14,y-15,11,30,i?peach:mint,i?amber:green,3,1)));
          g+=fade(phase(.33+.37*i,.55+.37*i),T(421,y+6,i?'21 元':'20 元',i?och:green,19));
        }
        g+=note('买入和卖出都要算手续费');
      }else{
        const a=phase(.07,.44),b=phase(.46,.81),start=40;
        g+=T(240,35,'1 000 股 × 每股赚 1 元',ink,20);
        g+=box(start,67,400,57,mint,green,3,2)+box(440-8*a,67,8*a,57,hot,'none',0)+box(432-8.4*b,67,8.4*b,57,och,'none',0);
        g+=T(232,104,'剩 '+Math.round(1000-20*a-21*b)+' 元',green,24);
        g+=fade(a,box(67,158,16,16,hot,'none',3)+T(151,173,'买入扣 20 元',och,18));
        g+=fade(b,box(263,158,16,16,och,'none',3)+T(348,173,'卖出扣 21 元',och,18));
        g+=fade(later,note('实际赚了 959 元',green));
      }
      break;
    }
    case 26:{
      const d=[0,1,5,-5,0],names=['C','D','B','A','C'],X=n=>240+32*n;
      label=['从原点向东走一千米到达 D 点','从 D 点再向东走四千米到达 B 点','从 B 点向西走十千米，越过原点到达西边五千米的 A 点','回程向东五千米，全程二十千米，用油零点八升'][s];
      g+=axis(48,432,130,-6,6,32)+T(37,28,'西',grey,18)+T(444,28,'东',grey,18);
      g+=T(240,28,['向东 1 千米','继续向东 4 千米','向西 10 千米','向东 5 千米，回到起点'][s],ink,19);
      for(let i=0;i<=s;i++){
        const x=X(d[i]),a=X(d[i+1]),p=s===i?f:1,c=i===2?amber:green;
        const y=[59,59,81,103][i];
        g+=arrow(x,x+(a-x)*p,y,c,3);
      }
      for(let i=0;i<=Math.min(3,s+1);i++){
        const x=X(d[i]),c=d[i]<0?och:green;
        g+=fade(i>s?later:1,dot(x,130,5,c)+T(x,182,names[i],c,18));
      }
      const x=X(d[s]+(d[s+1]-d[s])*f);
      g+=dot(x,130,10,s===2?amber:green,soft,3);
      if(s<3)g+=note(['起点 C 记作 0','从 D 出发，接着数 4 格','从正 5 到负 5，共走了 10 格'][s]);
      else{
        g+=box(64,197,181,21,soft,line,5)+box(64,197,181*(.6+.2*f),21,green,'none',5);
        g+=T(352,215,'用油 '+(.6+.2*f).toFixed(2)+' / 1 升',green,18);
      }
      break;
    }
    case 27:{
      label=['四个负三之间有三个除号，从左往右依次计算','前两个负三相除得到一个整体','再除以负三，整体被均分成三份，取一份，结果为负','把三分之一再平分成三份，只占原来的九分之一，结果为正'][s];
      if(s===0){
        for(let i=0;i<4;i++){
          const x=65+i*116;
          g+=chip(x,100,76,'−3',och,peach,24);
          if(i<3){
            const p=phase(.04+i*.24,.36+i*.24);
            g+=dot(x+58,100,16*p,mint)+T(x+58,108,'÷',green,24)+fade(p,seg(x+58,124,x+58,142,green,2)+T(x+58,169,'第 '+(i+1)+' 次',green,17));
          }
        }
        g+=arrow(44,44+392*f,44,green)+note('每次只用掉一个除号');
      }else{
        const c=s===2?och:green;
        g+=T(135,31,'看大小',ink,18)+T(355,31,'看正负号',ink,18);
        g+=box(65,48,141,141,soft,green,0,2);
        // Draw complete, fixed-size parts so a paused frame never shows a false fraction.
        const W=s===1?141:47,H=s===3?47:141;
        if(s>1){
          g+=fade(.55*(1-f),box(65,48,s===2?141:47,141,s===2?mint:peach,'none',0));
          for(let i=1;i<3;i++){
            g+=seg(65+47*i,48,65+47*i,189,green,1.8);
            if(s===3)g+=seg(65,48+47*i,206,48+47*i,green,1.8);
          }
        }
        g+=fade(.25+.75*f,box(65,48,W,H,s===2?peach:mint,c,0,2));
        g+=T(355,81,s===2?'正 ÷ 负':'负 ÷ 负',ink,23);
        g+=fade(phase(.17,.6),T(355,143,['','1','−1/3','1/9'][s],c,27));
        g+=note(['','同一个非零数相除，得到 1','取 3 份中的 1 份，添上负号','取 9 份中的 1 份，结果为正'][s],c);
      }
      break;
    }
  }
  return `<svg class="stage" viewBox="0 0 480 230" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}

const stepOrder=(i,k)=>i===25?[1,0,2,3][k]:k;
const shortScenes=i=>[0,1,2,3].map((k)=>micros[i][stepOrder(i,k)]);
function startLink(s,first=false){
 let i=s.i,back=listFor(i).length||s.active||s.again;
 let ready=!s.done&&s.due<=day();
 return go(ready&&back?'train/'+i:'lesson/'+i,ready&&back?s.txt+' '+ico('arrow'):ico('play')+(first?'听动画讲解':'看讲解'),'primary')
}
function home(){
 const today=day(),w=weekNow(),when=state.exam||until,countdown=diff(when,today);
 const {todo,pool,pending,soon,mixed}=studyPath(),a=todo[0],i=a?.i||17,monthly=core.filter(n=>listFor(n).length).length;
 const queue=todo.filter((x,j)=>j&&x.i!==i&&todo.findIndex(y=>x.i===y.i)===j).slice(0,3);
 const nToday=new Set(state.attempts.filter(x=>x.date===today&&x.id!==27&&!x.extra).map(x=>x.id)).size;

 const title=mixed?'换个问法，\n还能做出来吗？':!a?'今天的专项练习已完成':a.initial?brief(i):a.title;
 const explain=mixed?'抽三道新题，先自己做，再对照步骤。':!a?soon?'下一次在 '+md(soon.due)+'，练习'+nameOf(soon.i)+'。':'看看原题上写下的想法，今天可以收笔了。':a.initial?(i===17?'先摆好第一个正方形，再数后来添了几次。':i===18?'移动数轴上的点，看看两段距离怎样变化。':'边看图边听讲解，再把方法讲给家长听。'):a.ask;
 const row=x=>{
  const label=`<span class="qno">${x.i}</span><span><b>${esc(x.title)}</b><small>${esc(x.source)}</small></span>${ico('next')}`;
  return x.to?`<a class="qrow" href="#${x.to}">${label}</a>`:`<button type="button" class="qrow" ${x.paper?'data-plan-open':`data-review-code="${x.code}" data-review-task="${x.task}"`}>${label}</button>`
 };
 app.innerHTML=`<div class="lead"><h1>今天，学透一道题</h1><div class="row wrap">${englishDesk.entry()}${paperShelf()}${practiceExam.paperPlanLink()}${go('plan',ico('time')+(countdown===0?(state.exam?'今天校考':'今天学期结束'):countdown>0?'距'+(state.exam?'校考':'学期结束')+' '+countdown+' 天':'查看复习安排')+ico('next'),'flat')}</div></div>
 <div class="desk"><section class="feature"><div class="featurecopy"><div class="cap">${a&&!mixed?(a.initial?'12 月月考第 '+i+' 题　/　'+dotLabel(i):'月考第 '+i+' 题　/　'+esc(a.source)):'期末复习　/　前两章'}</div>
 <h2>${esc(title)}</h2><p>${esc(explain)}</p>
 <div class="row wrap">${mixed?go('mix','开始三题练习','primary'):a?studyButton(a):go('report','看学习记录','primary')}${go('gaps','查缺补漏','flat')}${go(a&&!mixed?'paper/'+i:'paper','回看原题 '+ico('arrow'),'flat')}</div></div>
 <div class="board cover">${!a||mixed||!a.initial?mystery(i):i===17||i===18?graphFrame('cover',1,i-17):board(i,stepOrder(i,0),1)}</div></section>
 <section class="sheet pad nextpanel"><div class="spread"><h2>接下来</h2>${ico('book')}</div><p class="small">${pending.length?'共有 '+pending.length+' 步待跟进，先完成一处':nToday?'今天已做专项练习 '+nToday+' 类':'每天约 15 分钟，选一道就好'}</p>${queue.map(row).join('')||(englishDesk.needs().length?englishDesk.entry():'<p class="note">做完这一步，可以休息了。</p>')}</section></div>
 <div class="homegrid"><section class="sheet pad"><div class="spread"><h2>12 月数学月考</h2><a href="#overview">逐题分析 ${ico('arrow')}</a></div>
 <p class="sub">共 27 题，按圈记回看 13 题。先练前两章，拓展题自选。</p>
 <div class="tileline">${nums.map(n=>`<a class="${marked.includes(n)?'circled':''} ${redoDone(n)?'worked':''}" href="#paper/${n}" aria-label="第${n}题${marked.includes(n)?'有圈':''}">${n}</a>`).join('')}</div>
 <div class="legend"><span>圈记</span><span>重做答对</span><span>其余题目</span></div></section>
 <section class="sheet pad"><div class="spread"><h2>${today>until?'学期回顾':'第 '+(w+1)+' 阶段 · '+weeksText[w][0]}</h2><a href="#plan">安排 ${ico('arrow')}</a></div><p class="sub">${weeksText[w][1]}</p>
 <div class="meter">${core.map(n=>'<i class="'+(status(n).done?'proved':listFor(n).length?'done':'')+'"></i>').join('')}</div>
 <div class="spread"><small>专项已练 ${monthly} / 12 类${blocked(26)?'　<a href="#paper/26">试做第 26 题</a>':''}</small><a href="#mix">三题小测</a></div></section></div>`;
 if(!a)finishMathHome(soon);
}
function mystery(i){return `<svg class="stage" viewBox="0 0 480 235" aria-hidden="true"><g transform="translate(120,16) rotate(-6 110 100)"><rect x="14" y="8" width="215" height="190" rx="12" fill="#cfdfd3"/><rect width="215" height="190" rx="12" fill="white" stroke="#91b7ac" stroke-width="2"/>${[60,92,124,156].map((y,k)=>seg(30,y,k===2?113:180,y,'#accdc0',5)).join('')}${T(61,40,'No. '+i,green,20)}<circle cx="185" cy="136" r="48" fill="#fff3d9" stroke="#cb7634" stroke-width="3"/>${T(186,156,'?',amber,58)}</g></svg>`}
function reasonsFor(i){
 let v=state.reasons[i]||0;
 return `<div class="note"><b>先核对空白原因</b><div class="smallselect">${reasonChoices.map((r,j)=>`<label><input type="radio" name="why${i}" value="${j}" data-reason="${i}" ${j===v?'checked':''}>${r}</label>`).join('')}</div><div id="reco${i}">${reasonTip(i)}</div></div>`
}
function reasonTip(i){return ['先问孩子有没有读到这里，暂不判为知识薄弱。','先不限时独立重做，做得出再看用时。','用自己的话说一遍题目，圈出每段动作。','画数轴，分开记录位置和路程。','标出第一步，逐行检查符号。','在学习档案中补充当时的情况。'][state.reasons[i]||0]+(i===27?' 本题始终自选。':'')}
function paper(which){
 const selected=Number(which),target=nums.includes(selected)?selected:0;
 const filters=[['circle','圈题 13',i=>marked.includes(i)],['all','全卷 27',()=>true],['one','第 1 章',i=>group(i)==='第 1 章'],['two','第 2 章',i=>group(i)==='第 2 章'],['check','进度与空白',i=>[18,25,26,27].includes(i)]];
 const mode=filters.find(t=>t[0]===which)||filters[target?1:0];
 app.innerHTML=lead('12 月数学月考','六年级第一学期阶段测试　·　60 分钟　·　满分 100 分','<div class="row wrap">'+go('overview/basics','39 组基础练习')+go('scope','查看教学范围 '+ico('next'))+'</div>')+`<section class="insight"><div><h2>从个数到字母，先查多算的那一次</h2><p>第 17 题写出了 8 格用 25 根，第 14 题也写出了 50＋a。第 17 题第二空看起来像 4＋3n。代入 n＝1 得到 7 根，多出的 3 根是怎么来的？</p>${go('lesson/17',ico('play')+'听第 17 题讲解','primary')}</div><div><h3>再查两处容易混的地方</h3><p><a href="#paper/18">第 7、18 题</a>　一个点到原点的距离会算，换成到两个点的距离之和，能不能找全位置？</p><p><a href="#paper/21">第 19 至 22 题</a>　其余三题结果与复算相符。第 21 题先把乘方、两个分项分开核对。</p></div></section>
 <div class="spread topline2"><h2>逐题核对</h2><div class="filters">${filters.map(([v,c])=>`<a class="${mode[0]===v?'chosen':''}" href="#overview/${v}">${c}</a>`).join('')}</div></div>
 <p class="small">圈题是本次错题复习的重点。第 12 题圈第 3 空，第 17 题圈第 2 空。第 4、23 题留作核对，具体错因请孩子复述。</p>
 <div class="sheet list checks">${nums.filter(mode[2]).map(i=>{
 let g=guide[i],flag=marked.includes(i);
 return `<details id="q${i}" ${i===target?'open':''}><summary><span class="small ${flag?'warn':''}">第 ${i} 题</span><div><strong>${g.name}</strong><small>${group(i)}　·　${scope(i)}</small></div>${tag(i>=26?'空白待核':flag?i===12?'圈第 3 空':i===17?'圈第 2 空':'有圈':i===4||i===23?'待核':'对照',flag)}${ico('next')}</summary><div class="detail">
 <p class="ink"><b>题意　</b>${esc(g.question)}</p>${[17,18,24,26].includes(i)?`<div class="board narrow">${i<20?graphFrame('cover',1,i-17):board(i,stepOrder(i,0),1)}</div>`:''}
 <p><b>提醒　</b>${esc(g.seen)}</p>${i>=26?reasonsFor(i):''}
 <p><b>先想想　</b>${esc(oral[i]||g.trap)}</p>
 <div class="row wrap">${go('paper/'+i,'重做原题') }${flag?go('story/'+i,ico('play')+'听动画讲解','primary')+go('train/'+i,i===27?'自选挑战':'练一道新题'):''}${btn('show'+i,'看解题步骤 '+ico('next'),'flat','aria-expanded="false"')}</div>
 <div hidden id="sol${i}" class="solution"><ol>${g.steps.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol><p><b>参考　</b>${esc(g.answer)}</p><p><b>易错点　</b>${esc(g.trap)}</p></div>
 </div></details>`}).join('')}</div>`;
 if(target)$('q'+target).scrollIntoView({block:'start'})
}
function lesson(i){
 current=i===18?1:0;step=0;let branch=[17,18].includes(i),s=status(i);
 app.innerHTML=`<div class="crumb"><a href="#paper/${i}">${ico('prev')} 月考第 ${i} 题</a>　/　${scope(i)}</div>`+lead(branch?lessons[current][0]:nameOf(i),branch?lessons[current][1]:esc(guide[i].question),branch?`<div class="toggle">${[17,18].map(n=>`<a class="${n===i?'on':''}" href="#lesson/${n}">${lessons[n-17][2]}</a>`).join('')}</div>`:'')+`<div class="cols"><div id="learnbody">${branch?diagnosis():smallLesson(i)}</div>
 <aside class="aside"><h2>${branch?'这道题怎么学':'讲解步骤'}</h2><div class="steps">${branch?['听原理',...phases].map((x,k)=>`<a class="step ${!k?'current':''}" href="${!k?'#lesson/'+i:'#train/'+i}"><span class="badge">${k+1}</span><div><strong>${x}</strong><small>${!k?'先选自己的想法':s.done||k-1<s.phase?'已独立完成':k-1===s.phase?s.due>day()?md(s.due)+' 开放':'现在可做':k===2?'同类独立完成 2 天后':'变式独立完成 7 天后'}</small></div></a>`).join(''):shortScenes(i).map(([a],j)=>`<button type="button" class="step ${!j?'current':''}" id="side${j}" data-act="jump${j}"><span class="badge">${j+1}</span><strong>${i===25&&j>0?'自选 · ':''}${esc(a)}</strong></button>`).join('')}</div>
 <hr><h3>${ico('hint')} 给家长的追问</h3><p>${oral[i]}</p>
 ${i>=26?reasonsFor(i):''}
 ${go('train/'+i,ico('book')+(i===27?'自选挑战':s.done?'查看复测':'去做针对练习'),'flat')}<br>${go('paper/'+i,'回到卷面分析 '+ico('arrow'),'flat')}</aside></div>`;
 if(!branch){track=shortScenes(i).map((_,j)=>'m'+i+'_'+stepOrder(i,j));smallDraw(i);activeBtn()}
}
function learn(){lesson(17+current)}
function smallLesson(i){
 return `<div class="sheet teaching"><div class="board"><div class="boardtop"><b id="frameTitle"></b><span id="which"></span></div><div id="graph"></div><div class="equation math" id="eq"></div></div>
 <div class="vis"><p id="caption" class="caption" aria-live="polite"></p><div class="controls"><button class="btn primary" id="play" data-act="play"></button><button class="round" data-act="before" id="before" aria-label="上一步">${ico('prev')}</button><div class="track">${shortScenes(i).map(([s],j)=>`<button data-act="jump${j}" aria-label="${esc(s)}"></button>`).join('')}</div><button class="round" data-act="after" id="after" aria-label="下一步">${ico('next')}</button><button id="mute" data-act="sound" class="round"></button></div><div id="avmsg" role="status" class="warn small"></div></div><div class="lessoncta"><span class="small">${i===25?'第 1 步讲涨跌，后 3 步自选。':i===27?'拓展自选，只讲清晰可见的规则。':'听完后，先自己解释一遍。'}</span>${go('train/'+i,'试一道新题 '+ico('arrow'))}</div></div>
 <details class="sheet pad topspace"><summary>我容易错在哪一步？</summary><p class="topspace">${esc(guide[i].trap)}</p><p class="sub">${esc(guide[i].seen)}</p></details>`
}
function smallDraw(i){delete $('play').dataset.fee;$('avmsg').textContent='';let [a,b,c]=shortScenes(i)[step];$('frameTitle').textContent=a;sheetMath.put($('eq'),b);sheetMath.put($('caption'),c,true);$('graph').innerHTML=board(i,stepOrder(i,step),1);controls();track.forEach((_,j)=>$('side'+j).classList.toggle('current',j===step))}
function smallStep(i,k,run=playing){stop();step=Math.max(0,Math.min(k,3));smallDraw(i);activeBtn();if(run)smallPlay(i)}
function smallPlay(i){
 paperReader.pause();
 if(i===25&&$('play').dataset.fee){step=1;smallDraw(i)}
 if(playing){stop(false);return}
 if(player?.ended){step=0;smallDraw(i);player=null}
 if(!player)player=new Audio(voices[track[step]]);
 let id=++pass;playing=true;player.muted=muted;player.playbackRate=deskSpeed;activeBtn();
 const p=player,el=$('graph'),low=matchMedia('(prefers-reduced-motion: reduce)').matches;let tm=-1;
 function tick(t){if(pass!==id||!playing)return;if(t-tm>35){el.innerHTML=board(i,stepOrder(i,step),low?1:p.duration?p.currentTime/p.duration:0);tm=t}frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);
 p.onended=()=>{if(id!==pass)return;cancelAnimationFrame(frame);el.innerHTML=board(i,stepOrder(i,step),1);
 if(i===25&&step===0){playing=false;player=null;step=1;activeBtn();$('play').innerHTML=ico('play')+'自选 · 手续费';$('avmsg').textContent='涨跌讲完了。可以直接练习，或继续听手续费。';step=0;$('play').dataset.fee='1';return}
 if(step===3){playing=false;activeBtn()}else smallStep(i,step+1,true)};
 p.play().catch(()=>{if(pass===id){stop();smallDraw(i);$('avmsg').textContent='声音未能播放，可按步骤看图和字幕。'}})
}

// The generator inserts the right choice at a different position for each seed.
// Match the selected distractor after stripping out that choice, never by its displayed letter.
function targeted(i,c,r){
  const k=r.marks.indexOf(false), phase=r.seed%3;
  if(k<0)return c.tip;
  const v=r.values[k], given=gapGivens(i,r.seed);
  const at=c.choices?.filter(x=>x!==c.answers[0]).indexOf(v);
  const choice=(...messages)=>messages[at]||c.tip;
  const same=(x,j=k)=>exactNumber(String(r.values[j]),String(x));
  const fmt=x=>String(x).replace('-','−');
  const [first,second]=c.answers.map(Number);
  switch (i) {
    case 1:
      if(phase===0)return choice(
        '一个数也能表示一个量。再找一找，哪一项在说左边和右边相等？',
        '加号把两部分合成一个量。题目问“不属于”，看看哪一项在判断两个量相等。',
        '字母紧挨括号表示相乘，乘完仍是一个量。检查另外几项里有没有等号。');
      if(phase===1)return choice(
        '题目给了总支数吗？先遮住等号和右边，看看还剩哪个式子在表示总量。',
        '把 2 放进括号里，每盒就都多了 2 支。散装笔一共有几支？',
        '读一读你的式子，字母前的 2 表示拿了两盒。再看原题，哪个数才是盒数？');
      return choice('等号把两个式子连起来，说的是两边相等。试试只看一个单独的数。','大于号在比较两个量。哪一项只表示一个量？','字母等于一个数，整行就是等式。单独一个数能不能表示一个量？');
    case 6:{
      const {size,gap,count,total}=given;
      if(phase===0)return choice(
        '少人的那组已经有空位，再减还会更空。想让每组坐满，人数应该往哪边调？',
        `先除以 ${size}，单位就变成了组。空的是 ${gap} 个人的位置，能直接加成组数吗？`,
        `少的是 ${gap} 个人，还有一组没满。试着补齐这组，再看组数有没有变。`);
      if(phase===1){
        if(same(total))return '你填的数正好是已上车的人数。还要把这些人按每辆车的座位数分一分。';
        if(same(count+1))return `还在排队的 ${gap} 人坐上车了吗？只数已经开走的满车。`;
        return `从排队人数里先去掉没上车的 ${gap} 人。把你填的车数乘 ${size}，和上车人数一样吗？`;
      }
      if(same(count-1))return '已经摆满的层数算到了。还有一层只摆了一部分，这一层用到了吗？';
      if(same(total))return '这是补满后能放的总本数。问的是层数，看看一层放几本。';
      return `最后一层还空 ${gap} 个位置。把你填的层数乘 ${size}，减掉空位后能得到题里的本数吗？`;
    }
    case 10:{
      const {h,m}=given;
      if(phase===1){
        if(same(h*60))return '整小时已经换成了分钟，剩下不足一小时的部分也要换。';
        return '小时换成分钟，数值会变大。一小时有 60 分钟，先算单位分数对应几分钟。';
      }
      if(same(h+m/100))return `小数点后的 ${m} 表示百分之几。钟面上一圈有多少分钟？用这个数作分母。`;
      if(same(h*60+m))return '这个数的单位还是分钟。每 60 分钟合成一小时，怎样写成分数？';
      if(same(m+'/60'))return '你填的只包含不到一小时的部分。还要把经过的整小时加回来。';
      return phase===2?'终点钟面上的时刻和经过的时间不同。先减去出发时刻，再把零头分钟换成小时。':'先把整小时和零头都换成分钟。把你写的小时数乘 60，能回到原来的总分钟数吗？';
    }
    case 12:{
      const {a,b,n}=given;
      if(same(-first))return `积的大小对了。每对的积为负，一共有 ${n} 对。两两相乘以后还剩一个负数吗？`;
      if(same(a*b))return `这是其中一对的积。两种数各有 ${n} 个，一共要把几个这样的积乘起来？`;
      if(same(a*b*n))return '每一对都要参与连乘。把每对的积重复相加和重复相乘，得到的数会一样吗？';
      return `先让一个 ${a} 和一个 ${fmt(b)} 配对。检查每一对的积，再把 ${n} 对的积依次相乘。`;
    }
    case 15:{
      if(same(second,0)&&same(first,1))return '看一看两个输入框的顺序。先填 x，再填 y，各自放回原来的条件里检查。';
      if(k<2){
        const name=c.fields[k];
        if(phase===1)return `距离之和为零，两个点都要和各自的目标重合。点 ${name} 要落在哪个数上？`;
        return `两项都不小于零，和是零。把你填的 ${name} 代回去，绝对值里的式子会变成零吗？`;
      }
      const order=phase===2?'x − y':'y − x', delta=phase===2?first-second:second-first;
      if(same(delta))return `${order} 已经算对。式子末尾还要减去一个分数。`;
      return phase===0?'x 和 y 对了。先从负的 y 往左走 x 个单位，再往左走末尾那一小段。':`x 和 y 对了。按 ${order} 的顺序代入，减去一个负数要向哪边走？最后再减分数。`;
    }
    case 16:
      if(phase===1)return v==='一样高'?'两个刻度的整数部分相同，小数部分也一样吗？沿温度计往上找更高的刻度。':'两次都在零度以下。把两个读数标在温度计上，离 0 ℃ 更近的那个在上面还是下面？';
      return v==='='?'两边的整数部分一样。给分数通分以后，两个分子还一样吗？':`先检查${phase===0?'右':'左'}边绝对值号外的负号。两个数都在 0 左边，离 0 越近，数越大。`;
    case 17:{
      if(phase===0)return choice(
        '先把 n 换成 1。第一个已经摆好了，这时还要添一次吗？',
        '按每个图形都用足全部的边来算，两个相邻图形中间的那根会数几次？',
        '每添一个可以借用一条边。单独摆第一个时，能向谁借这一条边？');
      if(phase===1){
        if(k===0)return same(first+1)?'你填的正好是灯的盏数。站在第一盏灯下，还没走过一段。':'把相邻的灯连起来，每一条线算一段。起点和终点各有灯，要多画一段吗？';
        return same(second+second/first)?'间隔数已经对了。计算长度时再查一查，乘的是间隔数还是灯的盏数？':'间隔数对了。用每段的米数乘间隔数，检查长度的单位。';
      }
      if(k===0)return same(first+1)?'你填的是图形个数。第一个已经摆好，从第二个才开始添。':'先把第一个图形圈起来。没有圈起来的，每个算一次添加。';
      const sides=1+(second-1)/(first+1);
      if(same(sides*(first+1)))return '次数对了。把相邻图形共用的边涂出来，检查每条是否算了两次。';
      if(same((sides-1)*first))return '这是后来添的小棒数。第一个图形已经用的那些也要算上。';
      return '添加次数正确。先单列第一个图形的根数，以后每次共用一条边，少用一根。';
    }
    case 18:{
      const {a,b,width}=given;
      if(phase===0)return choice(
        `试试把点放在 0。两段距离是 ${-a} 和 ${b}，相加符合条件吗？`,
        '把 P 放到 A 上。第一段距离是 0，另一段刚好有多长？',
        '把 P 放到 A 左边一格。到 A 和到 B 都要走过这格，距离和还会等于两端间距吗？');
      if(same(second,0)&&same(first,1))return '你找到了两个位置。检查填写顺序，数轴上左边的数更小。';
      if(phase===1){
        const end=k===0?a:b,going=k===0?'书店左边':'公园右边',extra=2*(a-first);
        if(same(end))return `如果车站就在端点，只会走 ${width} 千米。再看一看题里的总路程。`;
        if(same(end+(k===0?-extra:extra)))return `你向外走了 ${extra} 千米。超出端点的路还要走回来，单程应占多出路程的几分之几？`;
        return `先减去直接走的 ${width} 千米。多出的部分是来回两趟，在${going}标出单程的长度。`;
      }
      if(k===2)return same(width)?'你填的是间隔数。从第一个整数开始数，起点本身也占一个位置。':'最小值和最大值都对了。把从左到右的整数一个个写下，检查两个端点有没有都算上。';
      return `先把 P 放在${k===0?'左端 A':'右端 B'}，算算两段距离之和。再向外移一格，还符合吗？`;
    }
    case 21:{
      const {k:n,d}=given;
      if(phase===1){
        if(k===0)return `把 (−${n})² 写成两个完全相同的因数相乘。负号被括在底数里，积的符号是什么？`;
        return '平方算对了。前一个括号通分后是负数，乘正数后仍为负。再检查除法项的符号。';
      }
      if(phase===0){
        if(k===0)return same(-n)?`先分清 −${n}² 和 (−${n})²。题里的指数只跟着数字，最外面的括号在平方之后才结束。`:'只看乘法项。先通分，留住负号。再检查平方的底数，最后判断乘积的正负。';
        if(k===1)return same(d/2)?'前一项正确。后一项是正数除以负数，取倒数时负号要保留。':'前一项正确。把整数加二分之一写成假分数，保留被除数，改成乘除数的倒数。';
        return '两个大项都正确。按各自的正负号相加，检查正数和负数谁离 0 更远。';
      }
      if(same(-n-d/2))return `核对 −${n}² 的负号。只有 ${n} 要平方，先找出乘法项里有几个负数。`;
      if(same(n+d/2))return '检查最后的除法项。除以一个负分数，改乘倒数时负号仍要保留。';
      return '从两个大项中间的加号处分开。先分别判断乘积和商的正负，再把两个数相加。';
    }
    case 24:{
      const {w,h,d,x}=given;
      if(phase===0)return choice(
        'x 标在 FC 上。右上角小三角形用的高是 BF。把两段拼回 BC 试试。',
        '小三角形的底和高找对了。底乘高得到的是长方形面积，三角形占几分之几？',
        '沿 AC 分开后，只用到三角形 ABC。它占整个长方形面积的几分之几？');
      if(phase===1){
        if(k===0){
          if(same(d*x/2))return `${x} 厘米是剪下去的，还是剪完后留下来的？先从 ${h} 厘米中找出剪掉的那一段。`;
          if(same(2*first))return '底和高相乘得到的是长方形的面积。剪下的直角三角形占这个长方形的几分之几？';
          return `长直角边剪去 ${d} 厘米。短直角边剪去的长度和余下的 ${x} 厘米合起来才是 ${h} 厘米。`;
        }
        return `剪下的面积正确。先用 ${w} 和 ${h} 算整张三角形纸片的面积，再减掉剪下的部分。`;
      }
      if(k===0)return `把右边分成 BF 和 FC。FC 已知是 ${x}，两段相加要等于 ${h}。`;
      if(same(first*d/2))return '你算到了右上角小三角形的面积。还要从三角形 ABC 的面积里把它减掉。';
      return 'BF 的长度对了。沿 AC 画一条线，用三角形 ABC 的面积减去右上角的小三角形面积。';
    }
    case 25:{
      const feeQuestion=c.fields[1].includes('盈亏');
      if(!feeQuestion){
        if(phase===1)return k===0?'先停在收到还书的那一刻。只做第一次借出和归还两步，最后借出的先不算。':'收到还书后的本数对了。最后一次借出，书柜里的本数会增加还是减少？';
        return k===0?'从上周五的价格起，标出周一和周二的变化。先停在周二，别把周三也算进去。':'周二价格正确。周三是在周二的价格上继续变化，接着算一步。';
      }
      const {base,fee}=given, gross=(first-base)*1000;
      if(k===0)return '第一空只问卖出单价。先把三次涨跌都算完，再考虑总数量和两笔费用。';
      if(same(gross))return '这个数是扣费前的差额。买和卖各有一笔费用，扣完才是最后的盈亏。';
      if(same(gross-base*fee)||same(gross-first*fee))return '检查有没有只减一笔费用。买入和卖出都要按各自的成交金额计算。';
      if(same(gross-2*base*fee))return '两笔费用都按买入金额算了吗？第二次要用卖出金额计算。';
      return '卖出单价对了。用卖出总额减买入总额，再扣两次费用。亏损时要填负数。';
    }
    case 26:{
      const running=phase===1;
      if(k===0){
        if(same(-first))return running?'离起点多远算对了。最后在起点左边还是右边？向右才用正号。':'距离的大小正确。A 在车站东边还是西边？向东才用正号。';
        return running?'每次从上一次停下的位置出发。先向左跑两次，再把向右的那段算进去。':'从车站的 0 开始，每段都接着上一站。向东加，向西减，先停在 A。';
      }
      if(k===1){
        if(same(0))return '回到起点时位置是 0，可是一路都在移动。每段走过的长度都要算。';
        if(same(second-Math.abs(first)))return running?'前三段已经算到了。最后从停下的位置跑回起点还要跑几米？':'到 A 为止的路程算对了。从 A 回车站还要多少千米？';
        return '位置对了。实际走过的路每段都有长度，方向相反的两段也都要相加。';
      }
      return `位置和总路程都对了。每千米耗油 0.0${given.rate} 升，先乘 ${given.rate}，再除以 100。`;
    }
    case 27:{
      const {n,a}=given;
      if(phase===1)return k===0?'屏幕上起初已有一个数。按第一次，就用这个数除以它自己。':'第一次显示的数对了。每按一次，都用上次显示的数接着除。检查按过几次了。';
      if(k===0)return same(n)?`圈内的 ${n} 是数字个数。把它们排成一排，数一数中间有几个空隙。`:'先写出所有相同的数，每两个相邻的数之间只写一个除号。';
      if(same((n%2?'1/':'-1/')+Math.abs(a)**(n-2)))return '前两个负数相除得到 1，之后每除以一个负数，结果的符号就翻转一次。';
      return '除号个数对了。最左边两个数相除得到 1。每次只拿刚得到的结果除以下一个数。';
    }
    default:return c.tip;
  }
}


function gapRetell(i,seed,fee){
 const p=seed%3;
 if(fee)return '第一次和第二次收费分别用哪个金额？为什么要扣两次？';
 const questions={
  1:['单独一个数能表示一个量吗？有等号时整句话表示什么？','整盒的笔和散装的笔，哪一部分跟盒数一起变化？','一个式子和两个式子之间的关系，有什么不同？'],
  6:['先补上空位，再除以每组人数。这样算时组数变了吗？','为什么要先扣掉排队的人，再算开走的车数？','只放了一部分书的那层，算在用过的层数里吗？'],
  10:['为什么分钟数要除以 60？怎样换回分钟自查？','求几分之一小时有多少分钟，第一步应该怎么算？','到达时刻和经过的时间有什么不同？怎么换回分钟检查？'],
  12:['一对的积是多少？有几对？最后是正还是负？','用两种卡片配成一对。你是怎样判断所有卡片相乘的正负号的？','把两组因数交换顺序，乘积的符号会变吗？为什么？'],
  15:['为什么两个绝对值都必须为零？','两段距离之和为零，这两个点分别停在哪里？','减去一个负数时，为什么要给它加括号？'],
  16:['右边绝对值外的负号怎么处理？','在零度以下，为什么离零度近的温度反而高？','左边绝对值外的负号怎么处理？'],
  17:['只摆一个时，有几次新增？哪些式子都算得对？改成摆两个，哪一个还对？','把灯画成点，间隔画成线。为什么线段数比点数少一？','第一个图形和后来每个图形，用的小棒数为什么差一根？'],
  18:['让 P 与 A 重合时，距离和是多少？再往外走一格呢？','多出的路为什么要分成两段？车站为什么有两个可能的位置？','整数个数为什么比间隔数多一？'],
  21:['哪部分被平方？除以分数时，把哪一个数换成倒数？','把负号移到平方的外面，前一项的正负号会怎样变？','分别判断乘法项、除法项的正负号，怎样检查最后的和？'],
  24:['哪一段是右上角小三角形的高？怎么用 x 表示？','短边剩下的一段能直接拿来算剪掉的面积吗？为什么？','沿 AC 画一条线，你用哪两个三角形的面积相减？'],
  25:['要算到周二，哪些变化应该先遮起来？','借出和收到还书，分别使书柜里的数量怎样变化？','周三的涨跌和周三的收盘价有什么区别？'],
  26:['回车站这一段多长？算用油量时，为什么要加上回程？','最后位置回到零，为什么跑过的路程不等于零？','骑到 A 时，你用什么表示方向？总路程怎样计算？'],
  27:['写下所有相同的数，相邻两数中间要填几个除号？','初始显示的数算不算一次按键？按一次后为什么显示 1？','连除每一步的符号怎样变化？先算哪两个数？']
 };
 return questions[i]?.[p]||oral[i]
}
function reflect(c,rec,fee,revisit=false){
 const i=rec.id,el=$('answer'),first=rec.marks.indexOf(false);
 const show=(revision=null)=>{
  const future=fee?null:status(i);
  const next=revisit?(rec.corrected?'这道题已经改对。下次换一道新题，看看自己能不能独立做出来。':'先用自己的话说说要改哪一步，再试一次。'):fee?'本次手续费练习已单独保存，不计入基础复测。':
      future.done?'已独立通过隔周复测。下次在学校再验证。':
      (i===27?'自选拓展 · ':'')+md(future.due)+'，'+future.txt+'。';
  let amended='';
  if(revision){
   const title=revision.ok?'订正正确，保留首次作答':'再检查这一处';
   const help=revision.ok?'':esc(targeted(i,c,{...revision,seed:rec.seed}));
   amended=`<div class="feedback ${revision.ok?'':'help'}"><b>${title}</b><p>${c.fields.map((f,j)=>esc(f)+'　'+esc(revision.values[j])+(revision.marks[j]?' ✓':' ✕')).join('<br>')}</p>${help?'<p>'+help+'</p>':''}</div>`;
  }
  sheetMath.set(el,amended+detailsOf(c,rec)+`<div class="note"><b>${esc(gapRetell(i,rec.seed,fee))}</b><p>${esc(next)}</p></div>
  <div class="row wrap">${fee?go('fee/25','再练一道手续费','primary'):go('learn','回今日学习','primary')}${!fee&&!rec.ok&&!rec.corrected?btn('retry-work','重新订正','flat'):''}${go('lesson/'+i,'看原理','flat')}${go('report','看记录','flat')}</div>`);
  const retry=el.querySelector('[data-act="retry-work"]');if(retry)retry.onclick=()=>reflect(c,rec,fee,revisit);
 };
 if(rec.ok)show();
 else {
  const why=targeted(i,c,rec);
  sheetMath.set(el,`<div class="feedback help"><b>${c.fields.length>1?'先检查「'+esc(c.fields[first])+'」':'先想一想，哪里需要改？'}</b><p>${esc(why)}</p><p>首答　${rec.values.map((x,j)=>esc(x)+(rec.marks[j]?' ✓':' ✕')).join('　')}</p></div><form class="topspace" id="amend">${controlsFor(c)}<div class="row wrap topspace"><button class="btn primary">再试一次</button><button id="readsolution" class="btn flat" type="button">看完整步骤</button></div></form>`);
  const amend=$('amend');
  if(!c.choices)rec.marks.forEach((ok,j)=>{if(ok)amend.elements['v'+j].value=rec.values[j]});
  $('readsolution').onclick=()=>show();
  amend.onsubmit=e=>{e.preventDefault();let answer=markAnswer(e.target,c);if(!answer)return;rec.corrected=answer.ok;save();
    if(revisit&&rec.corrected){
     const tag=el.closest('.exercise')?.querySelector('.tag');
     if(tag){tag.textContent='已订正';tag.classList.remove('wait')}
    }
    show(answer);el.scrollIntoView({block:'nearest'})}
 }
 el.scrollIntoView({block:'nearest'})
}

function cardFor(id,seed,fee=false){
 if(id!==25||fee)return makeCard(id,seed);
 let a=16+seed%11,b=2+seed%5,c=4+seed%3,d=seed%4+1,change=seed%3===1;
 let q=change?`书柜原有 ${a} 本书，借出 ${b} 本，又收到归还的 ${c} 本，最后借出 ${d} 本。收到还书后有几本？最后还有几本？`:`上周五每股收盘价是 ${a} 元。周一到周三每股涨跌分别为 ＋${b} 元、−${c} 元、＋${d} 元。周二、周三每股收盘价各是多少元？`;
 let s=change?a-b+c:a+b-c,r=change?s-d:s+d;
 return {q,fields:change?['收到还书后','最后']:['周二（元）','周三（元）'],answers:[String(s),String(r)],tip:change?'从原有本数开始，借出时减少，收到还书时增加。':'从上周五开始，先只算周一和周二的变化。',why:change?`借出要减，收到还书要加。${a} − ${b} + ${c} = ${s}（本），再借出 ${d} 本，剩下 ${r} 本。`:`先算到周二，${a} + ${b} − ${c} = ${s}（元）。再加上周三的 ${d} 元，得到 ${r} 元。`}
}
function num(s){
 const v=sheetMath.inputNumber(s);
 return v.error?NaN:Number(v.top)/Number(v.bottom)
}
function controlsFor(c,key='v'){
 if(c.choices)return `<div class="choices">${c.choices.map((x,k)=>`<label class="ans"><input type="radio" name="${key}0" required value="${esc(x)}"><b>${'ABCD'[k]}</b>${esc(x)}</label>`).join('')}</div>`;
 return `<div class="fields">${c.fields.map((x,k)=>`<label>${esc(x)}<input type="text" name="${key}${k}" autocomplete="off" required maxlength="24"></label>`).join('')}</div><small>用数字作答。用 / 分隔分子和分母，带分数的整数后按空格，负数请带负号。</small>`
}
function markAnswer(form,c,key='v'){
 let data=new FormData(form),values=c.fields.map((_,j)=>String(data.get(key+j)||'').trim());
 if(!c.choices){
  for(let [j,x] of values.entries()){
   const parsed=sheetMath.inputNumber(x);
   // Validate the requested notation before grading, without revealing correctness.
   const reduce=!parsed.error&&!parsed.lowest&&c.q.includes('最简分数');
   if(parsed.error||reduce){
    let input=form.elements[key+j];input.setCustomValidity(parsed.error||'请用整数或最简分数作答。带分数的分数部分也要约到最简。');input.reportValidity();input.oninput=()=>input.setCustomValidity('');return null
   }
  }
 }
 const marks=values.map((x,k)=>c.choices?x===c.answers[k]:exactNumber(x,c.answers[k]));
 return {values,marks,ok:marks.every(Boolean)}
}
function detailsOf(c,a){
 return `<div class="feedback ${a.ok?'':'help'}"><b>${a.ok?(a.hint?'借助提示做对了':'首答正确'):a.corrected?'已订正，回看首答':'先看看第一处不同'}</b><p>${c.fields.map((f,j)=>`${esc(f)}　${a.corrected?'首答填了':'你填了'} ${esc(a.values[j])}　${a.marks[j]?'✓':'参考 '+esc(c.answers[j])}`).join('<br>')}</p><p>${esc(c.why)}</p></div>`
}
function showTraining(i,fee=false,host=app){
 let s=status(i),rec=listFor(i).at(-1),wait=s.done||s.due>day();
 const more=i===25?go(fee?'train/25':'fee/25',fee?'只练涨跌':'自选 · 手续费','flat'):'';
 const bar=host!==app?'':lead(i===27?'自选 · 新规则':fee?'自选 · 手续费':nameOf(i),fee?'按题意把每千元的费用拆开算，不计入基础复测。':'对应月考第 '+i+' 题　·　'+scope(i),go('lesson/'+i,ico('play')+'再听讲解'));
 if(wait&&!fee){
  let next=priority()[0];host.innerHTML=bar+`<section class="sheet pad studentfix"><h2>${s.done?'这类题已经独立复测过了':md(s.due)+'，再试一道新题'}</h2><p class="topspace">${s.done?'下次在学校遇到同类题，记下能否独立做对。':'把这道题先放一放，到时再打开，看看自己还记不记得方法。'}</p>${rec?`<div class="note">上一次 · ${md(rec.date)}　${resultName(rec)}<p>${esc(cardFor(i,rec.seed).why)}</p></div>`:''}<div class="row wrap">${rec?.marks&&!rec.ok&&!rec.corrected?go('review/'+i+'/train-'+(listFor(i).length-1),'回到上次错题','flat'):''}${gapLink(i,'现在做辨错练习','flat')}${next?go('train/'+next.i,'练第 '+next.i+' 题的同类题','primary'):go('learn','回今日学习','primary')}${go('mix','三题小测')}${more}</div></section>`;sheetMath.typeset(host);return
 }
 if(fee)s={i,seed:(state.fees||0)*3,phase:0};
 let c=cardFor(i,s.seed,fee);
 sheetMath.set(host,bar+`<div class="cols"><div class="sheet pad exercise"><div class="spread">${tag(fee||i===27?'自选练习':phases[s.phase],fee||i===27)}<small>${fee||i===27?'不计入基础进度':'只记首次提交'}</small></div>
 ${exercisePrompt(i,s.seed,c)}<form id="solve">${controlsFor(c)}
 <div class="row wrap topspace"><button class="btn primary">核对答案 ${ico('arrow')}</button>${btn('tips',ico('hint')+'看提示','flat')}</div><div id="helpline">${s.hint?'<div class="feedback help">'+esc(c.tip)+'</div>':''}</div></form>
 <div id="answer" aria-live="polite"></div></div>
 <aside class="aside"><h2>${fee||i===27?'自选挑战':'复习进度'}</h2>${fee||i===27?'<p>读清规则再动笔，遇到难点可以先回去练前两章。</p>':`<div class="steps">${phases.map((v,k)=>`<div class="step ${k===s.phase?'current':''}"><span class="badge">${k<s.phase?ico('check'):k+1}</span><div><strong>${v}</strong><small>${k<s.phase?'已独立完成':k===s.phase?'这一次':k===1?'独立做对后隔 2 天':'变式独立做对后隔 7 天'}</small></div></div>`).join('')}</div><hr><p>看过提示或答错，明天换一道再试。独立答对后，才进入下一步。</p>`}${more}</aside></div>`);
 const f=$('solve');
 f.querySelector('[data-act=tips]').onclick=()=>{s.hint=true;if(!fee){state.pending[i]={i,seed:s.seed,phase:s.phase,due:s.due,hint:true};save()}sheetMath.set($('helpline'),'<div class="feedback help">'+esc(c.tip)+'</div>')};
 f.onsubmit=e=>{
  e.preventDefault();const mark=markAnswer(f,c);if(!mark)return;
  const record={id:i,seed:s.seed,phase:s.phase,date:day(),time:Date.now(),...mark,hint:!!s.hint,ind:mark.ok&&!s.hint,extra:false,reason:0};
  if(fee){state.fees=(state.fees||0)+1;(state.supplement||=[]).push(record)}
  else{state.attempts.push(record);delete state.pending[i]}
  save();f.hidden=true;
  reflect(c,record,fee);

 }
}
function mixedIntro(){
 return lead('三题小测','先独立作答，三道题一起核对。小测单独记录，不改变纸卷成绩。',go('learn','回今日学习'))
}
function mixCheck(i,seed){
 const c=cardFor(i,seed);
 return {i,seed,c}
}
function mixedFeedback(idx,remember){
 const rows=state.mixes[idx],qs=rows.map(r=>mixCheck(r.id,r.seed));
 const header=app.querySelector('.lead');
 if(header){header.querySelector('h1').textContent='小测讲评';const note=header.querySelector('p,.sub');if(note)note.textContent='先对照自己的答案，找出不同，再回去试一次。'}
 const form=$('mixed'),first=rows.findIndex(r=>!r.ok&&!r.corrected);
 const saved=history.state?.mixFeedback;
 let shown=remember&&saved?.index>=0&&saved?.index<rows.length?saved.index:Math.max(0,first);
 const status=(r)=>r.ok?'首答正确':r.corrected?'已订正':'待订正';
 form.classList.add('mx-feedback');
 form.innerHTML=`<div class="call"><h2>首答正确 ${rows.filter(r=>r.ok).length} / 3 题</h2>
  <div class="row wrap">${go('report','家长报告')}</div></div>
  <div class="mx-review"><div class="mx-index" role="group" aria-label="逐题查看小测">
  ${rows.map((a,j)=>`<button class="btn" type="button" data-mx="${j}" aria-controls="mxExplanation"><span>第 ${j+1} 题</span><b>${status(a)}</b></button>`).join('')}
  </div><div class="sheet pad" id="mxExplanation"></div></div>`;
 const tabs=[...form.querySelectorAll('[data-mx]')];
 function show(j){
  const a=rows[j],c=qs[j].c;
  history.replaceState({...history.state,mixFeedback:{idx,time:rows[0].time,index:j}},'');
  for(const tab of tabs)tab.setAttribute('aria-pressed',String(+tab.dataset.mx===j));
  const aid=a.ok||a.corrected?'':go('review/'+a.id+'/mix-'+idx,'订正这一题','primary')+gapLink(a.id,'找错因','flat');
  sheetMath.set($('mxExplanation'),`<div class="mx-given"><strong>第 ${j+1} 题　·　${esc(nameOf(a.id))}</strong><p>${esc(c.q)}</p>${problemDiagram(a.id,a.seed)}</div>
    <div class="mx-why">${a.ok||a.corrected?'':`<p>${esc(targeted(a.id,c,a))}</p>`}${detailsOf(c,a)}
     <div class="row wrap">${aid}${go('lesson/'+a.id,'听对应讲解 '+ico('arrow'),'flat')}</div></div>`)
 }
 tabs.forEach((tab,j)=>tab.onclick=()=>show(j));show(shown);window.scrollTo(0,0)
}
function mixed(){
 readOtherStudyTab();
 const previous=history.state?.mixFeedback,rows=state.mixes?.[previous?.idx];
 if(rows?.length===3&&rows[0].time===previous?.time&&rows.every(a=>a.marks)){
  app.innerHTML=mixedIntro()+'<form class="studentfix" id="mixed"></form>';mixedFeedback(previous.idx,true);return
 }

 let idx=(state.mixes||[]).length,ids=core.filter(i=>!blocked(i));
 const path=studyPath(),needs=new Set(path.pending.map(a=>a.i));
 const ranking=i=>{let l=listFor(i).at(-1),n=status(i),mix=(state.mixes||[]).flat().filter(x=>x.id===i),prev=mix.at(-1);
 return (needs.has(i)&&!prev?.ok?-30:n.again?-20:prev&&!prev.ok?-8:l&&!l.ind?-5:0)+mix.length*4+(core.indexOf(i)*5+idx)%12};
 ids.sort((a,b)=>ranking(a)-ranking(b));
 let chosen=[ids[0],ids.find(n=>group(n)!==group(ids[0])),0];chosen[2]=ids.find(n=>!chosen.includes(n));
 let qs=chosen.map(i=>mixQuestion(i,idx,path.plan.items.find(w=>w.i===i&&w.stage===0)?.steps));
 app.innerHTML=mixedIntro()+`<form class="studentfix" id="mixed">
  <div class="mx-grid">${qs.map(({i,seed,c},j)=>`<section class="sheet pad exercise">
   <div class="spread">${tag('第 '+(j+1)+' 题')}<small class="mx-state">待作答</small></div>
   ${exercisePrompt(i,seed,c)}${controlsFor(c,'q'+j)}
   <div id="mix${j}"></div></section>`).join('')}</div>
  <div class="mx-caption"><b role="status" id="mxCount"></b>
   <span>分子和分母用 / 分开，带分数的整数后留空格，注意负号。</span></div>
  <button class="btn primary">一起核对 ${ico('arrow')}</button></form>`;
 const form=$('mixed'),storageKey=key+'.quizDraft',version=state.restoredAt,identity=JSON.stringify([version,day(),idx,qs.map(q=>[q.i,q.seed,q.c.q])]);
 const inputs=[...form.querySelectorAll('input')],panels=[...form.querySelectorAll('.exercise')];
 let available=true;
 function update(changed){
  let count=0;
  const data=new FormData(form),values={};
  for(const [name,value] of data)values[name]=String(value).slice(0,24);
  panels.forEach((el,j)=>{
   const fields=qs[j].c.fields;
   const n=fields.filter((_,i)=>String(data.get('q'+j+i)||'').trim()).length;
   const ready=n===fields.length;
   el.querySelector('.mx-state').textContent=ready?'已填写':n?'已填 '+n+' / '+fields.length:'待作答';
   el.classList.toggle('mx-filled',ready);if(ready)count++
  });
  if(changed)try{sessionStorage.setItem(storageKey,JSON.stringify({identity,values}))}catch{available=false}
  $('mxCount').textContent='已填写 '+count+' / 3 题'+(available?'　当前标签页内暂存':'　无法暂存，请先完成作答')
 }
 try{
  const draft=JSON.parse(sessionStorage.getItem(storageKey));
  if(draft?.identity===identity)for(const el of inputs){
   const value=draft.values?.[el.name];if(typeof value!=='string')continue;
   if(el.type==='radio')el.checked=value===el.value;else el.value=value.slice(0,24)
  }
 }catch{available=false}
 update(false);form.oninput=()=>update(true);
 form.onsubmit=e=>{
  e.preventDefault();const results=[];
  for(let [j,x] of qs.entries()){
   let r=markAnswer(form,x.c,'q'+j);if(!r)return;
   results.push({id:x.i,seed:x.seed,date:day(),time:Date.now(),...r})
  }
  readOtherStudyTab();
  if((state.mixes||[]).length!==idx||version!==state.restoredAt||saveConflict){
   $('mxCount').textContent='其他页面已更新记录。这次没有计分，请回今日学习重新打开。';return
  }
  (state.mixes||=[]).push(results);const saved=save();
  if(saved)try{sessionStorage.removeItem(storageKey)}catch{}
  form.onsubmit=event=>event.preventDefault();form.oninput=null;mixedFeedback(idx,false);
  form.querySelector('button[aria-pressed=true]')?.focus({preventScroll:true})
 }
}


function resultName(rec){return rec.ind?'独立答对':rec.ok?'提示后答对':rec.hint?'提示后仍需复习':'首答未对'}

function planning(notice=''){
 const dates=weeks(),w=weekNow(),range=state.exam&&state.exam<'2027-01-16';
 app.innerHTML=lead('期末复习安排','上海六年级上学期　·　只练月考前两章　·　建议每周 4 次，每次约 15 分钟',go('scope','看教学依据 '+ico('next')))+`<div class="call plan-action">${recommendation(studyPath())}</div><div class="cols"><section class="sheet runway">${weeksText.map(([t,txt,proof],k)=>`<article class="week ${k===w&&day()<=until?'activeweek':''}"><div><strong>${md(dates[k])} 至 ${md(addDays(dates[k+1],-1))}</strong><small>阶段 ${k+1}${k===w&&day()<=until?'　·　当前':''}</small></div><div><h2>${t}</h2><p>${txt}</p><p class="sub"><b>怎么判断学会了　</b>${proof}</p><div class="weeklinks">${k<3?core.slice(k*4,k*4+4).map(i=>`<a href="#${blocked(i)?'paper/26':'lesson/'+i}">第 ${i} 题 · ${nameOf(i)}</a>`).join(''):k===3?go('mix','三题小测 '+ico('next'),'flat'):k===4?go('report','查看复测日期 '+ico('next'),'flat'):go('log/new','记录新试卷 '+ico('next'),'flat')}</div></div></article>`).join('')}</section>
 <aside class="sheet pad"><h2>校考时间</h2><p class="sub topspace">市教委校历明确 2027 年 1 月 22 日结束第一学期。学校期末考试时间另行通知。</p>
 <form class="log topspace" id="setdate"><label class="full">学校数学考试日，可留空<input type="date" min="2026-12-17" max="2027-01-22" name="exam" value="${esc(state.exam)}"></label><div class="row wrap full"><button class="btn primary">更新安排</button>${state.exam?btn('noexam','恢复默认','flat'):''}</div></form>
 <p class="plan-notice" role="status">${esc(notice)}</p><div class="note">${range?'已将前五个阶段按比例排到校考前。':'默认 1 月 15 日前完成前五阶段。'}复测始终按实际作答日期计算。时间紧时，先完成上方建议的一步。</div>
 <h3>一次 15 分钟怎么用</h3><p class="sub topspace">先用 2 分钟回想原题，5 分钟独立尝试，5 分钟看图讲理由，最后用 3 分钟换个数检查。</p><p class="sub topspace">到期的旧题优先。时间到了就收笔，不必补齐当天全部题目。</p>
 </aside></div>`;
 $('setdate').onsubmit=e=>{e.preventDefault();state.exam=e.target.elements.exam.value;planning(save()?(state.exam?'已按 '+md(state.exam)+' 的考试日期更新。':'已恢复默认安排。'):'暂时无法保存，请导出备份。')}
}
const sources=[
 ['上海市教委 · 2026 学年校历','https://edu.sh.gov.cn/xxgk2_zdgz_jcjy_05/20260605/19ca2cb2e10a47fe86047bcc0bfdd0e8.html','核对学期结束时间与学校安排权限。'],
 ['浦东新区教育发展研究院 · 2026 年 11 月六年级教研','https://jfy.pudong-edu.sh.cn/Web/pdjfy/4560004-4560000018954.htm?Page=36','对照六上简单的代数式、数轴上的距离与绝对值等教学内容。'],
 ['上海市教委 · 2026 年秋季教学用书通知','https://edu.sh.gov.cn/xxgk2_zdgz_jcjy_04/20260810/339e915d906842caaf98736d562df96a.html','核对上海秋季教学用书背景，不能据此确定学校周进度。'],
 ['教育部 · 义务教育课程方案和课程标准（2022 年版）','https://hudong.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html','数学课标见附件 5，英语课标见附件 6。若 PDF 直链无法打开，可从这里查看。'],
 ['教育部 · 义务教育数学课程标准（2022 年版）','https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf','对照五四学制学段衔接、数与代数的内容要求。'],
 ['数学课标 · 2022 年版 2025 年修订文本','https://tiesto-math.com/standard-2025.pdf','公开副本，非教育部托管。用于对照学段衔接及数与代数的学业要求。'],
 ['教育部 · 中小学日常考试管理通知','https://hudong.moe.gov.cn/srcsite/A06/s3321/202512/t20251216_1423634.html','命题要依据课标和实际教学进度，允许考查应用和探究。'],
 ['沪教五四制六年级上册目录','https://www.haoduoyun.cc/book/hjb/shuxue/ck6s.shtml','第三方目录辅助核对章节顺序。'],
 ['沪教五四制六年级下册目录','https://www.jiaocaixiazai.com/book/3e205dcb-0b51-85c2-8b66-4b623ccc3988.html','第三方目录辅助核对后续章节。']
];
function scopeView(){
 app.innerHTML=lead('教学范围与选题依据','学校实际进度待确认，先按家庭选定的六上前两章。',go('overview','回月考分析'))+`<div class="reportgrid"><section class="sheet pad essay"><div class="cap">第 1 章</div><h2>有理数</h2><p>从相反意义的量和数轴位置出发，理解相反数、倒数、绝对值和大小关系，掌握加减、乘除、乘方与混合运算。</p><p><b>观察孩子能做什么</b>　能用数轴说清距离，分辨负号和平方的范围，解释每一步运算。先做短计算，再把长算式分成两项。</p><a href="#paper/one">看对应题目 ${ico('arrow')}</a></section>
 <section class="sheet pad essay"><div class="cap">第 2 章</div><h2>简单的代数式</h2><p>用字母表示数，理解代数式及其值，认识一次式。结合卷面练习去括号、合并同类项与代入。</p><p><b>观察孩子能做什么</b>　能解释每个数和字母表示什么，先列式，再用一个简单数检验。第 17 题无需数列公式，第 24 题用已学面积知识。</p><a href="#paper/two">看对应题目 ${ico('arrow')}</a></section></div>
 <section class="sheet pad essay topspace"><h2>哪些题先做到哪一步</h2>
 ${[['第 8、10 题','最大公因数、分钟换小时，作为前置知识回顾。'],['第 12、15、21 题','把乘方展开配对，用距离不能为负解释两项和为零。第 21 题分项算，长式只作本卷综合应用。'],['第 18 题','理解线段内部和端点都满足。原卷要求用不等式表示，参考写法保留。练习先用图和语言，不引入解绝对值方程或解不等式。'],['第 25 题','涨跌用正负数。第二问每千元收 1 元，先核对学校是否讲过。默认只练涨跌，费用另选。'],['第 26、27 题','第 26 题用数轴分清位置与总路程，确认空白原因再推。第 27 题考阅读新规则和连除，自选且不计入基础进度，不要求背新术语。'],['未纳入题库','六上后续的一元一次方程、线段与角，以及六下的比与比例、圆与扇形、可能性与统计图表、圆柱与圆锥、二元一次方程组。']].map(([a,b])=>`<div class="scopeLine"><b>${a}</b><span>${b}</span></div>`).join('')}
 <div class="note">五四学制的六、七年级属于第三学段，需注意学段衔接。课程标准所列学段目标不能直接当作某校 12 月的考试清单。这里的“自选”“综合”“先练”是家庭复习建议，难度和是否超出学校进度需要分别判断。</div>
 <h2>核对资料</h2><p class="small">学习记录只保存在当前浏览器中。</p>${sources.map(([a,url,b])=>`<div class="results">${ico('file')}<div><a href="${url}" target="_blank" rel="noopener noreferrer">${a} ↗</a><p>${b}</p></div></div>`).join('')}</section>`
}
function report(){
 let data=state.attempts.filter(a=>a.id!==27),total=core.filter(n=>listFor(n).length).length,passed=core.filter(i=>status(i).done).length,first=core.map(n=>listFor(n)[0]).filter(Boolean);
 const mix=(state.mixes||[]).flat();
 app.innerHTML=lead('家长报告','先看孩子卡在哪一步，再听孩子把理由讲出来。',go('log/new',ico('plus')+'记录新表现'))+`<div class="call"></div>
 <div class="topline2 spread"><h2>专项练习与小测</h2>${go('mix','三题小测 '+ico('next'),'flat')}</div><div class="sheet meters">${[['专项已练',total+' / 12'],['专项首次独立答对',total?first.filter(x=>x.ind).length+' / '+total:'待练习'],['隔周独立通过',passed+' / 12'],['小测做对',mix.length?mix.filter(x=>x.ok).length+' / '+mix.length:'未小测']].map(([t,n])=>`<div><small>${t}</small><h2>${n}</h2></div>`).join('')}</div>
 <p class="small topspace">12 类含待确认的第 26 题。第 25 题费用练习和第 27 题单列。先学讲解后第一次无提示答对，只说明当次会做。学校能否独立运用，要用后续记录验证。</p>
 <div class="topline2 spread"><h2>按题型追踪</h2><a href="#paper">核对原卷 ${ico('next')}</a></div>
 <div class="sheet list checks">${marked.map(n=>{
 const s=status(n),l=listFor(n),p=related(n),proof=p[0],tryMix=mix.filter(x=>x.id===n),last=l.at(-1);
 return `<details><summary><span class="small">第 ${n} 题</span><div><b>${nameOf(n)}</b><small>${n===27?'自选　':blocked(n)?'空白原因待核　':''}${last?md(last.date)+' · '+resultName(last):'暂无专项作答'}${proof?'　·　'+md(proof.date)+(proof.links[n]==='hit'?' 同类做对':' 同类又错'):''}</small></div>${tag(s.due>day()?md(s.due)+' 再练':s.done?'已复测':s.again?'优先回看':last?s.txt:'待验证',s.again)}${ico('next')}</summary>
 <div class="detail"><p>${esc(guide[n].seen)}</p><p><b>家长追问　</b>${oral[n]}</p>${n>=26?reasonsFor(n):''}${[17,18].includes(n)?parentProof(n-17):''}
 ${l.length?'<h3 class="topspace">专项记录</h3>'+l.slice().reverse().map(r=>`<div class="results"><div><b>${esc(r.date)}　${phases[r.phase]} · ${resultName(r)}${r.corrected?" · 已订正":""}</b><p>${esc(cardFor(n,r.seed).q)}</p><p>首答　${esc(r.values.join('，'))}　参考　${esc(cardFor(n,r.seed).answers.join('，'))}</p>${!r.ok&&r.marks?'<p>可以追问　'+esc(targeted(n,cardFor(n,r.seed),r))+'</p>':''}${!r.ok&&!r.corrected&&r.marks?go('review/'+n+'/train-'+l.indexOf(r),'重新订正','flat'):''}</div></div>`).join(''):''}
 ${mixHistory(n)}${tryMix.length?'<p>三题小测共出现 '+tryMix.length+' 次，做对 '+tryMix.filter(x=>x.ok).length+' 次。</p>':''}
 ${p.length?p.map(e=>`<p>${esc(e.date)}　${esc(e.title)} · ${e.links[n]==='hit'?'独立做对':'再次出错'}</p>`).join(''):'<p class="small">尚未记录后续学校同类题表现。</p>'}
 ${go('lesson/'+n,'听原理')+' '+go('train/'+n,'查看练习','flat')}</div></details>`
 }).join('')}</div><div class="note">家庭复习采用两次间隔检查。同类题独立做对 2 天后换情境，再独立做对 7 天后复测。答错或看提示后，隔天换一道同类题。后续学校记录若标明“又错”，会重新进入优先队列。小测独立统计。${state.supplement?.length?'第 25 题自选费用练习已做 '+state.supplement.length+' 次。':''}</div>`
}

function englishArchive(){
 const list=Object.entries(state.english?.sheets||{}),draft=list.find(([key,row])=>/^[1-6]-[0-9A-Z]{10}$/.test(key)&&row.draft);
 const graded=list.filter(([,row])=>Object.keys(row.grades||{}).length).length;
 const summary=list.length?'已保存 '+list.length+' 套，已批改 '+graded+' 套'+(draft?'。卷号 '+esc(draft[0])+' 有暂存的批改。':'。'):'按单元出卷，输入卷号可重开学生卷与家长解析。';
 return `<div class="paper-line ar-en-sheets"><div><h3>英语单元卷</h3><p class="small">${summary}</p></div><div class="row wrap">
  ${draft?go('english/'+draft[0][0]+'/sheet-'+draft[0],'继续批改'):go('report/english','查看英语复习','flat')}
  ${go('english/1/sheets',ico('book')+'英语纸卷')}</div></div>`
}
function archive(f, id) {
  const subjects = ['数学','语文','英语','科学','历史','地理','道德与法治','体育与健康','音乐','美术','信息科技','劳动','其他'];
  const kinds = ['考试','作业','日常'];
  const topics = [...marked].sort((a,b)=>a-b);
  const media = ['image/png','image/jpeg','image/webp','image/gif','application/pdf'];
  const selected = archive.filter || '全部科目';
  const editing = f === 'edit', adding = f === 'new';
  const old = editing && state.extra.find(r=>r.id===String(id));
  const buttons = (action,label,cls='',attrs='') => `<button type="button" class="btn ${cls}" data-log="${action}" ${attrs}>${label}</button>`;
  const options = (items,value) => items.map(t=>`<option${t===value?' selected':''}>${esc(t)}</option>`).join('');
  const find = q=>root.querySelector(q);
  const root = document.createElement('div');
  root.id = 'archivePage';
  app.innerHTML = '';
  app.append(root);
  const banner = '<p role="status" id="ar-notice" class="note" hidden></p>';
  const notice = (text,error=false) => {
    const p = find('#ar-notice');
    if (!p) return;
    p.textContent = text;
    p.hidden = !text;
    p.classList.toggle('ar-error',error);
    if (error && p.isConnected) p.scrollIntoView({block:'nearest'});
  };
  function list() {
    const filter = find('[data-log="filter"]').value;
    const rows = state.extra.filter(r=>filter==='全部科目'||filter===r.subject)
      .sort((a,b)=>b.date.localeCompare(a.date)||b.stamp-a.stamp);
    const base = ['数学','全部科目'].includes(filter);
    find('#ar-count').textContent = (rows.length + Number(base))+' 条';
    find('#ar-rows').innerHTML = rows.map(r=>{
      const tid = esc(r.id);
      const links = topics.filter(i=>r.links?.[i]).map(i=>tag(`第 ${i} 题 · ${r.links[i]==='miss'?'又错':'独立做对'}`,r.links[i]==='miss')).join('');
      const score = r.score !== '' && r.score != null ? `<strong class="ar-score">${esc(r.score)}${r.total?' / '+esc(r.total):' 分'}</strong>` : '';
      const files = (r.attachments || []).map((m,i)=>buttons('preview',ico('file')+esc(m.name),'ar-file',`data-record="${tid}" data-n="${i}"`)).join('');
      return `<article class="sheet record">
        <div class="spread"><div class="row wrap">${tag(esc(r.subject))}<span class="sub">${esc(r.kind)}　${esc(r.date)}${r.date>day()?" · 日期在未来，请核对":""}</span></div>${score}</div>
        <h3>${esc(r.title)}</h3>${r.note?`<p class="ar-note">${esc(r.note)}</p>`:''}
        ${links?`<div class="row wrap ar-tags">${links}</div>`:''}
        ${files?`<div class="row wrap ar-tags">${files}</div>`:''}
        <div class="row ar-actions">${go('log/edit/'+tid,'编辑','flat')}${buttons('remove','删除','flat warn',`data-record="${tid}"`)}</div>
      </article>`;
    }).join('') + (base?`<article class="sheet record">
      <div class="spread"><div class="row wrap">${tag('数学')}<span class="sub">考试　12 月</span></div><span class="small">原始试卷</span></div>
      <h3>六年级第一学期数学阶段测试卷</h3>
      <p>家长标出了 13 道题，逐题查看思路和复习建议。</p>
      <div class="ar-actions">${go('overview','查看月考分析 '+ico('next'),'flat')}</div>
    </article>`:rows.length?'':`<div class="sheet pad"><h3>还没有${esc(filter)}记录</h3><p class="sub">添加一份作业或一次测验，记录当时的想法。</p></div>`);
  }
  function index() {
    root.innerHTML = lead('学习档案','按科目记录考试、作业和日常学习。','<div class="row wrap">'+englishDesk.entry()+go('log/new',ico('plus')+'新增记录','primary')+'</div>') + banner +
      `<section class="study-papers sheet archive-papers">${paperLine(practiceExam.history())}${englishArchive()}</section><div class="cols"><section><div class="spread ar-filter">
        <h2>学习记录 <span class="small" id="ar-count"></span></h2>
        <select aria-label="按科目筛选" data-log="filter">${options(['全部科目',...subjects],selected)}</select>
      </div><div id="ar-rows"></div></section>
      <aside class="sheet pad ar-aside">
        <h2>家庭备份</h2>
        <p>记录保存在当前浏览器。换设备或清理浏览器前，请先导出备份。</p>
        ${buttons('backup','导出全部记录','primary')}
        <div class="ar-data-row">${buttons('verify','检查备份')}${buttons('restore','恢复备份')}</div>
        <input type="file" data-log="inspect" hidden accept=".json,application/json">
        <input type="file" data-log="json" hidden accept=".json,application/json">
        <p class="small">选“检查备份”可对照本机和文件里的记录数。照片和 PDF 请另存原件。</p>
        <hr class="cut">
        <h3>新试卷里还有同类题吗？</h3><p>记录数学学习时，按 12 月卷的题型勾选结果。再次做错的题型会影响复习顺序。</p>
        ${go('report/school','查看各科成绩 '+ico('next'),'flat')} ${go('report','查看家长报告 '+ico('next'),'flat')}
      </aside></div>`;
    list();
    if (archive.flash) {
      notice(archive.flash, !localOK);
      archive.flash = '';
    }
  }
  function formPage() {
    if (editing && !old) {
      root.innerHTML = lead('未找到这条记录','这条记录可能已被删除。',go('log','返回档案'));
      return;
    }
    const r = old || {subject:selected==='全部科目'?'数学':selected,kind:'考试',date:day(),links:{}};
    const files = (r.attachments||[]).map(m=>`<label class="ar-remove"><input type="checkbox" name="remove" value="${esc(m.key)}">移除 ${esc(m.name)}</label>`).join('');
    const checks = topics.map(i=>{
      const title = '第 '+i+' 题 · '+nameOf(i);
      const controls = [['','未记'],['hit','独立做对'],['miss','又错']].map(([value,label])=>
        `<label><input name="topic${i}" type="radio" value="${value}"${(r.links?.[i]||'')===value?' checked':''}>${label}</label>`).join('');
      return `<div class="ar-topic" role="group" aria-label="${esc(title)}"><span>${esc(title)}</span><div class="ar-choices">${controls}</div></div>`;
    }).join('');
    root.innerHTML = lead(editing?'编辑学习记录':'新增学习记录','写下孩子做对了什么，还有哪一步需要一起看。',go('log',ico('prev')+'返回档案','flat')) +
      `<form id="ar-form" class="ar-form">
        <section class="sheet pad ar-basic">
          <h2>学习内容</h2>
          <div class="log">
            <label>科目<select name="subject" data-log="subject">${options(subjects,r.subject)}</select></label>
            <label>类型<select name="kind">${options(kinds,r.kind)}</select></label>
            <label class="ar-full">标题<input required name="title" placeholder="例如，12 月数学周练" value="${esc(r.title)}"></label>
            <label class="ar-full">日期（不晚于今天）<input type="date" required name="date" min="1000-01-01" max="${day()}" value="${esc(r.date)}"></label>
            <label>得分（选填）<input name="score" inputmode="decimal" type="number" step="any" min="0" value="${esc(r.score)}"></label>
            <label>满分（选填）<input name="total" inputmode="decimal" type="number" step="any" min="0" placeholder="例如，100" value="${esc(r.total)}"></label>
            <label class="ar-full">备注（选填）<textarea rows="3" name="note" placeholder="试卷题号、当时的想法、下次想试的方法…">${esc(r.note)}</textarea></label>
            <label class="ar-full">试卷或作业附件（选填）<input name="files" type="file" multiple accept="${media.join(',')}"></label>
          </div>
          ${files}
          <p class="small">可多选 JPG、PNG、WebP、GIF 或 PDF。仅存本机浏览器，备份不含原件。</p>
        </section>
        <section id="ar-topics" class="sheet pad">
          <h2>对照 12 月卷的题型</h2>
          <p class="sub">只标记本次出现的同类题。有提示才做对、没考或拿不准的，都留在“未记”。</p>
          ${checks}
        </section>
        <div class="ar-bottom">${banner}
          <div class="spread"><span id="ar-summary" class="sub" role="status"></span>
            <div class="row">${go('log','取消','flat')}<button type="submit" data-log="save" class="btn primary">保存记录</button></div>
          </div>
        </div>
      </form>`;
    updateTopicPanel();
  }
  function updateTopicPanel() {
    const form = find('#ar-form');
    const isMath = form.elements.subject.value==='数学';
    find('#ar-topics').hidden = !isMath;
    form.classList.toggle('ar-single',!isMath);
    const n = val=>form.querySelectorAll('.ar-choices input:checked[value="'+val+'"]').length;
    find('#ar-summary').textContent = isMath ? `独立做对 ${n('hit')} 类，又错 ${n('miss')} 类` : '仅作学科学习记录';
  }

  // One transaction for each batch of original files. JSON contains only the descriptors.
  function mediaStore(action, records) {
    return new Promise((resolve,reject)=>{
      const request = indexedDB.open(key+'.attachments',1);
      request.onupgradeneeded = ()=>request.result.createObjectStore('media');
      request.onerror = request.onblocked = ()=>reject(new Error('无法打开本地附件库'));
      request.onsuccess = ()=>{
        const db = request.result;
        try {
          const tx = db.transaction('media',action==='get'?'readonly':'readwrite');
          const store = tx.objectStore('media');
          const operations = records.map(m=>action==='put'?store.put(m.blob,m.key):store[action](m.key));
          tx.oncomplete = ()=>resolve(operations.map(op=>op.result));
          tx.onerror = tx.onabort = ()=>reject(new Error('附件操作失败'));
        } catch(err) { reject(err); }
        finally { db.close(); }
      };
    });
  }
  async function detectType(file) {
    const bytes = new Uint8Array(await file.slice(0,12).arrayBuffer());
    const at = (s,i=0)=>String.fromCharCode(...bytes.slice(i,i+s.length))===s;
    if (at('%PDF-')) return 'application/pdf';
    if (at('\x89PNG\r\n\x1a\n')) return 'image/png';
    if (at('\xff\xd8\xff')) return 'image/jpeg';
    if (at('RIFF') && at('WEBP',8)) return 'image/webp';
    if (at('GIF87a')||at('GIF89a')) return 'image/gif';
    throw new Error('不支持的文件');
  }
  async function preview(m) {
    try {
      const [blob] = await mediaStore('get',[m]);
      if (!blob || await detectType(blob)!==m.type) throw new Error('找不到附件');
      if (!root.isConnected) return;
      const url = URL.createObjectURL(blob.slice(0,blob.size,m.type));
      const modal = document.createElement('dialog');
      modal.className = 'ar-preview';
      modal.setAttribute('aria-label','查看附件');
      modal.innerHTML = `<div class="spread"><strong>${esc(m.name)}</strong><form method="dialog"><button class="btn" type="submit">关闭</button></form></div>
        ${m.type==='application/pdf'?'<p>使用浏览器的 PDF 阅读器查看原件。</p><a class="btn primary" target="_blank" rel="noopener noreferrer">打开 PDF</a>':'<img alt="已归档的学习附件">'}
        <a class="btn flat" download>保存原件</a>`;
      modal.querySelectorAll('a').forEach(a=>a.href=url);
      modal.querySelector('a[download]').download = m.name;
      const img = modal.querySelector('img');
      if (img) {
        img.onerror = ()=>img.replaceWith(document.createTextNode('图片无法预览，可以保存后在本机查看。'));
        img.src = url;
      }
      modal.addEventListener('close',()=>{ URL.revokeObjectURL(url); modal.remove(); },{once:true});
      window.addEventListener('hashchange',()=>modal.close(),{once:true});
      document.body.append(modal);
      modal.showModal();
    } catch { notice('当前浏览器找不到这份附件，请在原设备查看，或编辑记录重新添加原件。',true); }
  }
  async function commit(form) {
    const data = new FormData(form);
    const text = k=>String(data.get(k)||'').trim();
    if (!text('title')) return notice('请填写记录标题。',true);
    const recordDate=text('date');
    if (!recordDate || recordDate>day() || day(new Date(recordDate+'T12:00:00'))!==recordDate)
      return notice('请填写今天或更早的实际日期。',true);
    if (text('total') && (+text('total')<=0 || +text('score')>+text('total'))) return notice('满分应大于 0，且不能低于得分。',true);
    const links = {};
    if (text('subject')==='数学') for (const i of topics) {
      const result = text('topic'+i);
      if (result) links[i] = result;
    }
    const stamp = Date.now();
    const removed = (old?.attachments||[]).filter(m=>data.getAll('remove').includes(m.key));
    const kept = (old?.attachments||[]).filter(m=>!removed.includes(m));
    const uploads = [];
    try {
      for (const file of form.elements.files.files) {
        const type = await detectType(file);
        const uid = Array.from(crypto.getRandomValues(new Uint32Array(4)),part=>part.toString(16).padStart(8,'0')).join('');
        uploads.push({key:uid,name:file.name,type,size:file.size,blob:file.slice(0,file.size,type)});
      }
    } catch { return notice('有附件无法读取。请改选照片或 PDF，也可以清空附件后只保存文字。',true); }
    if (uploads.length) {
      try { await mediaStore('put',uploads); }
      catch { return notice('附件未能写入当前浏览器。可检查存储空间，或清空附件后只保存文字。',true); }
    }
    if (!root.isConnected) {
      if (uploads.length) await mediaStore('delete',uploads).catch(()=>{});
      return;
    }
    let uid = old?.id || String(stamp);
    while (!old && state.extra.some(r=>r.id===uid)) uid = String(Number(uid)+1);
    const sameDay=old && old.subject===text('subject') && old.date===recordDate;
    const sameLinks=sameDay && JSON.stringify(old.links)===JSON.stringify(links);
    const linkTimes={};
    for (const [i,v] of Object.entries(links)) {
      linkTimes[i]=sameDay && old.links?.[i]===v ? schoolLinkTime(old,i) : stamp;
    }
    const record = {id:uid,title:text('title'),subject:text('subject'),date:text('date'),kind:text('kind'),
      score:text('score'),total:text('total'),note:text('note'),links,stamp:sameLinks?old.stamp:stamp,
      ...(Object.keys(linkTimes).length?{linkTimes}:{}),
      attachments:[...kept,...uploads.map(({blob,...meta})=>meta)]};
    state.extra = [record,...state.extra.filter(r=>r.id!==uid)];
    const persisted = save();
    archive.filter = selected==='全部科目'?selected:record.subject;
    archive.flash = persisted ? '学习记录已保存。' : '本次记录仅在当前页面保留，请在离开前导出备份并另存附件。';
    if (persisted && removed.length) await mediaStore('delete',removed).catch(()=>{ archive.flash += ' 原附件未能从本机清除。'; });
    if (root.isConnected) location.hash = 'log';
  }
  function exportData() {
    readOtherStudyTab();downloadStudyData(root);
    notice('已请求下载全部科目的记录和练习进度。请确认下载成功，照片和 PDF 须另存原件。');
  }
  function checkBackup(raw) {
    const check = b=>{if (!b) throw new Error('记录格式不正确');};
    const obj = r=>r && typeof r==='object' && !Array.isArray(r);
    const validDate = t=>typeof t==='string' && /^\d{4}-\d{2}-\d{2}$/.test(t) && day(new Date(t+'T12:00:00'))===t;
    const nat = x=>Number.isSafeInteger(x) && x>=0;
    const backup = JSON.parse(raw,(k,v)=>{
      check(!['__proto__','prototype','constructor'].includes(k));
      if (typeof v==='number') check(Number.isFinite(v));
      return v;
    });
    check(obj(backup) && backup.v===2 && Array.isArray(backup.extra) && Array.isArray(backup.attempts));
    const parsed = {...fresh(),...backup};
    for (const k of ['thinking','reasons','pending','viewed','proof','mistakes','initial']) check(obj(parsed[k]));
    check(parsed.exam===''||validDate(parsed.exam)&&parsed.exam>='2026-12-17'&&parsed.exam<='2027-01-22');
    // Values not rendered by the archive stay data, never imported markup.
    function safeTree(node,depth=0) {
      check(depth<20);
      if (typeof node==='string') check(!/<[A-Za-z!/?]|(?:^|\s)(?:javascript|data|vbscript):/i.test(node));
      else if (node && typeof node==='object') for (const [k,v] of Object.entries(node)) {
        check(/^[\w.-]+$/.test(k));
        safeTree(v,depth+1);
      }
    }
    const {extra,dec26,gaps,reel,english,...other} = parsed;englishDesk.validate(english,check,obj,validDate);validateReel(reel,check,nat,obj,validDate);validateGap(gaps,check,nat,obj,validDate);validateDesk(dec26,check,nat,obj,validDate);validateBasics(parsed.basics,check,obj,validDate);
    check(parsed.papers==null||Array.isArray(parsed.papers)&&parsed.papers.every(p=>practiceExam.valid(p,true)&&validDate(p.date)));
    const {thinking,...general}=other;
    safeTree(general);
    for(const [k,h] of Object.entries(thinking)){
      check(obj(h)&&Array.isArray(h.choices));
      safeTree({[k]:{...h,choices:h.choices.map(c=>{
        check(obj(c)&&(c.own==null||typeof c.own==='string'&&c.own.length<=100));
        return {...c,own:''}
      })}})
    }
    check(parsed.restoredAt==null||nat(parsed.restoredAt));
    const stage = a=>nat(a.phase) && a.phase<=2 && nat(a.seed);
    function attempt(a,mixed=false) {
      check(obj(a) && topics.includes(a.id) && nat(a.seed) && validDate(a.date) && nat(a.time));
      if (!mixed) check(stage(a) && typeof a.ind==='boolean');
      check(typeof a.ok==='boolean' && Array.isArray(a.values));
      if (a.marks!=null) check(Array.isArray(a.marks) && a.marks.every(m=>typeof m==='boolean'));
      check(a.values.every(x=>['number','string'].includes(typeof x)));
    }
    check(parsed.fees==null || nat(parsed.fees));
    check(parsed.supplement==null || Array.isArray(parsed.supplement));
    check(parsed.mixes==null || Array.isArray(parsed.mixes));
    for (const a of parsed.attempts) attempt(a);
    for (const a of parsed.supplement||[]) attempt(a);
    for (const batch of parsed.mixes||[]) {
      check(Array.isArray(batch));
      for (const a of batch) attempt(a,true);
    }
    for (const [k,p] of Object.entries(parsed.pending)) {
      check(topics.includes(+k) && obj(p) && stage(p) && (!p.due||validDate(p.due)));
      check(p.i==null || p.i===Number(k));
    }
    for (const x of Object.values(parsed.reasons)) check(nat(x) && x<reasonChoices.length);
    for (const [k,h] of Object.entries(parsed.thinking)) {
      check(['0','1'].includes(k) && obj(h) && Array.isArray(h.tries) && Array.isArray(h.choices) && Array.isArray(h.checks));
      check(h.last==null || nat(h.last) && h.last<=5);
      check(h.tries.every(t=>Array.isArray(t) && t.every(Number.isFinite)));
      check(h.choices.every(c=>obj(c) && nat(c.id) && c.id<=5));
      check(h.review==null || ['','独立讲清','提醒后讲清','还需要再讲'].includes(h.review));
    }
    const ids = new Set(), fileIds = new Set();
    parsed.extra = extra.map(r=>{
      check(obj(r) && typeof r.id==='string' && /^\d+$/.test(r.id) && !ids.has(r.id));
      ids.add(r.id);
      check(subjects.includes(r.subject) && kinds.includes(r.kind) && typeof r.title==='string' && r.title.trim());
      check(validDate(r.date) && nat(r.stamp) && obj(r.links) && (r.note==null||typeof r.note==='string'));
      const links = {};
      for (const [k,v] of Object.entries(r.links)) {
        check(r.subject==='数学' && topics.includes(+k) && String(+k)===k && ['hit','miss'].includes(v));
        links[k]=v;
      }
      if (r.linkTimes!==undefined) {
        check(obj(r.linkTimes));
        for (const [i,t] of Object.entries(r.linkTimes)) check(Object.hasOwn(links,i)&&nat(t));
      }
      const attachments = (r.attachments||[]).map(m=>{
        check(obj(m) && typeof m.key==='string' && /^[a-f0-9]{32}$/.test(m.key) && !fileIds.has(m.key));
        check(typeof m.name==='string' && nat(m.size) && media.includes(m.type));
        fileIds.add(m.key);
        return {key:m.key,name:m.name,type:m.type,size:m.size};
      });
      for (const v of [r.score,r.total]) if (v!=null && v!=='') {
        check(['string','number'].includes(typeof v) && Number.isFinite(+v) && +v>=0);
      }
      return {id:r.id,title:r.title,date:r.date,subject:r.subject,kind:r.kind,stamp:r.stamp,note:r.note||'',
        score:String(r.score??''),total:String(r.total??''),links,attachments,...(r.linkTimes?{linkTimes:r.linkTimes}:{})};
    });
    return parsed;
  }
  function backupCounts(data){
    const values=obj=>Object.values(obj||{}),num=list=>Array.isArray(list)?list.length:0;
    const total=(list,fn)=>values(list).reduce((n,item)=>n+fn(item),0);
    const extra=data.extra||[],eng=data.english||{},sheets=values(eng.sheets);
    return [
      ['自行登记的学习记录',num(extra)],
      ['数学原题作答',total(data.dec26?.data,r=>total(r?.parts,p=>num(p?.tries)))],
      ['数学基础练习作答',total(data.basics,g=>total(g,num))],
      ['数学专项作答',num(data.attempts)],
      ['数学纸卷',num(data.papers)],
      ['数学纸卷批改',values(data.papers).filter(p=>Array.isArray(p?.missed)).length],
      ['英语线上作答',total(eng.log,num)],
      ['英语表达练习',values(eng.writing).filter(s=>s?.trim()).length],
      ['英语纸卷',sheets.length],
      ['英语纸卷批改',total(sheets,s=>values(s?.grades).length)],
      ['附件信息（不含原件）',total(extra,r=>num(r.attachments))]
    ]
  }
  function inspectBackup(backup,name,stamp){
    const local=backupCounts(state),incoming=backupCounts(backup);
    const dialog=document.createElement('dialog');
    dialog.className='ar-preview';dialog.setAttribute('aria-labelledby','ar-preview-name');
    const smaller=incoming.some((r,j)=>r[1]<local[j][1]);
    dialog.innerHTML=`<h2 id="ar-preview-name">检查学习备份</h2>
     <p class="ar-file">${esc(name)}</p>
     <table><thead><tr><th scope="col">主要记录</th><th scope="col">本机</th><th scope="col">备份文件</th></tr></thead>
     <tbody>${local.map(([title,n],j)=>`<tr><th scope="row">${title}</th><td>${n}</td><td class="${incoming[j][1]<n?'ar-fewer':''}">${incoming[j][1]}</td></tr>`).join('')}</tbody></table>
     <p class="ar-preview-note">文件格式检查通过，当前记录未改变。${smaller?'有些记录比本机少，请先核对。':''}恢复会替换本机全部学习记录，照片和 PDF 需另存原件。</p>
     <div class="row"><button class="btn flat" type="button" data-verify="use">恢复这份备份</button><button class="btn primary" type="button" data-verify="close" autofocus>检查完毕</button></div>`;
    root.append(dialog);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    dialog.querySelector('[data-verify=close]').onclick=()=>dialog.close();
    dialog.querySelector('[data-verify=use]').onclick=()=>{dialog.close();applyBackup(backup,stamp)};
    dialog.showModal()
  }
  async function restore(file,previewOnly=false) {
    if(!file)return;
    readOtherStudyTab();
    let stamp;
    try{stamp=localStorage.getItem(key)}catch{stamp=undefined}
    let backup;
    try { backup=checkBackup(await file.text()) }
    catch {return notice('这份文件不是有效的知新备份，当前记录未改变。请使用本站导出的 JSON 文件。',true)}
    if(!root.isConnected)return;
    if(previewOnly)inspectBackup(backup,file.name,stamp);
    else applyBackup(backup,stamp)
  }
  function applyBackup(backup,stamp){
    const summary=data=>{
      const rows=backupCounts(data);
      return `${rows[0][1]} 条学习记录，${rows[4][1]} 套数学卷，${rows[8][1]} 套英语卷，${rows[6][1]} 次英语作答`
    };
    const before=backupCounts(state),smaller=backupCounts(backup).some((r,i)=>r[1]<before[i][1]);
    try{
      const current=()=>localStorage.getItem(key);
      const outdated=()=>notice('检查期间其他页面更新了记录。请重新核对备份，当前记录未改变。',true);
      if(current()!==stamp||saveConflict)return outdated();
      if(!confirm(`本机有 ${summary(state)}。\n备份有 ${summary(backup)}。\n\n${smaller?'备份中的部分记录比本机少。':''}恢复会覆盖当前全部进度和记录，照片及 PDF 原件不在备份中。确认恢复吗？`))return;
      if(current()!==stamp)return outdated();
      backup.restoredAt=Date.now();
      localStorage.setItem(key,JSON.stringify(backup));
      window.removeEventListener('beforeunload',warnStudyLoss);
      location.reload()
    }catch{notice('浏览器无法写入备份，请检查本地存储空间和权限。当前记录未改变。',true)}
  }


  if (adding || editing) formPage(); else index();
  root.addEventListener('change',e=>{
    const action=e.target.dataset.log;
    if (action==='filter') { archive.filter=e.target.value; list(); }
    if (action==='json'||action==='inspect') { restore(e.target.files[0],action==='inspect'); e.target.value=''; }
    if (action==='subject'||e.target.matches('.ar-choices input')) updateTopicPanel();
  });
  root.addEventListener('submit',async e=>{
    if (e.target.id!=='ar-form') return;
    e.preventDefault();
    e.stopPropagation();
    const submit = find('[data-log="save"]');
    if (submit.disabled) return;
    submit.disabled=true;
    try { await commit(e.target); }
    catch { notice('保存时遇到问题。请保留原件并重试。',true); }
    finally { submit.disabled=false; }
  });
  root.addEventListener('click',async e=>{
    const button = e.target.closest('button[data-log]');
    if (!button) return;
    const {log,record,n}=button.dataset;
    if (log==='backup') exportData();
    if (log==='verify') find('[data-log="inspect"]').click();
    if (log==='restore') find('[data-log="json"]').click();
    if (!record) return;
    const r=state.extra.find(row=>row.id===record);
    if (!r) return;
    if (log==='preview') return preview(r.attachments[Number(n)]);
    if (log==='remove' && confirm('删除“'+r.title+'”和这条记录的本机附件吗？已完成的练习记录会保留。')) {
      state.extra=state.extra.filter(row=>row.id!==record);
      const persisted=save();
      list();
      notice(persisted?'记录已删除。':'仅在本次打开期间移除了这条记录。',!persisted);
      if (persisted && r.attachments?.length) {
        try { await mediaStore('delete',r.attachments); }
        catch { notice('记录已删除，但原附件未能从浏览器中清除。',true); }
      }
    }
  });
}

const originalMathLabels={
 1:['三','x 乘以括号里的 x 加一','m 加 n，等于 n 加 m','二分之一乘以 y'],
 2:['三又六分之一','负七的绝对值的相反数','负零点一','负七分之二十二的相反数','负一百','零','零点二一三，二一三循环','三点一四','四个','五个','六个','七个'],
 3:['方框里的数乘以负二，等于一','二分之一','二','负二','负二分之一'],
 4:['十八乘以 b','一又四分之一和 x 写在一起','负号后面的分式，分母是 a 的平方，分子是 b','m 和二 n 之间的符号待核对'],
 5:['四十二','四十九','七的六次方','七的七次方'],
 6:['m','m 加二的和除以六，单位为组','m 减二的差除以六，单位为组','m 除以六的商加二，单位为组','m 除以六的商减二，单位为组'],
 8:['等于二乘二乘三','等于二乘三乘三'],
 9:['负二','一又三分之二'],
 12:['负三分之一加二分之一，等于几','负一的平方的相反数，等于几','零点一二五的八次方，乘以负八的八次方，等于几'],
 13:['a 加 b 的和的平方，再加上 c 和 d 的积，等于几'],
 15:['x 减一的差的绝对值，加上 y 加三的和的绝对值，等于零','y 减 x，再减去二分之一'],
 16:['左边是负四又三分之二。中间填比较符号。右边是负四又四分之三的绝对值的相反数'],
 18:['线段 M N 的长度','点 Q 到点 A 的距离，加上点 Q 到点 B 的距离，等于五'],
 19:['负三点一九，加上二又二十一分之十九，加上负六点八一，再减去负二又二十一分之二'],
 20:['二十四除以负三分之一，减去三的平方与负二的立方的乘积'],
 21:['负十二分之十一加四分之三的和，乘以四的平方的相反数。再加上二又三分之一除以负三又二分之一的商'],
 22:['负四十八，乘以括号里的数。括号里是六分之五减一，加上十二分之七，再减去八分之一'],
 23:['小括号里，三 a 减二 b，减 c。减去中括号里的式子，六 b 减四 c，减去二乘以 a 加 b 的和。中括号外，再减去 a','a 等于负二分之一','b 等于负一','c 等于二'],
 24:['x 等于二'],
 27:['二除以二再除以二','四个负三从左到右依次相除','二的圈三次方','负三的圈四次方','a 的圈 n 次方','二的圈次方，上标待核对，等于几','负三的圈次方，上标待核对，等于几','三的圈四次方等于四的圈次方，右边上标待核对','十二的平方，除以负三分之一的圈次方，乘以负二分之一的圈次方，减去负三分之一的圈次方，再加三的立方。三个圈内的上标均待核对']
};
function originalPrint(i,readable=false){
  const cue=(j,value)=>readable?`<span data-rd="${j}">${value}</span>`:value;
  const optionStart=({1:1,3:2,4:1,6:3})[i];
  let mathIndex=0;
  const m=x=>{
    const label=originalMathLabels[i]?.[mathIndex++];
    return `<span class="rp-math"${label?' role="math" aria-label="'+esc(label)+'"':''}>${x}</span>`
  };
  const v=x=>`<i class="rp-var">${x}</i>`;
  const f=(a,b)=>`<span class="rp-frac"><span class="rp-top">${a}</span><span class="rp-bot">${b}</span></span>`;
  const pow=(x,n)=>`${x}<sup class="rp-pow">${n}</sup>`;
  const circ=(x,n='?')=>`${x}<sup class="rp-exp${n==='?'?' rp-unclear':''}">${n}</sup>`;
  const par=x=>`<span class="rp-bracket">(</span>${x}<span class="rp-bracket">)</span>`;
  const abs=x=>`<span class="rp-abs">${x}</span>`;
  const blank=(len=4)=>`<span class="rp-blank" style="width:${len}em" aria-label="填空"></span>`;
  const p=x=>`<div class="rp-line">${x}</div>`;
  const flag=x=>`<div class="rp-check">待核 · ${x}</div>`;
  const opt=(items,list=false)=>`<div class="rp-opts${list?' rp-list':''}">${items.map((x,k)=>`<div class="rp-opt"${readable&&optionStart?` data-rd="${optionStart+k}"`:'' }><span class="rp-key">${'ABCD'[k]}.</span><span class="rp-value">${list?x:m(x)}</span></div>`).join('')}</div>`;
  const sub=(k,x)=>`<div class="rp-sub"><span class="rp-seq">（${k}）</span><span class="rp-value">${x}</span></div>`;
  const calc=x=>p('计算')+`<div class="rp-eq">${m(x)}</div>`;
  const svg=(name,w,h,label,g)=>`<svg class="rp-fig rp-${name}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  const txt=(x,y,z,italic=false)=>`<text class="rp-text${italic?' rp-italic':''}" text-anchor="middle" x="${x}" y="${y}" fill="#153d37">${z}</text>`;
  const line=(x,y,X,Y,w=2)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#153d37" stroke-width="${w}" stroke-linecap="round"/>`;
  function sticks(){
    let g='';
    [39,154,321].forEach((x,k)=>{
      for(let j=0;j<=k+1;j++){
        const X=x+42*j;
        g+=line(X,15,X,51,4);
        if(j<=k)g+=line(X+3,12,X+39,12,4)+line(X+3,54,X+39,54,4);
      }
      g+=txt(x+21*(k+1),86,[4,7,10][k]+' 根');
    });
    return svg('sticks',530,96,'一、二、三个相邻的正方形，分别用四根、七根、十根小棒',g+txt(494,39,'……'));
  }
  function area(){
    let g='<polygon points="25,35 147,35 269,80 269,157" fill="#b7d8cd"/><path d="M25 35H269V157H25Z M25 35L269 157M147 35L269 80" fill="none" stroke="#153d37" stroke-width="2.1"/>';
    const dim=(x,y,X,Y,d,z)=>{
      const hor=y===Y;
      const a=hor?0:1,b=hor?1:0;
      let st=line(x,y,X,Y,1.3);
      for(const [u,w,dir] of [[x,y,1],[X,Y,-1]]){
        st+=line(u-a*5,w-b*5,u+a*5,w+b*5,1.4);
        for(const k of [-1,1])st+=line(u,w,u+dir*b*6+a*3*k,w+dir*a*6+b*3*k,1.4);
      }
      return st+txt((x+X)/2+a*d,(y+Y)/2+b*d+a*6,z,z==='x');
    };
    g+=dim(25,23,147,23,-6,6)+dim(25,170,269,170,20,12)+dim(16,35,16,157,-11,6)+dim(281,80,281,157,15,'x');
    return svg('area',310,196,'长方形长十二、宽六，阴影为左上角、上边距左端六的点、右边距底边 x 的点及右下角所围成的四边形',g);
  }
  function axis(){
    let g=line(10,34,532,34)+'<path fill="#153d37" d="M544 34L530 29L532 34L530 39Z"/>';
    for(let k=-6;k<=6;k++)g+=line(270+k*40,26,270+k*40,34,1.7)+txt(270+k*40,60,k<0?'−'+(-k):k);
    g+='<circle cx="270" cy="34" r="4" fill="#153d37"/>'+txt(270,19,'C',true);
    return svg('axis',554,69,'从负六到六的数轴，C 点为原点',g);
  }
  function table(){
    return '<table class="rp-table" aria-label="本周每日每股涨跌，单位为元">'+[['星期','一','二','三','四','五'],['每股涨跌','+4','−2','+4.5','−2.5','−3']].map((row,j)=>'<tr class="rp-row">'+row.map((z,k)=>j&&k?`<td class="rp-td"${readable?` data-rd="${k}"`:''}>${z}</td>`:'<th class="rp-th" scope="'+(j?'row':'col')+'">'+z+'</th>').join('')+'</tr>').join('')+'</table>';
  }
  const [a,b,c,d,x,y,n,r]=[...'abcdxynm'].map(v);
  const half=f(1,2),third=f(1,3),choice='（　　）';
  let q='';
  switch(Number(i)){
    case 1:q=p(cue(0,'下列各式中，不属于代数式的是'+choice))+opt(['3',x+'('+x+' + 1)',r+' + '+n+' = '+n+' + '+r,half+y]);break;
    case 2:q=p('在 '+['3'+f(1,6),'−|−7|','−0.1','−'+par('−'+f(22,7)),'−100','0','0.<span class="rp-dot">2</span>1<span class="rp-dot">3</span>','3.14'].map((z,j)=>cue(j+1,m(z))).join('、')+' 中，'+cue(0,'非负数的个数是'+choice))+opt(['4 个','5 个','6 个','7 个']);break;
    case 3:q=p(cue(0,'如果 '+m('□ × (−2) = 1'))+'，'+cue(1,'则“□”内应填的实数是'+choice))+opt([half,'2','−2','−'+half]);break;
    case 4:q=p(cue(0,'下列各式符合代数式书写规范的是'+choice))+opt(['18 × '+b,'1'+f(1,4)+x,'−'+f(b,pow(a,2)),r+' <span class="rp-unclear">?</span> 2'+n])+flag('D 项中两个字母项之间的运算符在照片中不清晰。');break;
    case 5:q=p('13 世纪数学家斐波那契的《计算书》中有这样一个问题：“'+cue(0,'在罗马有 7 位老妇人')+'，'+cue(1,'每人赶着 7 头毛驴')+'，'+cue(2,'每头驴驮着 7 只口袋')+'，'+cue(3,'每只口袋里装着 7 个面包')+'，'+cue(4,'每个面包附有 7 把餐刀')+'，'+cue(5,'每把餐刀有 7 只刀鞘')+'”，'+cue(6,'则刀鞘数为'+choice))+opt(['42','49',pow(7,6),pow(7,7)]);break;
    case 6:q=p(cue(0,m(r)+' 个学生按每 6 人一组分成若干组')+'，'+cue(1,'其中有一组少 2 人')+'，'+cue(2,'则共有'+choice))+opt([f(r+' + 2',6),f(r+' − 2',6),f(r,6)+' + 2',f(r,6)+' − 2'].map(z=>z+' 组'));break;
    case 7:q=p(cue(0,'在数轴上')+'，'+cue(1,'到原点的距离等于 5 个单位长度的点')+cue(2,'所表示的数是'+blank())+'。');break;
    case 8:q=p(cue(0,'甲数 '+m('= 2 × 2 × 3'))+'，'+cue(1,'乙数 '+m('= 2 × 3 × 3'))+'，'+cue(2,'甲数和乙数的最大公因数是'+blank())+'。');break;
    case 9:q=p(cue(0,m('−2')+' 的相反数是'+blank())+'，'+cue(1,m('1'+f(2,3))+' 的倒数是'+blank())+'。');break;
    case 10:q=p(cue(0,'用最简分数表示')+'　'+cue(1,'2 小时 25 分')+' '+cue(2,'= '+blank(5)+' 小时')+'。');break;
    case 11:q=p(cue(0,'如果把盈利 50 元记作 +50 元')+'，'+cue(1,'那么亏损 20 元记作'+blank()+'元')+'。');break;
    case 12:q=p('计算')+'<div class="rp-ops">'+['−'+third+' + '+half,'−'+pow('(−1)',2),pow('0.125',8)+' × '+pow('(−8)',8)].map((z,j)=>m(cue(j,z)+' = '+blank(2))).join('')+'</div>';break;
    case 13:q=p('已知 '+cue(0,a+'、'+b+' 互为相反数')+'，'+cue(1,c+'、'+d+' 互为倒数')+'，则 '+m(cue(2,pow('('+a+' + '+b+')',2))+' '+cue(3,'+ '+c+d)+' = '+blank())+'。');break;
    case 14:q=p(cue(0,'一个两位数，十位上的数字是 5')+'，'+cue(1,'个位上的数字是 '+a)+'，'+cue(2,'则这个两位数是'+blank(5))+'。');break;
    case 15:q=p('若 '+m(cue(0,'|'+x+' − 1|')+' '+cue(1,'+ |'+y+' + 3|')+' '+cue(2,'= 0'))+'，则 '+m(cue(3,y+' − '+x)+' '+cue(4,'− '+half))+' 的值是'+blank()+'。');break;
    case 16:q=p(cue(0,'比较大小')+'　'+m(cue(1,'−4'+f(2,3))+cue(3,blank(2))+cue(2,'−'+abs('−4'+f(3,4))))+'。'+cue(3,'（填“＞”“＜”或“＝”）'));break;
    case 17:q=p('如图，'+cue(0,'摆一个正方形要用 4 根小棒')+'，'+cue(1,'摆两个正方形要用 7 根小棒')+'。'+cue(2,'按此规律，摆 8 个正方形要用'+blank(3)+'根小棒')+'，'+cue(3,'摆 '+n+'（'+n+' 是正整数）个正方形需要'+blank(4)+'根小棒')+'。')+sticks();break;
    case 18:q=p(cue(0,'我们规定任意两点 '+v('M')+'、'+v('N')+' 之间的距离记作 '+m('|'+v('MN')+'|'))+'。'+cue(1,'已知点 '+v('A')+' 在数轴上，对应的数是 −4')+'，'+cue(2,'点 '+v('B')+' 在数轴上对应的数是 1')+'。'+cue(3,'如果点 '+v('Q')+' 在数轴上，而且满足 '+m('|'+v('QA')+'| + |'+v('QB')+'| = 5'))+'，'+cue(4,'请用不等式表示所有符合条件的点 '+v('Q')+' 所对应数 '+x+' 的范围'+blank(6))+'。');break;
    case 19:q=calc(cue(0,'−3.19')+' '+cue(1,'+ 2'+f(19,21))+' '+cue(2,'+ (−6.81)')+' '+cue(3,'− '+par('−2'+f(2,21))));break;
    case 20:q=calc(cue(0,'24 ÷ '+par('−'+third))+' '+cue(1,'−')+' '+cue(2,pow(3,2))+' '+cue(3,'× '+pow('(−2)',3)));break;
    case 21:q=calc(cue(0,par('−'+f(11,12)+' + '+f(3,4)))+' '+cue(1,'× (−'+pow(4,2)+')')+' '+cue(2,'+')+' '+cue(3,par('2'+third))+' '+cue(4,'÷ '+par('−3'+half)));break;
    case 22:q=calc(cue(0,'(−48) × ')+'<span class="rp-bracket">(</span>'+cue(1,f(5,6)+' − 1')+' '+cue(2,'+ '+f(7,12))+' '+cue(3,'− '+f(1,8))+'<span class="rp-bracket">)</span>');break;
    case 23:q=p(cue(0,'先化简，再求值'))+'<div class="rp-eq">'+m(cue(1,'(3'+a+' − 2'+b+' − '+c+')')+' '+cue(2,'− [')+cue(3,'6'+b+' − 4'+c+' − 2('+a+' + '+b+')]')+' '+cue(4,'− '+a))+'</div>'+p('其中 '+cue(5,m(a+' = −'+half))+'，'+cue(6,m(b+' = −1'))+'，'+cue(7,m(c+' = 2'))+'。');break;
    case 24:q='<div class="rp-layout"><div class="rp-words">'+p(cue(0,'如图所示是一个长方形。'))+sub(1,cue(1,'根据图中尺寸大小，用含 '+x+' 的代数式表示阴影部分的面积 '+v('S')+'。'))+sub(2,cue(2,'若 '+m(x+' = 2')+'，求 '+v('S')+' 的值。'))+'</div>'+area()+'</div>';break;
    case 25:q=p(cue(0,'股民小李上星期五记录某公司股票收盘价为每股 20 元。')+'下表为本周内每日该股票的涨跌情况。（单位为元，股市星期一至星期五开市，星期六、星期日休息。）')+table()+sub(1,'星期四收盘时，每股是多少元？')+sub(2,'已知小李买进股票时付了总交易额 1‰ 的手续费，卖出时还要付成交额 1‰（1‰ 读作千分之一）的手续费。如果小李以上周五的收盘价买入 1000 股，并以本周五收盘价全部卖出股票，他赚了或赔了多少钱？')+p('（温馨提示　股市有风险，入市需谨慎。）');break;
    case 26:q=p(cue(0,'某快递员骑摩托车从快递公司 '+v('C')+' 点出发，在一条东西向的街道上来回送包裹。')+cue(1,'先向东骑行 1 km 到达 '+v('D')+' 点')+'，'+cue(2,'继续向东骑行 4 km 到达 '+v('B')+' 点')+'，'+cue(3,'然后向西骑行 10 km 到达 '+v('A')+' 点')+'，'+cue(4,'最后回到 '+v('C')+' 点')+'。')+axis()+sub(1,'以 '+v('C')+' 点为原点，规定向东为正方向，请在数轴上表示出 '+v('A')+'、'+v('B')+'、'+v('D')+' 点的位置（用一个单位长度表示 1 km）。（3 分）')+sub(2,v('A')+' 点在出发点 '+v('C')+' 以'+blank(2)+'，'+blank(3)+'公里处。（2 分）')+sub(3,'如果摩托车每千米耗油 0.04 升，出发前摩托车油箱有 1 升汽油，快递员能否回到出发点？（4 分）');break;
    case 27:{
      const two=m('2 ÷ 2 ÷ 2'),neg=m('(−3) ÷ (−3) ÷ (−3) ÷ (−3)');
      q=p(cue(0,'规定')+'　'+cue(1,'求若干个相同的有理数（均不等于 0）的除法运算叫做除方。')+two+'，'+neg+' 等，类比有理数的乘方，我们把 '+cue(2,two+' 记作 '+m(circ(2,3))+'，读作“2 的圈 3 次方”')+'，'+neg+' 记作 '+m(circ('(−3)',4))+'，读作“(−3) 的圈 4 次方”。一般地，把 '+n+' 个 '+a+' 相除记作 '+m(circ(a,n))+'，读作“'+a+' 的圈 '+n+' 次方”。')+
      sub(1,'直接写出计算结果　'+m(circ(2)+' = '+blank(3))+'，'+m(circ('(−3)')+' = '+blank(3))+'。（4 分）')+
      sub(2,'关于除方，下列说法错误的是'+blank(3)+'。（2 分）')+
      opt(['任何非零数的圈 2 次方都等于 1','对于任何正整数 '+n+'，1 的圈 '+n+' 次方都等于 1',m(circ(3,4)+' = '+circ(4)),'负数的圈奇数次方结果是负数，负数的圈偶数次方结果是正数'],true)+
      sub(3,'算一算　'+m(pow(12,2)+' ÷ '+circ(par('−'+third))+' × '+circ(par('−'+half))+' − '+circ(par('−'+third))+' + '+pow(3,3))+'。（3 分）')+
      flag('圈内问号表示照片中难以辨认的上标，请对照纸卷。');
      break;
    }
  }
  return '<div class="rp-sheet"><div class="rp-item rp-q'+Number(i)+'">'+q.replace(/（([234] 分)）/g,'<span class="rp-points">（$1）</span>')+'</div></div>';
}

const retryBank = (() => {
  const fill = (label,q,answer,hint,why,optional=false) => ({label,q,answer,hint,why,...(optional ? {optional:true} : {})});
  const pick = (label,q,choices,index,hint,why,optional=false) => ({
    ...fill(label,q,choices[index],hint,why,optional),choices
  });
  return {
    1:[pick('选择','哪一项整体不属于代数式？',
      ['3','x(x＋1)','m＋n＝n＋m','(1/2)y'],2,
      '找找有没有符号把左右两个式子连在一起。',
      '单独一个数也能表示一个量。m＋n 和 n＋m 各是代数式，用等号连起来，整体就成了等式。')],
    2:[pick('选择','原题的八个数中，非负数有几个？',
      ['4 个','5 个','6 个','7 个'],1,
      '先化简带两个负号的数，再想想 0 算不算。',
      '−|−7|＝−7，−(−22/7)＝22/7。负数只有 −7、−0.1 和 −100。其余四个正数加上 0，一共 5 个。')],
    3:[pick('选择','□ × (−2)＝1，方框里应填什么数？',
      ['1/2','2','−2','−1/2'],3,
      '先判断乘积是正数时，两个因数的符号有什么关系。',
      '两数相乘得 1，说明它们互为倒数。把 −1/2 代回去，(−1/2) × (−2)＝1。')],
    4:[pick('概念核对','原卷 D 项符号待核。另问，1又1/4 与 x 相乘，哪项正确且符合代数式书写规范？',
      ['(5/4)x','(1/4)x','(4/5)x','1＋(1/4)x'],0,
      '先把带分数整个化成假分数。',
      '一个整体有 4 个四分之一，再加一个四分之一就是 5/4。把它作为系数写在 x 前面，得到 (5/4)x。',true)],
    5:[pick('选择','从 7 位老妇人一路数到刀鞘，刀鞘的总数是多少？',
      ['42','49','7⁶','7⁷'],2,
      '从“人”开始，每遇到一层就记一个 7。',
      '人、驴、口袋、面包、餐刀、刀鞘共六层。六个 7 相乘写作 7⁶，只数乘号会少算一次。')],
    6:[pick('选择','m 名学生按每组 6 人分组，只有一组少 2 人。一共有多少组？',
      ['(m＋2)/6 组','(m−2)/6 组','m/6＋2 组','m/6−2 组'],0,
      '给最后一组补齐空位，组数会改变吗？',
      '补上 2 人后，组数不变，m＋2 人恰好每组 6 人。用 16 人试一试，6、6、4 共三组，(16＋2)÷6＝3。')],
    7:[fill('原点左侧','到原点距离为 5 的点中，左边的点表示几？','-5',
      '从 0 往左走 5 格。','向左是负方向，左边的点表示 −5。它和原点之间有 5 格。'),
      fill('原点右侧','到原点距离为 5 的点中，右边的点表示几？','5',
      '从 0 改向右边走。','向右 5 格到 5。两边的点离 0 一样远，合起来写作 ±5。')],
    8:[fill('最大公因数','甲数＝2×2×3，乙数＝2×3×3，最大公因数是多少？','6',
      '把两行里的相同质因数一一配对。','能配成一对 2 和一对 3，各取一个相乘得 6。剩下的 2 和 3 配不成对了。')],
    9:[fill('第 1 空','−2 的相反数是多少？','2',
      '相反数相加等于几？','把 −2 和 2 相加恰好得 0，所以填 2。'),
      fill('第 2 空','1又2/3 的倒数是多少？','3/5',
      '先化成假分数。','1又2/3＝5/3。分子分母交换得 3/5，两个数相乘正好为 1。')],
    10:[fill('小时数','2 小时 25 分等于多少小时？用最简分数表示。','29/12',
      '先把整段时间都换成分钟。','2×60＋25＝145 分钟。每小时有 60 分钟，145/60 约分得 29/12，写成 2又5/12 也一样。')],
    11:[fill('记账','盈利 50 元记作 ＋50 元，亏损 20 元记作多少元？','-20',
      '先确定亏损和盈利的方向。','亏损与盈利方向相反，给 20 添上负号，记作 −20。')],
    12:[fill('第 1 空','计算 −1/3＋1/2。','1/6',
      '想一想 3 和 2 的最小公倍数。','都换成六分之几，−2/6＋3/6＝1/6。'),
      fill('第 2 空','计算 −(−1)²。','-1',
      '平方的底数是哪一部分？','括号内的 −1 自乘得 1。最外面还有一个负号，结果是 −1。'),
      fill('第 3 空 · 圈记','计算 0.125⁸ × (−8)⁸。','1',
      '展开两个乘方，取一个 0.125 和一个 −8 配成一对。',
      '0.125＝1/8，每对的积是 −1。两种因数各有 8 个，配成 8 对。再把 8 个 −1 两两相乘，得到 4 个 1，最后的积是 1。')],
    13:[fill('代入求值','a、b 互为相反数，c、d 互为倒数。求 (a＋b)²＋cd。','1',
      '先分别写出 a＋b 和 cd 的值。','相反数的和为 0，倒数的积为 1。代入就是 0²＋1＝1。')],
    14:[pick('两位数','十位数字是 5，个位数字是 a，这个两位数是哪个式子？',
      ['5a','5＋a','10a＋5','50＋a'],3,
      '用个位数字 3 试一试。','十位上的 5 表示 5 个十，个位上的 a 表示 a 个一，所以是 50＋a。5a 表示相乘。')],
    15:[fill('找出 x','|x−1|＋|y＋3|＝0，x 等于几？','1',
      '把两个绝对值想成两段距离。','距离都不小于 0，和为 0，只能各自为 0。x−1＝0，所以 x＝1。'),
      fill('找出 y','同一条件下，y 等于几？','-3',
      '什么数加 3 正好抵消？','|y＋3| 必须是 0，说明 y＋3＝0，得到 y＝−3。'),
      fill('原题求值','求 y−x−1/2 的值。','-9/2',
      '看清字母顺序，把负数用括号括起来再代入。','先算 y−x＝(−3)−1＝−4，再减去 1/2 得 −9/2，也就是 −4又1/2。')],
    16:[pick('比较大小','−4又2/3　□　−|−4又3/4|，方框里填什么？',
      ['<','>','='],1,
      '去掉绝对值号后，别漏掉它外面的负号。',
      '右边等于 −4又3/4。两数分别为 −56/12、−57/12，左边更靠近 0，所以填 >。')],
    17:[fill('第 1 空','摆一排 8 个相邻共边的正方形，一共需要几根小棒？','25',
      '摆好第一格之后，还剩几格要添？','先用 4 根摆第一格，后 7 格每格添 3 根，共 4＋3×7＝25 根。'),
      pick('第 2 空 · 圈记','同样摆 n 格，n 是正整数。哪一个式子能表示小棒总根数？',
      ['4＋3n','4n','4＋3(n−1)','3n'],2,
      '先让 n＝1，看看式子能不能算出第一格的根数。','第一格已用 4 根。只剩下 n−1 格，每格添 3 根，合计 4＋3(n−1)＝3n＋1。写成 4＋3n 会多添一次。')],
    18:[pick('所有位置','A 表示 −4，B 表示 1。Q 到 A、B 的距离之和等于 5，Q 能停在哪里？',
      ['只有 −4 和 1 两点','两点之间，不含两端','在两点外侧','从 −4 到 1 的整段，含两端'],3,
      '先试一试中间的 0，再把 Q 放到端点。','两点相距 5 格，中间两段刚好拼成 5 格。在端点时 0＋5 也成立。到了外面会多算一段来回。'),
      pick('原题写法','把所有符合条件的数 x 用不等式写出来。请选择对应写法。',
      ['−4 ≤ x ≤ 1','−4 < x < 1','x ≤ −4 或 x ≥ 1','−4 ≤ x < 1'],0,
      '检查左右两端各自能否取到。','左端可以取到，所以 x 大于或等于 −4。右端也能取到，所以 x 小于或等于 1。两边都有等号。',true)],
    19:[fill('计算结果','−3.19＋2又19/21＋(−6.81)−(−2又2/21) 等于几？','-5',
      '先把减去一个负数改成加法。','两个负小数合成 −10。两个正的带分数合成 4＋21/21＝5，最后 −10＋5＝−5。')],
    20:[fill('计算结果','24÷(−1/3)−3²×(−2)³ 等于几？','0',
      '先分别算出两个乘方。','前一项为 24×(−3)＝−72，后一项为 9×(−8)＝−72。两个相同的数相减得 0。')],
    21:[fill('乘法项','先算 (−11/12＋3/4)×(−4²)。','8/3',
      '指数写在 4 的右上角，想想底数有没有包括负号。','括号里的和是 −11/12＋9/12＝−1/6。−4²＝−16，两个负数相乘得到 16/6＝8/3。'),
      fill('除法项','再算 (2又1/3)÷(−3又1/2)。','-2/3',
      '把两个带分数都换成假分数。','除数是 −7/2。除以它等于乘 −2/7，所以 (7/3)×(−2/7)＝−2/3。'),
      fill('原式结果','把前面的乘法项和除法项相加，得几？','2',
      '把两项的正负号一起带过来。','两项同分母，8/3＋(−2/3)＝6/3＝2。')],
    22:[fill('计算结果','(−48)×(5/6−1＋7/12−1/8) 等于几？','-14',
      '看看能否把 −48 分别乘到括号里的每一项。','四个乘积是 −40、48、−28、6。正数合成 54，负数合成 −68，结果为 −14。')],
    23:[pick('化简','化简 (3a−2b−c)−[6b−4c−2(a＋b)]−a。',
      ['−6b＋3c','4a−6b＋3c','4a−10b＋3c','4a−6b−5c'],1,
      '先去掉最里面的小括号，−2 要乘到两项。','中括号里化为 4b−4c−2a。前面是减号，去掉中括号得到 −4b＋4c＋2a，再和括号外各项合并。'),
      fill('求值','当 a＝−1/2，b＝−1，c＝2 时，原式的值是多少？','10',
      '先给每个负数加上括号再代入。','4×(−1/2)−6×(−1)＋3×2＝−2＋6＋6＝10。')],
    24:[pick('第 1 问','按原图尺寸，哪个式子表示阴影面积 S？',
      ['36−3x','18−3x','18＋3x','36＋3x'],2,
      '看看右上角小三角形的高是 x，还是整条边减去 x。','大三角形面积为 12×6÷2＝36。右上角小三角形的高是 6−x，面积为 3(6−x)。相减得 36−3(6−x)＝18＋3x。'),
      fill('第 2 问','当 x＝2 时，阴影面积是多少？','24',
      '可以先求右上角小三角形的高。','小三角形的高为 6−2＝4，面积为 6×4÷2＝12。阴影面积为 36−12＝24。')],
    25:[fill('第 1 问','按表中每日的涨跌，从上周五的 20 元算起，本周四收盘时每股多少元？','24',
      '只标出周一到周四四个变化量。','从 20 元开始，依次是 24、22、26.5、24 元。周五的 −3 元还不能算进去。'),
      fill('第 2 问 · 卖出价','本周五卖出时，每股多少元？','21',
      '从周四的收盘价再走一天。','周五又跌了 3 元，每股卖出价为 24−3＝21 元。',true),
      fill('第 2 问 · 盈亏','买卖各 1000 股，两次各按当次成交金额每 1000 元收 1 元。扣费后赚或赔多少元？赚填正数，赔填负数。','959',
      '分别列出买入总额和卖出总额。','买入 20000 元，手续费 20 元。卖出 21000 元，手续费 21 元。两次都要扣，净赚 1000−20−21＝959 元。',true)],
    26:[pick('第 1 问 · 标位置','以 C 为原点，向东为正。按 A、B、D 的顺序，三点分别对应哪些数？',
      ['A＝−5，B＝5，D＝1','A＝5，B＝−5，D＝−1','A＝−10，B＝4，D＝1','A＝−6，B＝4，D＝1'],0,
      '按行驶顺序先标 D，再从 D 出发标 B。','向东 1 千米到 D，再向东 4 千米到 B 的 5。向西骑 10 千米，A 对应 5−10＝−5。'),
      pick('第 2 问 · 方位','A 在出发点 C 的什么方向？距离多少千米？',
      ['东边 5 千米','西边 10 千米','东边 10 千米','西边 5 千米'],3,
      '把 A 的位置和原点比较。','−5 的负号表示西边。从 −5 到 0 有 5 格，所以相距 5 千米。'),
      fill('第 3 问 · 路程','从出发到回到 C，全程共骑了多少千米？','20',
      '从 A 回到 C 还要骑一段，别漏掉它。','每段路都要计入，向西也要加。全程为 1＋4＋10＋5＝20 千米。'),
      pick('第 3 问 · 用油','出发时有 1 升油，每千米用 0.04 升。能回到 C 吗？',
      ['能，用 0.6 升','能，用 0.8 升','能，正好用 1 升','不能，需用 1.2 升'],1,
      '用总路程乘以每千米耗油量。','20×0.04＝0.8 升，小于 1 升。到达 C 时还能剩 0.2 升油。')],
    27:[pick('规则核对 · 自选','圈内上标待核。另问，4 个相同的非零数 a 从左到右依次相除，怎样写？',
      ['a÷a÷a','a÷(a÷a)÷a','a÷a÷a÷a','a×a×a×a'],2,
      '先写四个 a，再数它们之间的空隙。','四个数之间只有三个除号。从左到右依次算，不能先把中间两项括起来。',true),
      fill('规则核对 · 自选','另取一例，计算 (−2)÷(−2)÷(−2)÷(−2)。','1/4',
      '从最左边的两个数开始算。','先算 (−2)÷(−2)＝1，再除以 −2 得 −1/2，最后再除以 −2 得 1/4。',true)]
  };
})();

// Normalize only punctuation and full-width ASCII. Superscripts must never turn into extra digits.
function drillNormalize(value) {
  if (typeof value !== 'string' || !value.length || value.length > 160) return '';
  return sheetMath.keyboard(value).replace(/[！-～]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[−﹣]/g, '-').replace(/﹢/g, '+').replace(/[⁄∕]/g, '/').trim();
}

function exactNumber(a,b) {
  const x=sheetMath.inputNumber(a),y=sheetMath.inputNumber(b);
  return !x.error&&!y.error&&x.top*y.bottom===y.top*x.bottom
}

function linearMatch(value,expected) {
  // Each expression carries its constant, five coefficients and whether it contained a variable.
  // Even a cancelled variable cannot hide a product of two variable-bearing factors.
  const variables = 'nxabc';
  function parse(input) {
    const source = drillNormalize(input).replace(/[×·⋅]/g,'*').replace(/÷/g,'/');
    if (!source || /[^0-9.nxabc()\[\]+*\/\s-]/.test(source)) return null;
    const tokens = source.match(/\d+(?:\.\d+)?|\.\d+|\S/g);
    let at = 0;
    const reject = () => { throw new SyntaxError('Unsupported expression'); };
    const variable = t => t !== undefined && t.length === 1 && variables.includes(t);
    function atom(depth) {
      const t = tokens[at++];
      if (t === '(' || t === '[') {
        if (depth >= 24) reject();
        const v = sum(depth+1);
        if (tokens[at++] !== (t === '(' ? ')' : ']')) reject();
        return v;
      }
      const coeff = [0n,0n,0n,0n,0n,0n];
      if (variable(t)) {
        coeff[1+variables.indexOf(t)] = 1n;
        return {coeff,den:1n,hasVar:true};
      }
      // An entered decimal is a rational literal, not a floating-point approximation.
      if (!t || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)) reject();
      const [whole,tail='']=t.split('.');
      coeff[0] = BigInt(whole+tail);
      return {coeff,den:10n**BigInt(tail.length),hasVar:false};
    }
    function times(x,y) {
      if (x.hasVar && y.hasVar) reject();
      const [scalar,vec] = x.hasVar ? [y,x] : [x,y];
      return {coeff:vec.coeff.map(v=>v*scalar.coeff[0]),den:x.den*y.den,hasVar:vec.hasVar};
    }
    function product(depth) {
      let x = atom(depth);
      while (at < tokens.length) {
        if (tokens[at] === '/') {
          at++;
          const divisor=atom(depth);
          if (divisor.hasVar || divisor.coeff[0]===0n) reject();
          x={coeff:x.coeff.map(v=>v*divisor.den),den:x.den*divisor.coeff[0],hasVar:x.hasVar};
          continue;
        }
        if (tokens[at] === '*') at++;
        else if (tokens[at] !== '(' && tokens[at] !== '[' && !variable(tokens[at])) break;
        x = times(x,atom(depth));
      }
      return x;
    }
    function sum(depth) {
      const unary = tokens[at] === '+' || tokens[at] === '-' ? tokens[at++] : '+';
      let x = product(depth);
      if (unary === '-') x.coeff = x.coeff.map(v=>-v);
      while (tokens[at] === '+' || tokens[at] === '-') {
        const sign = tokens[at++] === '-' ? -1n : 1n;
        const y = product(depth);
        x = {coeff:x.coeff.map((v,i)=>v*y.den+sign*y.coeff[i]*x.den),den:x.den*y.den,hasVar:x.hasVar||y.hasVar};
      }
      return x;
    }
    try {
      const result = sum(0);
      return at === tokens.length ? result : null;
    } catch (e) {
      if (e instanceof SyntaxError) return null;
      throw e;
    }
  }
  const a = parse(value), b = parse(expected);
  return a && b ? a.coeff.every((v,i)=>v*b.den===b.coeff[i]*a.den) : null;
}

function mountLab(el,i) {
  const config={
    17:[1,10,1,3,'拖动滑块摆小棒。试试只摆一格，再摆八格。','少一格','多一格','摆出的格数'],
    18:[-7,4,0.1,0,'拖动小球，试试端点、中间和外面。','左一格','右一格','小球的坐标'],
    24:[0,6,0.1,2,'上下拖动右边的圆点，看阴影面积怎么变。','下移','上移','右下段的长度'],
    26:[0,4,1,0,'点下一站，比较车的位置和累计路程。','上一站','下一站','已经走完的路段数']
  }[i];
  if(!config)return;
  const [min,max,step,start,title,prev,next,label]=config;
  const ink='#163d39',green='#087860',orange='#bd541a',light='#8eafa2',paper='#f2f9f3',mint='#c5ebd9';
  const f=x=>String(Math.round(x*100)/100).replace('-','−');
  const line=(x,y,u,v,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?'stroke-dasharray="'+d+'"':''}/>`;
  const txt=(x,y,s,c=ink,w=17,b=600,anchor='middle')=>sheetMath.svg(x,y,s,c,w,b,anchor);
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const knob=(x,y)=>dot(x,y,16,'#08786026')+dot(x,y,11,green)+dot(x,y,6,'white');
  const poly=(coords,c)=>`<polygon points="${coords}" fill="${c}"/>`;
  const arrow=(a,b,y,c)=>{const dx=Math.sign(b-a),k=Math.min(8,Math.abs(b-a)*.6);return k?line(a,y,b-dx*k,y,c,4)+poly(`${b},${y} ${b-dx*k},${y-5} ${b-dx*k},${y+5}`,c):dot(a,y,3,c)};
  el.innerHTML=`<section class="labx-root" aria-label="第 ${i} 题互动实验"><div class="labx-head"><span class="labx-headline">${title}</span><button class="labx-reset" type="button">重置</button></div>
  <svg class="labx-svg ${i===18||i===24?'labx-grab':''}" viewBox="0 0 580 180" role="img"></svg>
  <div class="labx-controls"><button type="button" class="labx-button">${prev}</button><input class="labx-range" type="range" min="${min}" max="${max}" step="${step}" value="${start}" aria-label="${label}"><button type="button" class="labx-button">${next}</button><span class="labx-value"></span></div>
  <div class="labx-summary" aria-live="polite" aria-atomic="true"><div class="labx-formula"></div><div class="labx-reason"></div></div></section>`;
  const root=el.querySelector('.labx-root'),find=cls=>root.querySelector('.labx-'+cls),svg=find('svg'),range=find('range'),[less,more]=root.querySelectorAll('.labx-button');
  const steps=[0,1,5,-5,0],distances=[0,1,5,15,20],places=['C','D','B','A','C'];
  let value=start,frame,drag=null;
  function sticks(n,old){
    const r=Math.min(75,492/(n+1)),left=290-(n+1)*r/2,y=90-r/2;
    let g=txt(132,23,'第一格用 4 根',green,18)+txt(428,23,`再添 ${n-1} 次，每次 3 根`,orange,18);
    const rod=(a,b,c,d,col)=>line(a,b,c,d,col,8)+line(a,b-1,c,d-1,'#ffffff36',2);
    for(let j=0;j<n;j++){
      const x=left+j*r,col=j?orange:green;
      g+=`<g class="${old<n&&j>=old?'labx-pop':''}">`;
      if(!j)g+=rod(x,y,x,y+r,col);
      g+=rod(x,y,x+r,y,col)+rod(x+r,y,x+r,y+r,col)+rod(x,y+r,x+r,y+r,col)+txt(x+r/2,96,j+1,col,18)+'</g>';
    }
    const a=left+n*r;
    g+=line(a+7,y,a+r,y,light,3,'5 5')+line(a+r,y,a+r,y+r,light,3,'5 5')+line(a+7,y+r,a+r,y+r,light,3,'5 5')+txt(a+r/2,96,'?',ink,17);
    g+=txt(290,164,'虚线是多算的 3 根，不计入实际格数。',ink,16,500);
    return [g,`n ＝ ${n}`,`4 ＋ 3 × (${n} − 1) ＝ ${3*n+1} 根`,`如果用 4 ＋ 3n，会算成 ${4+3*n} 根。第一格已经摆好，<b>多添了一次</b>。`,`摆 ${n} 格，第一格用四根，再添 ${n-1} 次。`]
  }
  function axis(X,lo,hi,y){
    let g=arrow(14,566,y,'#53766d');
    for(let k=lo;k<=hi;k++)g+=line(X(k),y-6,X(k),y+5,'#53766d',1.8)+txt(X(k),y+24,f(k),ink,15,k===0?700:500);
    return g;
  }
  function ball(v){
    const X=t=>37+46*(t+7),a=X(-4),b=X(1),x=X(v),u=Math.abs(v+4),w=Math.abs(v-1),out=Math.max(0,-4-v,v-1),p=v<-4?a:b;
    let g=txt(32,16,`到 A　${f(u)} 格`,green,18,600,'start')+txt(548,16,`到 B　${f(w)} 格`,orange,18,600,'end');
    if(out)g+=`<rect x="${Math.min(x,p)}" y="39" width="${Math.abs(x-p)}" height="49" fill="#ffdfa9" rx="3"/>`;
    g+=line(a,48,a,115,light,1.6,'3 4')+line(b,77,b,115,light,1.6,'3 4')+line(x,45,x,119,ink,1.7,'3 4');
    g+=arrow(x,a,49,green)+arrow(x,b,76,orange)+axis(X,-7,4,117);
    g+=line(a,117,b,117,green,5)+dot(a,117,6,green)+dot(b,117,6,green)+txt(a,164,'A',green)+txt(b,164,'B',green);
    g+=knob(x,117)+txt(x,40,'Q',ink,16);
    return [g,`Q ＝ ${f(v)}`,`${f(u)} ＋ ${f(w)} ＝ ${f(u+w)} 格，${out?'不满足':'满足'}距离和为 5 格${out?'':' ✓'}`,out?`淡橙色的 ${f(out)} 格走了两遍，一共多了 <b>${f(2*out)} 格</b>。`:`从 −4 到 1，<b>两个端点也可以</b>。试试移到 −5，会多走几格？`,`小球在 ${f(v)}，到 A 和 B 的距离分别是 ${f(u)} 格和 ${f(w)} 格。`]
  }
  function shade(x){
    const y=154-x*22,h=f(6-x),s=f(18+3*x),blank=f(18-3*x);
    let g=poly(`47,22 179,22 311,${y} 311,154`,'#9cddc2')+poly(`179,22 311,22 311,${y}`,'#ffdfb8');
    g+=`<rect x="47" y="22" width="264" height="132" fill="none" stroke="${ink}" stroke-width="2"/>`;
    g+=line(47,22,311,154)+line(179,22,311,y,orange)+txt(179,174,'12')+txt(22,94,'6')+txt(113,16,'6',ink,15)+txt(245,16,'6',ink,15);
    g+=txt(160,51,'阴影',green,16)+line(311,22,311,y,orange,5)+line(311,y,311,154,green,5)+knob(311,y);
    g+=line(352,30,352,60,orange,5)+line(352,77,352,107,green,5);
    g+=txt(369,38,'上段是空白三角形的高',orange,16,600,'start')+txt(369,61,`6 − x ＝ ${h}`,orange,18,600,'start')+txt(369,86,'下段是给出的长度',green,16,600,'start')+txt(369,108,`x ＝ ${f(x)}`,green,18,600,'start');
    g+=txt(351,150,`空白面积　3 × ${h} ＝ ${blank}`,ink,16,600,'start');
    return [g,`x ＝ ${f(x)}`,`阴影面积 S ＝ 36 − ${blank} ＝ ${s}`,`大三角形面积是 36。减去右上角的空白，<b>S ＝ 18 ＋ 3x</b>。`,`右下段长 ${f(x)}，右上段长 ${h}，绿色阴影面积为 ${s}。`]
  }

  function ride(t) {
    const n=Math.floor(t),fwd=t-n,x=steps[n]*(1-fwd)+(steps[n+1]??0)*fwd,d=distances[n]+Math.abs(x-steps[n]),X=v=>290+43*v;
    let g=axis(X,-6,6,124)+txt(27,22,'西',ink,16)+txt(553,22,'东',ink,16);
    for(let j=0;j<4;j++){
      const a=X(steps[j]);
      g+=txt(a,170,places[j],green,17);
      if(j>=t)continue;
      const u=steps[j],v=j===n?x:steps[j+1],y=55+j*16;
      g+=arrow(a,X(v),y,v<u?orange:green)+line(a,y,a,117,light,1,'3 4')+line(X(v),y,X(v),117,light,1,'3 4');
    }
    g+=line(X(x),41,X(x),118,green,1.8,'3 4')+dot(X(x),124,6,green);
    const direction=t===0||t<=2||t>3?1:-1;
    g+=`<g transform="translate(${X(x)},34) scale(${direction},1)">${dot(-13,0,8,ink)+dot(13,0,8,ink)+dot(-13,0,3,paper)+dot(13,0,3,paper)+line(-13,0,-5,-10,green,4)+line(-5,-10,4,-2,green,4)+line(4,-2,8,-13,green,4)+line(8,-13,13,0,green,4)+line(8,-13,3,-16,green,3)+line(-16,-11,-5,-11,orange,5)+dot(-3,-23,6,orange)+line(-4,-15,2,-10,ink,4)}</g>`;
    let why=['从 C 点出发，车上有 1 升油。每走 1 千米耗油 0.04 升。','先向东 1 千米，停在 D 点。走了 1 千米，耗油 0.04 升。','再向东 4 千米到 B 点。位置和路程都等于 5。','向西 10 千米到 A 点。位置要减 10，路程却要加 10。','再走 5 千米回到 C 点。用了 0.8 升，还剩 <b>0.2 升</b>，够用。'][n];
    if(fwd>0)why='位置要看方向，路程把每一段的长度都加起来。';
    return [g,`${fwd?'途中':places[n]+' 点'}　${n}/4`,`位置 ${f(x)}　路程 ${f(d)} 千米　耗油 ${f(d*.04)} 升`,why,`位置 ${f(x)}，累计路程 ${f(d)} 千米，已耗油 ${f(d*.04)} 升。`]
  }
  function draw(v,old) {
    let [g,display,formula,reason,alt]=({17:sticks,18:ball,24:shade,26:ride})[i](v,old);
    svg.innerHTML=g;svg.setAttribute('aria-label',alt);
    sheetMath.put(find('formula'),formula);sheetMath.set(find('reason'),reason);find('value').textContent=display;
    less.disabled=value<=min;more.disabled=value>=max;range.value=value;range.setAttribute('aria-valuetext',display)
  }
  function set(t,animate=false){
    cancelAnimationFrame(frame);
    const old=value;value=Math.min(max,Math.max(min,Math.round(t/step)*step));value=+value.toFixed(1);
    if(i===26&&animate&&old!==value&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const start=performance.now(),ms=340+Math.abs(steps[old]-steps[value])*55;
      function advance(now){
        if(!root.isConnected)return;
        const q=Math.min(1,Math.max(0,(now-start)/ms)),t=q*q*(3-2*q);
        draw(old+(value-old)*t);
        if(q<1)frame=requestAnimationFrame(advance)
      }
      draw(old);frame=requestAnimationFrame(advance)
    }else draw(value,old)
  }
  range.addEventListener('input',()=>set(+range.value));
  less.onclick=()=>set(value-1,true);more.onclick=()=>set(value+1,true);find('reset').onclick=()=>set(start);
  if(i===18||i===24){
    const dragTo=e=>{
      const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      set(i===18?(pt.x-37)/46-7:(154-pt.y)/22)
    };
    svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();drag=e.pointerId;svg.setPointerCapture(drag);dragTo(e)});
    svg.addEventListener('pointermove',e=>{if(e.pointerId===drag)dragTo(e)});
    svg.addEventListener('lostpointercapture',()=>drag=null)
  }
  draw(start,start)
}



function openPaperPrint(selected){
  const old=document.querySelector('dialog.pp-dialog[open]');
  if(old)return old;
  const all=Array.from(nums),circled=all.filter(i=>i!==27&&marked.includes(i)),todo=circled.filter(i=>!redoDone(i));
  const presets={circled,all,todo},names={circled:'圈题重练',all:'全卷重练',todo:'未订正',manual:'自选练习'};
  let picked=new Set((Array.isArray(selected)?selected:circled).filter(i=>all.includes(i)));
  let mode=Object.keys(presets).find(k=>presets[k].length===picked.size&&presets[k].every(i=>picked.has(i)))||'manual';
  let pageAt=0,counts=[0,0];
  const dialog=document.createElement('dialog'),stack=document.createElement('div');
  const get=sel=>dialog.querySelector('.pp-'+sel);
  const txt=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  stack.className='pp-stack';
  stack.setAttribute('aria-hidden','true');
  dialog.className='pp-dialog';
  dialog.setAttribute('aria-labelledby','pp-title');
  const btn=(kind,title,name='')=>`<button type="button" class="pp-btn pp-${kind}"${name?' aria-label="'+name+'"':''}>${title}</button>`;
  dialog.innerHTML=`
    <div class="pp-head"><h2 id="pp-title" class="pp-title">打印原卷练习</h2>${btn('close','×','关闭打印设置')}</div>
    <div class="pp-main">
      <div class="pp-panel">
        <div class="pp-meta">选择范围</div>
        <div class="pp-modes">${[['circled','圈题 · '+circled.length],['all','全卷 · '+all.length],['todo','未订正 · '+todo.length],['manual','手动选题']].map(([k,n])=>`<button class="pp-btn pp-mode" type="button" data-pp-mode="${k}">${n}</button>`).join('')}</div>
        <div class="pp-row"><span class="pp-meta pp-count"></span>${btn('clear','清空')}</div>
        <div class="pp-numbers" role="group" aria-label="按原卷题号选择">${all.map(i=>`<button type="button" class="pp-btn pp-num" data-pp-num="${i}" aria-label="第 ${i} 题，${txt(guide[i].name)}" title="${txt(guide[i].name)}">${i}</button>`).join('')}</div>
        <div class="pp-note"></div>
        <label class="pp-option"><input class="pp-check" type="checkbox">参考答案另起一页</label>
        <div class="pp-summary" aria-live="polite"></div>
        ${btn('print','打印或保存为 PDF')}
      </div>
      <div class="pp-preview">
        <div class="pp-view"><div class="pp-scale"></div></div>
        <div class="pp-nav">${btn('prev','‹','上一页')}<span class="pp-index"></span>${btn('next','›','下一页')}</div>
      </div>
    </div>`;
  document.body.append(stack,dialog);
  const note=i=>({12:'原卷圈第 3 空',17:'原卷圈第 2 空',25:'第 2 问自选',27:'自选 · 待核'})[i]||'';
  function entry(i,answer){
    const el=document.createElement('div');
    el.className='pp-entry'+(answer?' pp-answer':'');
    el.dataset.ppId=i;
    const space=answer?0:({17:33,18:36,19:86,20:86,21:110,22:92,23:125,24:105,25:138,26:105,27:105}[i]||16);
    el.style.setProperty('--pp-space',space+'px');
    const n=note(i);
    let content='';
    if(answer){
      const special={4:'待核。D 项的运算符在照片中不清晰，请核对纸卷后再判断。',12:'第 3 空为 1。其余两空依次为 1/6、−1。',17:'第 2 空为 3n＋1 根。第 1 空为 25 根。',25:'（1）每股 24 元。 （2）自选。买入和卖出共付手续费 41 元，净赚 959 元。',27:'自选，待核。照片中个别圈内上标不清晰，请先核对纸卷。'};
      content='<div class="pp-answertext">'+txt(special[i]||guide[i].answer)+'</div>';
    }else{
      content=(n?'<div class="pp-tag">'+n+'</div>':'')+originalPrint(i);
    }
    sheetMath.set(el,'<div class="pp-number">'+i+'.</div><div class="pp-content">'+content+'</div>');
    return el;
  }
  function page(answer){
    const el=document.createElement('div');
    const label=answer?'参考答案':names[mode];
    el.className='pp-page'+(answer?' pp-key':'');
    el.innerHTML=`
      <div class="pp-pagetop">
        <div><div class="pp-course">上海预初数学　/　第一学期</div><div class="pp-heading">12 月月考 · ${label}</div></div>
        <div class="pp-writer">${answer?'按原题号核对　·　共 '+picked.size+' 题':'姓名<span class="pp-underline"></span>日期<span class="pp-underline"></span>'}</div>
      </div>
      <div class="pp-items"></div>
      <div class="pp-pagebot"><span>知新　/　${answer?'参考答案':'练习卷'}　·　保留原题号</span><span class="pp-folio"></span></div>`;
    stack.append(el);
    return el;
  }
  // Measure the final type, graphics and writing space. Pack whole questions
  // into the fewest pages, balancing the remaining space across those pages.
  function paginate(ids,answer){
    const model=page(answer),box=model.querySelector('.pp-items');
    const cards=ids.map(i=>entry(i,answer));
    box.append(...cards);
    const cap=box.clientHeight-12,n=cards.length,heights=cards.map(el=>Math.ceil(el.getBoundingClientRect().height)+1);
    const dp=Array(n+1);dp[n]={pages:0,cost:0};
    for(let i=n-1;i>=0;i--){
      let sum=0;
      for(let j=i+1;j<=n;j++){
        sum+=heights[j-1];
        if(sum>cap&&j>i+1)break;
        const pages=dp[j].pages+1,cost=dp[j].cost+(cap-sum)**2;
        if(!dp[i]||pages<dp[i].pages||(pages===dp[i].pages&&cost<dp[i].cost))dp[i]={pages,cost,j};
      }
    }
    model.remove();
    for(let i=0;i<n;i=dp[i].j){
      const el=page(answer),list=el.querySelector('.pp-items'),items=cards.slice(i,dp[i].j);
      list.append(...items);
      if(!answer){
        const free=cap-heights.slice(i,dp[i].j).reduce((v,h)=>v+h,0);
        const weight=items.map(c=>+c.dataset.ppId>=19?2:1),total=weight.reduce((a,b)=>a+b,0);
        items.forEach((c,k)=>c.style.setProperty('--pp-extra',Math.max(0,Math.min(100,Math.floor(free*weight[k]/total)))+'px'));
      }
    }
    return dp[0].pages;
  }
  function fit(){
    const holder=get('scale'),sheet=holder.firstElementChild;
    if(!sheet||!sheet.classList.contains('pp-page'))return;
    const view=get('view'),scale=Math.min((view.clientWidth-18)/sheet.offsetWidth,(view.clientHeight-16)/sheet.offsetHeight,1);
    holder.style.width=sheet.offsetWidth*scale+'px';
    holder.style.height=sheet.offsetHeight*scale+'px';
    sheet.style.transform='scale('+scale+')';
  }
  function preview(){
    const holder=get('scale'),pages=stack.children;
    pageAt=Math.min(Math.max(pageAt,0),Math.max(0,pages.length-1));
    get('prev').disabled=pageAt===0;
    get('next').disabled=pageAt>=pages.length-1;
    get('index').textContent=pages.length?(pageAt>=counts[0]?'答案':'练习')+'　'+(pageAt+1)+' / '+pages.length:'未选题';
    holder.style.cssText='';
    if(!pages.length){
      holder.textContent=mode==='todo'?'基础圈题均已订正':'请先选择题目';
      return;
    }
    holder.replaceChildren(pages[pageAt].cloneNode(true));fit();
  }
  function render(showAnswer=false){
    const ids=all.filter(i=>picked.has(i));
    dialog.querySelectorAll('[data-pp-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ppMode===mode));
    dialog.querySelectorAll('[data-pp-num]').forEach(b=>b.setAttribute('aria-pressed',picked.has(+b.dataset.ppNum)));
    get('count').textContent='已选 '+ids.length+' 题';
    get('clear').disabled=!ids.length;
    get('print').disabled=!ids.length;
    const hints=[];
    if(picked.has(12))hints.push('12 题圈第 3 空');
    if(picked.has(17))hints.push('17 题圈第 2 空');
    if(picked.has(25))hints.push('25 题第 2 问自选');
    if(picked.has(27))hints.push('27 题自选');
    if(picked.has(4)||picked.has(27))hints.push([4,27].filter(i=>picked.has(i)).join('、')+' 题有符号待核');
    get('note').textContent=hints.length?hints.join('，')+'。':'点击题号可增减，打印时保留原题号。';
    stack.replaceChildren();
    counts=[0,0];
    if(ids.length){
      counts[0]=paginate(ids,false);
      if(get('check').checked)counts[1]=paginate(ids,true);
    }
    document.body.classList.toggle('pp-active',ids.length>0);
    Array.from(stack.children).forEach((el,j)=>el.querySelector('.pp-folio').textContent='第 '+(j+1)+' 页　/　共 '+stack.children.length+' 页');
    get('summary').textContent=ids.length?'A4 纵向　·　练习 '+counts[0]+' 页'+(counts[1]?'，答案 '+counts[1]+' 页':''):'至少选一道题才能打印';
    pageAt=showAnswer&&counts[1]?counts[0]:0;
    preview();
  }
  dialog.addEventListener('click',e=>{
    const b=e.target.closest('.pp-btn');if(!b)return;
    if(b===get('close')){dialog.close();return}
    if(b===get('print')){if(picked.size)window.print();return}
    if(b===get('prev')||b===get('next')){pageAt+=b===get('prev')?-1:1;preview();return}
    if(b.dataset.ppMode){
      mode=b.dataset.ppMode;
      if(mode!=='manual')picked=new Set(presets[mode]);
    }else{
      mode='manual';
      if(b===get('clear'))picked.clear();
      else if(b.dataset.ppNum){
        const i=+b.dataset.ppNum;
        if(picked.has(i))picked.delete(i);else picked.add(i);
      }
    }
    render();
  });
  get('check').onchange=()=>render(get('check').checked);
  const observer=new ResizeObserver(fit);
  dialog.addEventListener('close',()=>{
    observer.disconnect();stack.remove();dialog.remove();
    if(!document.querySelector('.pp-dialog[open]'))document.body.classList.remove('pp-active');
  },{once:true});
  dialog.showModal();
  render();observer.observe(get('view'));
  return dialog;
}

// Each topic has a rule, a concept check with option-specific explanations,
// a short computation and a second example with different numbers.
const basicsBank={
 1:['代数式和等式','一个数、一个字母或用运算符号连起来的式子都能表示一个量。等号把两边的量连成等式。',
  ['每本书 x 元。哪一项表示买 3 本书的总价？',['3x','3x＝18','x＋3'],'3x 就是 3 个 x 相加，表示总价。','等号还说了总价是 18 元，整个式子已成为等式。','买 3 本要把单价加 3 次。加 3 元只算了一本再加 3 元。'],
  ['每本书 6 元，买 4 本共多少元？','24','把 4x 里的 x 换成单价。','4x＝4×6＝24 元。'],
  ['每支笔 a 元，买 2 支再买 5 元的本子。a＝4 时共多少元？','13','先算两支笔的价钱。','2a＋5＝2×4＋5＝13 元。']],
 2:['非负数包括零','数轴上，0 右边是正数，左边是负数。非负数包括正数和 0。',
  ['哪一组全是非负数？',['0，2，|−3|','−1，0，3','1，−|2|，3'],'|−3| 是 3，0 也符合条件。','−1 在 0 的左边。','绝对值外的负号还在，−|2|＝−2。'],
  ['−3，0，−(−4)，1，−|5| 中有几个非负数？','3','先化简括号和绝对值。','化简后是 −3，0，4，1，−5。符合的有 0、4、1。'],
  ['0，−0.2，|−1|，−|−2| 中有几个非负数？','2','看清负号在竖线里面还是外面。','|−1|＝1，−|−2|＝−2。只有 0 和 1。']],
 3:['倒数的检验','两个数相乘得 1，就互为倒数。负数的倒数也带负号，0 没有倒数。',
  ['哪个数乘 (−5) 得 1？',['−1/5','1/5','5'],'(−1/5)×(−5)＝1，积的符号和大小都对。','正数乘负数会得到负数。','5 和 −5 相加得 0，这是一对相反数。'],
  ['写出 −8 的倒数。','-1/8','把 −8 看作 −8/1。','交换分子、分母，保留负号。用 (−8)×(−1/8)＝1 验证。'],
  ['□ × (−2/7)＝1，□ 填几？','-7/2','先看积是正还是负，再交换分子和分母。','(−7/2)×(−2/7)＝14/14＝1。']],
 4:['带分数与字母相乘','带分数由整数部分和分数部分相加组成。和字母相乘时，先化成假分数，再写到字母前面。',
  ['2又1/3 与 y 相乘，写成哪一项？',['(7/3)y','2＋(1/3)y','(2/3)y'],'2 个整的有 6 个三分之一，添 1 份共 7 份。','整个带分数都要乘 y，整数 2 也要乘。','先算 2×3，再加原来的分子 1。'],
  ['把 3又2/5 化成假分数。','17/5','每个整的都有 5 个五分之一。','(3×5＋2)/5＝17/5。'],
  ['1又3/4 乘 8 等于几？','14','一个整的等于 4 个四分之一。','1又3/4＝7/4，(7/4)×8＝14。']],
 5:['乘方数的是因数','相同的数连乘，可以写成乘方。右上角的指数告诉你这个数出现了几次。',
  ['3×3×3×3 写成什么？',['3⁴','3³','4³'],'4 个 3 相乘，底数是 3，指数是 4。','三个乘号把四个数连了起来。','反复出现的数是 3，要写在下面。'],
  ['2⁵ 等于几？','32','一共写 5 个 2，依次相乘。','2×2×2×2×2＝4×4×2＝32。'],
  ['4 个盒子，每盒 4 袋，每袋 4 颗糖，共多少颗？','64','分别数盒、袋、糖这三层。','4×4×4＝4³＝64 颗。']],
 6:['空位和余数','把座位想成小方格。坐了多少人，就占了多少格。把占用的格子和空位加起来，才是座位总数。',
  ['每桌坐 4 人，只有一桌空 1 位。共有 m 人，总座位数是多少？',['m＋1','m−1','4m'],'一个空位也算一个座位，补上它，桌数不变。','有 1 个位置没人坐，位置比人多。','m 表示人数。只有知道桌数，才用桌数乘 4。'],
  ['每桌 5 人，18 人入座后只空 2 位。共有几桌？','4','先把 2 个空位也算进去。','(18＋2)÷5＝20÷5＝4 桌。'],
  ['32 本书，每 6 本捆一捆，还剩 2 本散放。捆好了几捆？','5','这两本在捆外面，先拿开。','(32−2)÷6＝30÷6＝5 捆。']],
 7:['位置有方向，距离看格数','在数轴上，从 0 往左走得到负数，往右走得到正数。离 0 同样远的两个点分居两侧。',
  ['哪两个数都离 0 有 3 格？',['−3 和 3','0 和 3','−3 和 −2'],'从 0 向左或向右走 3 格，都走了 3 格。','0 到自己的距离是 0。','−2 只离 0 两格。'],
  ['从 0 往左走 8 个单位，到哪个数？','-8','向左走，坐标要带负号。','0−8＝−8。'],
  ['点 −6 离原点几个单位？','6','现在问的是距离。','|−6|＝6，距离是 6 个单位。']],
 8:['最大公因数','把两个数拆成质因数，两行相同的配成对。每对只拿一个，把拿到的全部相乘。',
  ['12＝2×2×3，20＝2×2×5。能配上的质因数有哪些？',['2 和 2','只有一个 2','2、3 和 5'],'两行各有两个 2，恰好配成两对。','第二个 2 在两行里也都有。','3 只在第一行，5 只在第二行，不能配对。'],
  ['18 和 24 的最大公因数是多少？','6','把 18 和 24 分别拆成质因数。','18＝2×3×3，24＝2×2×2×3。共同的 2×3＝6。'],
  ['16 和 24 的最大公因数是多少？','8','两行中都有几个 2？','16＝2×2×2×2，24＝2×2×2×3。能配三对，2×2×2＝8。']],
 9:['相反数看和','互为相反数的两个数相加得 0。0 的相反数还是 0。看见“相反数”，先想怎样抵消。',
  ['−6 和哪个数互为相反数？',['6','−1/6','−6'],'−6＋6＝0，刚好抵消。','−1/6 和 −6 相乘得 1，它们互为倒数。','两个 −6 相加得 −12。'],
  ['−2.5 的相反数是多少？','2.5','在 0 的另一侧找同样远的点。','−2.5＋2.5＝0。'],
  ['3/7 的相反数是多少？','-3/7','大小不动，改变符号。','3/7＋(−3/7)＝0。']],
 '9b':['带分数的倒数','先把整个带分数化成一个分数，再把分子和分母交换。最后用相乘得 1 来检查。',
  ['求 2又1/4 的倒数，第一步怎样改写？',['9/4','4/9','3/4'],'2 个整的是 8 个四分之一，再添 1 份。','4/9 已是倒数，题目先问带分数本身怎样改写。','2 个整的要算成 8 份。'],
  ['求 1又1/2 的倒数。','2/3','先把一个整的换成两个半。','1又1/2＝3/2，倒数为 2/3。'],
  ['求 2又2/5 的倒数。','5/12','先算 2×5＋2。','2又2/5＝12/5，倒数为 5/12。']],
 10:['分钟换小时','时钟走一整圈是 60 分钟。每分钟就是一小时的 1/60，把分钟数除以 60 就得到小时数。',
  ['为什么 30 分钟等于半小时？',['30 占 60 的一半','30 分钟就是 0.30 小时','一小时有 100 分钟'],'半圈是 30 格，整圈是 60 格，所以 30/60＝1/2。','0.30 小时是 60×0.3＝18 分钟。','表盘上的分针转一圈走了 60 小格。'],
  ['把 35 分钟换成小时，写成最简分数。','7/12','35/60 的分子和分母可以同时除以几？','35/60＝(35÷5)/(60÷5)＝7/12。'],
  ['1 小时 20 分是多少小时？用最简分数表示。','4/3','先把整段换成分钟。','60＋20＝80，80/60＝4/3，也可以写 1又1/3。']],
 11:['正负号表示相反的方向','先约定哪种变化记作正。向相反方向变化，就在数量前写负号。',
  ['存入 5 元记作 ＋5 元，取出 3 元怎样记？',['−3 元','＋3 元','−5 元'],'取钱和存钱方向相反，取出的数量是 3 元。','正号表示存入。','负号对了，实际取出的金额是 3 元。'],
  ['升温记为正。降温 7 ℃，温度变化记作几？','-7','降温与升温方向相反。','下降 7 ℃，记作 −7。'],
  ['东为正。先向东 4 米，再向西 9 米，最后的位置是几米？','-5','以出发点为 0，向西记负。','4＋(−9)＝−5，在起点以西 5 米。']],
 12:['分数加减先通分','半块和三分之一块，切法不同。先把它们切成一样大的小份，再把带符号的份数相加。',
  ['计算 −1/4＋1/6，最小公分母是多少？',['12','10','24'],'4 和 6 的最小公倍数是 12。','4＋6＝10，但 10 不能被 4 或 6 整除。','24 可以通分，还能找到更小的公倍数。'],
  ['−1/4＋1/6 等于几？','-1/12','换成十二分之几，保留负号。','−3/12＋2/12＝−1/12。'],
  ['5/6−3/4 等于几？','1/12','两个分数都换成分母为 12 的分数。','10/12−9/12＝1/12。']],
 '12b':['平方的范围','指数紧跟在谁的右上角，谁就要相乘两次。括号把里面的数和符号合在一起。',
  ['−3² 展开后是哪一个？',['−(3×3)','(−3)×(−3)','−3×2'],'只有 3 参与平方，外面的负号留到最后。','这样展开对应的是 (−3)²。','指数 2 表示有两个相同因数。'],
  ['计算 −(−2)²。','-4','先算括号里的负数自乘，最外面还有一个负号。','−[(−2)×(−2)]＝−4。'],
  ['计算 (−5)²−5²。','0','两个平方分别算，最后相减。','(−5)²＝25，5²＝25，所以 25−25＝0。']],
 '12c':['先配对，再看负号','乘法里可以换顺序。两个乘方有同样多个因数，就能一个对一个地配。两个负号相乘得到正号。',
  ['0.25³×(−4)³ 可以配成几对 0.25×(−4)？',['3 对','6 对','1 对'],'有 3 个 0.25 和 3 个 −4，正好一一配成 3 对。','6 是因数总数，每对要用两个因数。','指数 3 表示两种因数都出现 3 次。'],
  ['计算 0.25³×(−4)³。','-1','0.25 是 1/4，每对的积是多少？','每对得 −1，三对相乘是 (−1)×(−1)×(−1)＝−1。'],
  ['计算 0.5⁶×(−2)⁶。','1','数一数一共有几个负号。','每对得 −1，6 个 −1 两两配成 3 个正 1。']],
 13:['先认出和与积','一对相反数的和是 0，一对互为倒数的数的积是 1。看到字母先找它们成对出现的地方。',
  ['m 和 n 互为倒数，一定有哪条关系？',['mn＝1','m＋n＝0','mn＝0'],'写在一起的 mn 表示 m×n。','和为 0 是相反数的关系。','互为倒数的两个数都不能为 0。'],
  ['a 和 b 互为相反数，求 5＋(a＋b)²。','5','先把 a＋b 整体替换。','5＋0²＝5。'],
  ['m 和 n 互为倒数，求 7−3mn。','4','mn 可以换成一个数。','7−3×1＝4。']],
 14:['十位与个位','十位上的数字表示有几个十，个位上的数字表示有几个一。数字和字母写在一起表示相乘。',
  ['十位是 a、个位是 7，怎样表示这个两位数？',['10a＋7','7a','70＋a'],'a 个十是 10a，添 7 个一。','7a 表示 7 乘 a。','这里把十位和个位放反了。'],
  ['十位是 6，个位是 3，写出这个数。','63','六个十加三个一。','6×10＋3＝63。'],
  ['十位和个位都是 8，写出这个数。','88','两个 8 所在的位置不同。','8×10＋8＝88。']],
 15:['绝对值是距离','|a| 表示 a 到 0 的距离，所以它最小是 0。两段距离加起来等于 0，只能两段都为 0。',
  ['|x−2|＋|y＋1|＝0 时，哪种情况才可能？',['两项都是 0','一项是 1，另一项是 −1','只需第一项是 0'],'两段距离都不能小于 0，任何一段大于 0，总和就大于 0。','绝对值不能等于 −1。','如果另一段还有长度，总和就大于 0。'],
  ['|x−5|＋|y＋2|＝0，求 x。','5','什么数减 5 刚好为 0？','|x−5|＝0，所以 x−5＝0，x＝5。'],
  ['|a＋4|＋|b−2|＝0，求 a。','-4','让 a＋4 等于 0。','−4＋4＝0，所以 a＝−4。']],
 '15b':['代入时保留负号','把每个字母当成一个空格。往里填负数时加一对括号，原来的运算符号保留。',
  ['y＝−2，x＝3，y−x 应写成什么？',['(−2)−3','3−(−2)','(−2)＋3'],'先填 y，再填 x，中间保留减号。','这个顺序算的是 x−y。','x 的值是正 3，原式要求减去它。'],
  ['y＝−2，x＝3，求 y−x−1/2。','-11/2','先算 (−2)−3，再往左走半格。','−5−1/2＝−10/2−1/2＝−11/2。'],
  ['y＝1，x＝−2，求 y−x−1/2。','5/2','减去负数等于加上它的相反数。','1−(−2)−1/2＝3−1/2＝5/2。']],
 16:['负数比大小','绝对值只管两条竖线里面。比两个负数时，画在数轴上，靠右的数较大，也更接近 0。',
  ['−|−5| 和 −3，哪一个大？',['−3','−|−5|','一样大'],'右边的 −3 比 −5 更接近 0。','竖线里的 −5 变成 5，外面的负号还在。','它们离 0 分别有 5 格和 3 格。'],
  ['计算 −|−2又1/4|。','-9/4','从竖线里面往外算。','里面的绝对值是 9/4，添回外面的负号得 −9/4。'],
  ['−2/3 和 −3/4 中，较大的数是多少？','-2/3','通分成十二分之几。','−8/12 在 −9/12 右边，较大的是 −2/3。']],
 17:['总数和新增次数','第一格已经摆好。之后每摆一格，共用一条边，只添 3 根。总格数减去已有的 1 格，才是新增次数。',
  ['已有 1 格，摆到 5 格还要添几次？',['4 次','5 次','3 次'],'添的是第 2、3、4、5 格，一共 4 次。','把第 1 格也当作后来添的，就多算了一次。','3 是每次添的小棒根数，题目问动作次数。'],
  ['摆成一排 4 个共边正方形，需要几根小棒？','13','第一格用 4 根，余下每格添 3 根。','4＋3×(4−1)＝4＋9＝13 根。'],
  ['第一节车厢坐 8 人，后面每节坐 6 人。5 节坐满共多少人？','32','第一节只算一次。','8＋6×(5−1)＝8＋24＝32 人。']],
 18:['两段距离拼起来','从 A 经 Q 到 B，沿直线一路走就刚好是 AB。Q 在外面时，要多走一段出去再折返。',
  ['A 在 −2，B 在 3。Q 在哪里时，路程会超过 5 格？',['Q 在 4','Q 在 0','Q 在 −2'],'到 4 要越过 3 再返回，多走 2 格。','0 位于两点之间，可以顺路经过。','从起点出发，第一段是 0，另一段正好 5 格。'],
  ['A 在 −2，B 在 3，Q 在 1。两段距离的和是几格？','5','在数轴上分别数到两个端点的格数。','从 1 到 −2 有 3 格，到 3 有 2 格，3＋2＝5。'],
  ['A 在 −2，B 在 3，Q 在 −4。两段距离的和是几格？','9','从 −4 到 3 时会经过 −2。','到 −2 是 2 格，到 3 是 7 格，合起来是 9 格。']],
 '18b':['端点能不能取到','端点本身也满足条件时，不等号下面要有等号。把端点代进去检验最可靠。',
  ['从 −2 到 4，两个端点都能取到，怎么写？',['−2 ≤ x ≤ 4','−2 < x < 4','−2 ≤ x < 4'],'两边都能取等号，才包括两个端点。','严格小于会去掉两个端点。','右边没写等号，4 被漏掉了。'],
  ['满足 −2 ≤ x ≤ 2 的整数有几个？','5','从 −2 开始列，别漏了 0。','−2、−1、0、1、2，共 5 个。'],
  ['满足 −2 < x ≤ 2 的整数有几个？','4','先判断 −2 本身能不能取到。','去掉 −2，还剩 −1、0、1、2，共 4 个。']],
 19:['减负数和凑整','减去一个数，可以加上它的相反数。改成加法后，每个加数连同自己的符号一起移动。',
  ['−6−(−4) 等于哪个算式？',['−6＋4','−6−4','6＋4'],'减去 −4，就像取消一笔欠款，数值增加 4。','减号后面原本是负数，去掉括号要注意变号。','最前面的 −6 没有变。'],
  ['计算 −1.8＋3−(−0.8)。','2','先把最后一项变成加法。','−1.8＋0.8＝−1，再加 3 得 2。'],
  ['计算 −2.4＋1又1/3＋(−0.6)＋2/3。','-1','小数和小数放一起，两个分数也能凑整。','两个负小数的和是 −3，另外两项的和是 2，总和为 −1。']],
 20:['混合运算的顺序','先算括号里的内容，再算乘方，接着算乘除，最后算加减。同一级运算从左到右进行。',
  ['在 8−2²×3 中先算哪一步？',['2²','8−2','2×3'],'2 右上角有指数，先算出平方。','减法要等乘方和乘法算完。','先弄清 2 的平方是多少，再乘 3。'],
  ['计算 10−2²×3。','-2','先算平方，再算乘法。','10−4×3＝10−12＝−2。'],
  ['计算 8÷(−1/2)−2²×(−2)³。','16','先算两边，最后相减。','左边是 −16，右边是 4×(−8)＝−32。−16−(−32)＝16。']],
 21:['看底数，定符号','先盯住平方符号。−4² 只有 4 自乘，(−4)² 才是两个 −4 相乘。乘法中，两个负数的积为正。',
  ['(−2)×(−3²) 的结果是什么符号？',['正号','负号','等于 0'],'−3²＝−9，负数乘负数得正数。','先算 3²，前面的负号仍然保留。','两个因数都不为 0。'],
  ['计算 (−1/2＋1/4)×(−2²)。','1','先通分算左边，再确定右边的负号。','左边是 −2/4＋1/4＝−1/4。右边是 −4，积为 1。'],
  ['计算 (−5/6＋1/2)×(−3²)。','3','把 1/2 改写成 3/6。','−5/6＋3/6＝−1/3，−3²＝−9，两数相乘得 3。']],
 '21b':['除以分数','除以一个非零数，等于乘它的倒数。只把除数翻过来，它原来的正负号要保留。',
  ['2/3 ÷ (−4/5) 可以改写成哪一项？',['2/3 × (−5/4)','3/2 × (−4/5)','2/3 × 5/4'],'被除数 2/3 不动，除数变成它的倒数 −5/4。','要翻转的是除号后面的数。','负数的倒数仍然是负数。'],
  ['计算 2/3 ÷ (−4/5)。','-5/6','乘倒数，再约分。','2/3 × (−5/4)＝−10/12＝−5/6。'],
  ['计算 1又1/2 ÷ (−2又1/4)。','-2/3','先把两个带分数化成假分数。','3/2 ÷ (−9/4)＝3/2 × (−4/9)＝−2/3。']],
 '21c':['同分母分数相加','分母相同，每一份就一样大。把分子连同符号相加，分母保持不变，最后约分。',
  ['7/5＋(−2/5) 的分子应该怎样算？',['7−2','7＋2','7×2'],'原来有 7 份，拿走 2 份，剩 5 份。','第二个分数带负号。','相加时数份数，分子不用相乘。'],
  ['计算 11/4＋(−3/4)。','2','先算 11−3。','(11−3)/4＝8/4＝2。'],
  ['计算 −7/6＋1/6。','-1','看清第一个分数的负号。','(−7＋1)/6＝−6/6＝−1。']],
 22:['乘法分配律','括号外的数要和里面的每一项相乘。把减法看作加负数，符号也跟着每一项走。',
  ['−6×(a−b) 展开后是哪一项？',['−6a＋6b','−6a−6b','−6a−b'],'第二项是 (−6)×(−b)，两个负号得到正号。','留意括号里的第二项是 −b。','括号外的 −6 也要乘第二项。'],
  ['计算 (−12)×(1/3−1/4)。','-1','用 −12 分别乘 1/3 和 −1/4。','−4＋3＝−1。'],
  ['计算 (−8)×(3/4−1＋1/2)。','-2','中间的 −1 也要乘 −8。','−6＋8−4＝−2。']],
 23:['去括号与合并同类项','括号前面是减号，去括号时里面每项都变号。字母相同、相同字母的指数也相同，才能把系数相加。',
  ['5a−(2a−b) 化简后是哪一项？',['3a＋b','3a−b','4a'],'5a−2a＋b＝3a＋b。','括号里的 −b 也要变号。','b 和 a 是不同字母，不能合成一项。'],
  ['化简 7x−(3x＋2)，x 的系数是多少？','4','只看带 x 的项。','7x−3x−2＝4x−2，x 的系数为 4。'],
  ['化简 2a−(5a−1)，a 的系数是多少？','-3','用 2 减去 5，记得保留符号。','2a−5a＋1＝−3a＋1，系数是 −3。']],
 '23b':['负数代入代数式','先抄下运算符号，再用带括号的数换掉字母。字母前面省略的乘号也要算。',
  ['a＝−2 时，−3a 应怎样计算？',['(−3)×(−2)','−3−2','−3×2'],'−3 和 a 相乘，把 a 换成 (−2)。','数字紧挨字母表示乘法。','a 的值带负号。'],
  ['a＝−2，求 −3a＋1。','7','先算乘法。','(−3)×(−2)＋1＝6＋1＝7。'],
  ['x＝−1/2，y＝−2，求 4x−3y。','4','每个负数都带着括号代进去。','4×(−1/2)−3×(−2)＝−2＋6＝4。']],
 24:['三角形的底和高','高要和底垂直。整条边被分成两段，知道其中一段，用总长减去它就能找到另一段。三角形面积＝底×高÷2。',
  ['长方形右边长 8，下段长 x。上段长多少？',['8−x','x','8＋x'],'上段加下段等于 8，所以剩下 8−x。','x 标在下段，题目问上段。','上段比整条边短。'],
  ['右边长 8，下段长 3。用上段当高，底是 6，三角形面积是多少？','15','先求上段，再套用面积公式。','高为 8−3＝5，面积为 6×5÷2＝15。'],
  ['一块三角形纸板底 10、高 6，剪去面积为 8 的小三角形，还剩多少面积？','22','先算整块纸板的面积。','10×6÷2−8＝30−8＝22。']],
 '24b':['把长度代回面积式','先找出字母代表哪条线段，再把长度放进式子。可以再用图形分割算一遍，看看是否相同。',
  ['S＝12＋2x，x＝3，应该怎么计算？',['12＋2×3','12＋23','(12＋2)×3'],'2x 表示 2 乘 x，先乘再加。','字母换成数字时，要补上乘号。','只有 2 乘 x，12 不用乘。'],
  ['S＝12＋2x，x＝4，求 S。','20','先算 2×4。','12＋2×4＝12＋8＝20。'],
  ['S＝30−3(8−x)，x＝5，求 S。','21','先算括号里的剩余长度。','30−3×(8−5)＝30−9＝21。']],
 25:['变化量与当前值','表里每个带正负号的数只表示当天的变化。把它加到前一天的数上，算到题目指定的那天就停。',
  ['周一有 12 本书，周二变化为 −3。−3 表示什么？',['周二少了 3 本','周二还剩 −3 本','周二多了 3 本'],'负号表示减少，3 表示少了多少。','要把变化加到原来的 12 本上，才能得到剩余数量。','增加 3 本应记作 ＋3。'],
  ['周一有 12 本，周二 −3、周三 ＋5、周四 −2。周三结束有几本？','14','先把周四的变化遮住。','12−3＋5＝14 本。'],
  ['周初有 16 元，依次变化 ＋2.5、−4、＋1。最后有多少元？','15.5','按顺序把变化加到 16 上。','16＋2.5＝18.5，18.5−4＋1＝15.5 元。']],
 '25c':['自选 · 千分之一','千分之一写作 1‰，表示每 1000 份里取 1 份。按成交金额收取费用时，买入和卖出要分别算。',
  ['每 1000 元收 1 元，买入 3000 元收多少元？',['3 元','30 元','1 元'],'3000 元里有 3 个 1000 元。','30 元对应每 100 元收 1 元。','这里有 3 个 1000 元。'],
  ['买入 4000 元，卖出 5000 元，两次各收 1‰。一共收费多少元？','9','两次费用分开算，再相加。','4000÷1000＋5000÷1000＝4＋5＝9 元。'],
  ['买入 2000 元，卖出 3000 元，两次各收 1‰。最终赚多少元？','995','先算差价，再减去两次费用。','3000−2000−2−3＝995 元。']],
 26:['方向决定正负','先把出发点记作 0。向东为正时，向西就是负。每次都从刚刚到达的位置接着走。',
  ['起点以东 2 千米处，再向西走 5 千米，怎样算新位置？',['2−5','2＋5','0−5'],'从 2 出发，向左走 5 格。','向西要减去 5。','第二段从 2 开始。'],
  ['从 0 向东 3 千米，再向西 7 千米，最后的坐标是几？','-4','向西记作负方向。','3−7＝−4，终点在起点以西 4 千米。'],
  ['先向西 6 千米，再向东 8 千米，最后的坐标是几？','2','第一段在负方向。','−6＋8＝2，终点在起点以东 2 千米。']],
 '26c':['路程要算每一段','位置告诉你停在哪里，路程告诉你走了多远。用里程表来看，掉头后走过的路也要加进去。',
  ['从家到书店 3 千米，原路回家后里程表增加多少？',['6 千米','0 千米','3 千米'],'去程 3 千米，回程又走了 3 千米。','回到原点，位置是 0，车轮仍然走过了路。','只算了去程。'],
  ['向东走 4 千米，再往西走 7 千米，一共走几千米？','11','两段路都是实际走过的。','4＋7＝11 千米。'],
  ['向西 5 千米，再向东 2 千米，最后回到原点。全程几千米？','10','先找出最后一段还需要走多远。','还在原点以西 3 千米。全程 5＋2＋3＝10 千米。']],
 '26d':['每千米用量和总量','每千米的耗油量乘总路程，得到全程耗油量。再和出发时的油量比较。',
  ['每千米用油 0.05 升，走 8 千米，怎样求耗油量？',['0.05×8','8÷0.05','0.05＋8'],'8 千米要把 8 个 0.05 升加起来。','已知每份的大小和份数，求总量用乘法。','升和千米不能直接相加。'],
  ['每千米用油 0.05 升，骑 12 千米共用多少升？','0.6','先算 5×12，再看小数点。','0.05×12＝0.60 升。'],
  ['出发时有 1 升油，每千米用 0.04 升。骑 15 千米后还剩几升？','0.4','先算用掉的，再从 1 升里减。','1−0.04×15＝1−0.6＝0.4 升。']],
 27:['自选 · 连除的顺序','按本题的规定，相同的非零数从左往右连除。每两个相邻的数之间有一个除号，除号比数少一个。',
  ['4÷4÷4 的第一步是什么？',['先算左边的 4÷4','先算右边的 4÷4','把三个 4 相乘'],'从左算起，第一步得到 1，还要再除以 4。','这样做相当于给后两个数加了括号。','这里的运算符号是除号。'],
  ['计算 5÷5÷5。','1/5','左边两个 5 先相除。','5÷5＝1，接着 1÷5＝1/5。'],
  ['计算 (−3)÷(−3)÷(−3)÷(−3)。','1/9','每算完一次，把刚得到的结果往下带。','先得 1，再除以 −3 得 −1/3，最后再除以 −3 得 1/9。']]
};
const basicsByPart={
 9:['9','9b'],12:['12','12b','12c'],15:['15','15','15b'],18:['18','18b'],
 21:['21','21b','21c'],23:['23','23b'],24:['24','24b'],25:['25','25','25c'],
 26:['26','26','26c','26d']
};
const basicKey=(i,j)=>basicsByPart[i]?.[j]||String(i);
const bcAudio={"1":[18.869,[[0,"文具店有三本一样的本子，单价被贴纸挡住了。"],[4.13,"先用一个字母代表单价。买三本，就把它加三次。"],[9.035,"把三次相加写成乘法，这个式子就能表示总价。"],[13.365,"收银机显示十二元。加上等号和十二，两边就表示同样多了。"]]],"2":[19.35,[[0,"看窗外的温度计，红线停在零度。零度算负温度吗？"],[5.275,"往下走两格，才是零下两度。负数都在零的下方。"],[10.655,"回到零度，再往上走两格，这一路都没低过零。"],[15.19,"所以，非负数包括正数，也要把零算进去。"]]],"3":[18.468,[[0,"一块巧克力平均分给五个人，每人拿到多少？"],[4.515,"每人五分之一。五份拼回去，正好是一整块。"],[8.585,"两个数相乘正好得一，就叫互为倒数。"],[12.312,"如果一个数是负五，另一个也得带负号，乘起来才能得到正一。"]]],"4":[20.472,[[0,"做一条围巾，需要两团又四分之一团毛线。"],[4.579,"把每团分成四小份。两整团有八份，加上旁边的一份。"],[10.236,"一共九个四分之一，也就是四分之九团。"],[14.29,"做几条，就拿几份这样的用量。整团和零头，都得跟着乘。"]]],"5":[21.508,[[0,"礼品店有三个大盒子。打开看看，每盒里有三个小袋子。"],[5.52,"一共九袋。每袋再放三颗糖，就是二十七颗。"],[10.315,"把刚才的过程写下来，三个三连乘，中间只有两个乘号。"],[15.91,"指数记的是用了几个三。所以这里读作，三的三次方。"]]],"6":[21.586,[[0,"电影院里，十四个同学坐了几排呢？每排有四个座位。"],[5.585,"只有最后一排空了两个座位。人没坐上去，椅子还在呀。"],[10.88,"把两个空位补回来，十四加二，共有十六个位置。"],[15.935,"每四个位置是一排，一共四排。补的是座位，排数没有变。"]]],"7":[20.143,[[0,"把小区门口当作零，地上每块砖一样宽。"],[4.215,"从门口向左走三格，位置记作负三。"],[8.545,"换个方向，向右走三格，位置记作正三。"],[12.755,"位置不同，离门口却都是三格。问距离看格数，问位置还要看方向。"]]],"8":[25.032,[[0,"有十二颗草莓糖，十八颗牛奶糖。想分成一样的礼包，每种都要分完。"],[7.68,"把两种糖的数量，分别拆成几个质数相乘。"],[12.516,"上下各有一个二和一个三。把它们配对，每对取一个。"],[18.18,"二乘三等于六。最多分六包，每包两颗草莓糖，三颗牛奶糖。"]]],"9":[21.906,[[0,"你在一条小路上，先向左走四步，记作负四。"],[4.92,"要回到原地，得往哪个方向走几步呢？"],[9.873,"向右走四步。走的步数一样，方向正好相反。"],[15.118,"负四加四等于零。两个数相加正好得零，就互为相反数。"]]],"9b":[22.312,[[0,"两块半的披萨，能切出几个半块呢？"],[3.719,"每个整的都切成两半，再加旁边那半块，一共五个半块。"],[9.605,"两块半就是二分之五。平均分给五个人，每人半块。"],[15.065,"取其中两个人的份量，正好一整块。所以二分之五，乘五分之二，等于一。"]]],"10":[19.593,[[0,"跑步跑了四十分钟，能写成零点四小时吗？"],[3.705,"看钟面，一整圈是六十分钟。把它分成三段，每段二十分钟。"],[9.33,"四十分钟正好走完两段，占一小时的三分之二。"],[14.15,"所以换成小时，要看它占六十分钟的几分之几，再把分数约简。"]]],"11":[18.311,[[0,"把存钱罐当成一本小账本。放进六元，我们记作正六。"],[5.05,"取走两元，方向反了，所以记作负二。"],[8.35,"把两次变化合起来，正六加负二，净增加四元。"],[12.604,"正负号告诉你往哪个方向变，后面的数字告诉你变了多少。"]]],"12":[21.831,[[0,"两块一样大的巧克力，一块取了二分之一，另一块取了三分之一。"],[6.678,"要看它们差多少，得先把小块切得一样大。"],[11.24,"都切成六份。半块占三份，三分之一块占两份。"],[15.667,"三份减两份，还差一份，也就是六分之一。这就是通分的用处。"]]],"12b":[29.746,[[0,"把平方想成复印两份，再把两份乘起来。复印框里到底放了什么？"],[7.965,"只有三在框里，三乘三得九。框外的负号最后添回来，得到负九。"],[15.605,"加一对括号，把负号也框进去。这次两份都是负三。"],[21.773,"负三乘负三等于九。所以先找准平方的范围，再判断结果的符号。"]]],"12c":[23.911,[[0,"有三张半价券，还有三张翻倍卡。每拿出一张半价券，就配一张翻倍卡。"],[7.585,"先减半，再翻倍，数量刚好回到原来的大小。"],[12.11,"如果翻倍时还要把箭头掉个头，每配一对，方向就变一次。"],[18.365,"三对掉头三次，最后朝左。换成四对，就又朝右了。"]]],"13":[22.384,[[0,"玩积分游戏，先赚四分，又扣四分。这一轮总共变了几分？"],[5.92,"一加一减，刚好抵消。相反数相加，得到零。"],[9.53,"再看一根一米长的彩带，剪成三等份。每份三分之一米。"],[15.47,"拿三份正好一米。互为倒数的两个数相乘，得到一。看清是加还是乘。"]]],"14":[23.422,[[0,"把吸管每十根扎成一捆。桌上有三捆，还有四根散的。"],[6.148,"三捆就是三个十，合起来三十根。"],[9.525,"再加四根，就是三十四。左边的三，站在十位上。"],[15.32,"把散的吸管盖起来，数量先用字母表示。三十加上这个数，才是总根数。"]]],"15":[25.274,[[0,"两个小朋友分别站在家门两边。一个离家两米，一个也离家两米。"],[7.02,"方向相反，可他们各自要走的距离，合起来有四米。"],[11.935,"一个人先到家。现在他离家零米，另一个人还要走两米。"],[17.835,"只有两个人都到家，总距离才是零。两个绝对值的和为零，也是这个道理。"]]],"15b":[24.874,[[0,"清早气温是负二度，傍晚是三度。清早的温度减去傍晚的温度，怎么算？"],[7.735,"先摆好两个空格，中间的减号先别动。"],[12.185,"清早填负二，傍晚填三。从负二开始，再往左走三格。"],[17.807,"停在负五。要是把两个位置交换，温差的大小没变，符号却反了。"]]],"16":[21.914,[[0,"两条小鱼，一条在水下两米，一条在水下五米。哪条更靠近水面？"],[6.165,"把水面当作零。两条鱼的位置分别是负二和负五。"],[10.65,"负二在负五上面，所以负二更大。负数离零越近，数就越大。"],[16.31,"再看竖线。负五的绝对值是五，外面再添负号，才回到负五。"]]],"17":[22.383,[[0,"把一张方桌放好，四条边，每边坐一个人。"],[3.851,"拼上第二张桌子，贴在一起的两条边，就都不能坐人了。"],[9.13,"原来有四个座位，每次拼桌只多两个。拼成四张，要拼几次呢？"],[15.27,"第一张已经在了，只拼三次。摆小棒也一样，要分清总共有几格，后来添了几格。"]]],"18":[23.754,[[0,"从家走到学校，一共六格路。小卖部在中间，顺路经过它。"],[5.89,"家到小卖部两格，再走四格到学校，合起来还是六格。"],[11.605,"如果小卖部搬到学校外面一格，买完东西还要回来。"],[17.275,"多走出去一格，又走回来一格。总共八格。多出的路，要算两次。"]]],"18b":[24.629,[[0,"一张游乐票写着，六岁到十岁可以入场，包括六岁和十岁。"],[5.715,"刚满六岁的小朋友能进去吗？能，所以左端要画实心点。"],[11.309,"十岁也能进去，右端同样画实心点。两边的不等号都带等号。"],[17.341,"要是改成不满十岁，十岁就不能进了。把右端改成空心，去掉右边的等号。"]]],"19":[17.912,[[0,"记账本上原来有十元。买东西扣四元，还剩六元。"],[4.478,"后来发现，这笔扣款记错了，要把它撤掉。"],[8.22,"撤掉扣款，就要把四元加回来。六减负四，等于六加四。"],[13.38,"回到十元。减去一个负数，相当于加上它的相反数。"]]],"20":[19.584,[[0,"你有二十元，想买两盒彩笔。每盒摆成三行，每行三支，每支一元。"],[6.044,"先算一盒，三乘三是九。这就是三的平方。"],[9.585,"两盒要付两份九元，一共十八元。"],[12.67,"最后才从二十元里扣掉十八元。看，先算乘方，再做乘法，最后做减法。"]]],"21":[22.872,[[0,"玩一局积分游戏，答错一次，扣掉三的平方那么多分。"],[5.695,"平方只管三，三乘三是九。扣九分，记作负九。"],[10.225,"如果刚才这笔扣分要撤销，就得把九分加回来。"],[15.11,"撤销两笔这样的扣分，一共加回十八分。负二乘负九，结果就是正十八。"]]],"21b":[31.192,[[0,"一壶果汁有两升，每杯装三分之二升。可以装满几杯？"],[6.82,"把每升都分成三小份，两升就有六小份。"],[11.427,"每杯用掉两小份。把这六小份，两份一组，刚好装满三杯。"],[18.221,"先乘三，算出有几小份。再除以二，看看能装几杯。合起来，就是乘二分之三。除数带负号时，倒数也要带负号。"]]],"21c":[24.142,[[0,"把一块披萨平均切成八份。盘子上原来有七份，吃掉三份。"],[6.382,"现在还剩四份。刚才切好的每一份，有没有变大？"],[11.93,"没有。每一份仍然是八分之一。所以只要算七减三，分母还是八。"],[18.635,"剩下八分之四，拼起来正好半块。最后别忘了约分。"]]],"22":[22.872,[[0,"文具店的礼盒里，有一本五元的本子，还有一支两元的笔。"],[5.72,"买三盒，可以先算每盒七元，再乘三。"],[8.908,"也可以把三本本子放一起，三支笔放一起。十五元加六元，还是二十一元。"],[15.89,"这就是分配律。括号外的数，每一项都要乘到。带着负号，也要一起分过去。"]]],"23":[23.351,[[0,"篮子里有五个苹果。我们要拿走几个呢？先看括号里的计划。"],[5.287,"假设原本要拿走两个苹果，后来决定少拿一个。"],[9.472,"先拿走两个，再放回一个。这就解释了为什么，减去括号，里面的减号会变成加号。"],[16.52,"最后整理篮子。苹果和苹果一起数，梨和梨一起数，合并同类项也要这样分开。"]]],"23b":[21.594,[[0,"游戏里一张红牌扣两分，手里有三张红牌。"],[4.15,"每张牌代表负二分。三张加起来，记作三乘负二，也就是负六。"],[10.4,"如果把这三张红牌都撤掉，扣掉的六分就回来了。"],[15.04,"所以，把负二代入负三倍的式子，两个负号都要写出来，结果是正六。"]]],"24":[24.633,[[0,"看这扇长方形窗户，右边高八格，下面贴纸占了三格。"],[5.455,"上面剩几格？用整条边的八格，减去下面的三格，剩五格。"],[10.93,"上面这块三角形，底有六格。跟底垂直的五格，才是它的高。"],[16.87,"复制一块，翻转拼出长方形。两块合起来三十平方格，所以一块占十五平方格。"]]],"24b":[25.831,[[0,"一面墙有三十块方砖。右上角有一小块三角形空白。"],[5.545,"空白的底是四格，高是五格减去下边贴纸的高度。"],[10.635,"把贴纸往上推到两格。空白的高就剩三格，面积是六平方格。"],[17.133,"总面积减去空白，剩二十四平方格。代入以后，看看贴纸变大时，空白是不是变小了。"]]],"25":[25.178,[[0,"周一早上，书架有十本书。周一借出三本，表里记负三。"],[6.06,"书架上还剩七本。负三记录的是变化，七才是现在的数量。"],[12.174,"周二还回来五本。把五加到七上，书架上就有十二本。"],[18.24,"如果问周二结束时有几本，就在这里停。周三借出的两本，先别算。"]]],"25c":[24.234,[[0,"学校义卖，每成交一千元就收一元服务费。千分之一是什么意思呢？"],[7.27,"每一千元算一组。进货两千元，正好两组，收两元。"],[12.386,"卖出三千元，按这次的金额，再收三元。"],[16.1,"前后两次共收五元。原来差价是一千元，减掉五元，实际赚九百九十五元。"]]],"26":[25.586,[[0,"把家门当作零，往东走记作正数。先向东走两格，到了车站。"],[6.19,"接着又向东走三格。要从车站继续走，现在的位置是五。"],[12.15,"再掉头向西走七格。先走五格回到家，还有两格要走。"],[17.92,"最后停在负二，也就是家门以西两格。每一段，都从上一次停下的位置算。"]]],"26c":[27.354,[[0,"小车从家出发，向东开四千米。看，里程表增加了四。"],[6.217,"掉头向西开六千米。车回到家了吗？它已经越过家两千米了。"],[13.677,"还要向东开两千米，才能回到家。"],[17.718,"位置回到了零，里程表却记下了四加六再加二，一共十二千米。掉头也算路程。"]]],"26d":[18.632,[[0,"一辆小车每开一千米，用油零点零五升。"],[3.55,"把一升油分成一百小格。零点零五升，就是其中五小格。"],[8.45,"开四千米，要用四份五小格，一共二十小格。"],[12.705,"二十小格是零点二升。原来有一升，减去用掉的，还剩零点八升。"]]],"27":[29.992,[[0,"有四块一样大的饼，平均分给四个人。你拿到一整块。"],[6.846,"现在，只把你手里的这一块，再平均分给四个人。"],[13.045,"这一回，你只能拿到四分之一块。前一次的结果，就是下一次要分的量。"],[22.34,"从左往右，四除以四，再除以四。三个四，中间只用了两个除号。"]]]};
const bcSource=id=>'audio/basics/b'+id+'.mp3';
// Four beats per story. Position and colour are functions of the recording time,
// so scrubbing, replay and a change of speed all reproduce the same diagram.
const bcStories={
 '1':['文具店的价签','同样的单价','x ＋ x ＋ x','3x 表示总价','3x ＝ 12 是等式'],
 '2':['零度算不算？','0 ℃ 是分界点','−2 < 0','0 和 2 都不小于 0','非负数 ＝ 正数和零'],
 '3':['分巧克力','一整块，五人分','每人 1/5 块','5 × 1/5 ＝ 1','(−5) × (−1/5) ＝ 1'],
 '4':['织围巾的毛线','2 团 ＋ 1/4 团','2 × 4 ＝ 8 份','9 份 ＝ 9/4 团','织 n 条用 (9/4)n 团'],
 '5':['礼盒里有几颗糖？','每盒 3 袋','9 × 3 ＝ 27 颗','3 × 3 × 3','3³ ＝ 27'],
 '6':['电影院的空位','14 人，每排 4 座','还有 2 个空位','14 ＋ 2 ＝ 16 个位置','16 ÷ 4 ＝ 4 排'],
 '7':['门口的地砖','从 0 出发','左边是 −3','右边是 ＋3','|−3| ＝ |3| ＝ 3'],
 '8':['糖果装礼包','12 颗和 18 颗','拆成质因数','每对取一个','2 × 3 ＝ 6 包'],
 '9':['原路返回','向左 4 步','还差几步？','向右 4 步','−4 ＋ 4 ＝ 0'],
 '9b':['披萨切成半块','2 块半','一共有 5 个半块','每人分半块','5/2 × 2/5 ＝ 1'],
 '10':['跑步四十分钟','40 分钟是 0.4 小时吗？','60 ÷ 3 ＝ 20 分钟','40 分钟占 2 段','40 分钟 ＝ 2/3 小时'],
 '11':['我的存钱罐','存入 ＋6 元','取出 −2 元','＋6 ＋ (−2) ＝ ＋4','方向看符号，多少看数字'],
 '12':['一样大的小块','1/2 和 1/3','把每块都分成 6 份','3/6 和 2/6','3/6 − 2/6 ＝ 1/6'],
 '12b':['平方复印机','先找复印框','−3² ＝ −(3 × 3) ＝ −9','(−3)² ＝ (−3) × (−3)','(−3)² ＝ 9'],
 '12c':['半价券和翻倍卡','一张配一张','1/2 × 2 ＝ 1','每对的积变成 −1','奇数对向左，偶数对向右'],
 '13':['抵消与拼合','赚 4 分，又扣 4 分','4 ＋ (−4) ＝ 0','1 米分成 3 份','3 × 1/3 ＝ 1'],
 '14':['十根扎一捆','3 捆和 4 根','3 × 10 ＝ 30','30 ＋ 4 ＝ 34','30 ＋ a'],
 '15':['两人都到家了吗？','左边 2 米，右边 2 米','|−2| ＋ |2| ＝ 4','0 ＋ 2 ＝ 2 米','0 ＋ 0 ＝ 0 米'],
 '15b':['早晚温度','清早 −2 ℃，傍晚 3 ℃','清早减傍晚','(−2) − 3','−5 和 ＋5 方向相反'],
 '16':['水下的两条鱼','哪条鱼更浅？','水面记作 0','−2 > −5','−|−5| ＝ −5'],
 '17':['拼桌多了几个座位？','第一张坐 4 人','4 ＋ 4 − 2 ＝ 6 人','已有一张，再拼几次？','4 ＋ 2 × (4 − 1) ＝ 10 人'],
 '18':['上学路上的小卖部','家到学校 6 格','2 ＋ 4 ＝ 6','要走到校门外面','6 ＋ 1 ＋ 1 ＝ 8'],
 '18b':['游乐园的门票','6 岁到 10 岁，包含两端','6 ≤ 年龄','6 ≤ 年龄 ≤ 10','6 ≤ 年龄 < 10'],
 '19':['撤销一笔扣款','10 − 4 ＝ 6 元','撤销 −4 元','6 − (−4) ＝ 6 ＋ 4','6 ＋ 4 ＝ 10 元'],
 '20':['两盒彩笔','每盒 3 行，每行 3 支','3² ＝ 3 × 3 ＝ 9','9 × 2 ＝ 18 元','20 − 3² × 2 ＝ 2 元'],
 '21':['撤销两次扣分','扣 3 的平方','−3² ＝ −9','撤销扣分，变成加分','(−2) × (−9) ＝ 18'],
 '21b':['果汁能装满几杯？','2 升，每杯 2/3 升','2 × 3 ＝ 6 份','6 ÷ 2 ＝ 3 杯','2 ÷ (2/3) ＝ 2 × (3/2) ＝ 3'],
 '21c':['披萨还剩几块？','7 份吃掉 3 份','每份大小没变','7/8 − 3/8 ＝ 4/8','4/8 ＝ 1/2'],
 '22':['文具礼盒的两种算法','每盒 5 ＋ 2 元','3 × (5 ＋ 2) ＝ 21','3 × 5 ＋ 3 × 2 ＝ 21','括号里的每一项都要乘'],
 '23':['少拿一个苹果','先有 5 个苹果','计划拿走 (2 − 1) 个','5 − (2 − 1) ＝ 5 − 2 ＋ 1','同类放在一起数'],
 '23b':['红牌代表多少分？','每张 −2 分','3 × (−2) ＝ −6','撤销 −6 分','(−3) × (−2) ＝ 6'],
 '24':['窗户上的三角形','整条边高 8 格','上段 8 − 3 ＝ 5 格','底 6 格，高 5 格','6 × 5 ÷ 2 ＝ 15'],
 '24b':['墙上的贴纸','6 × 5 ＝ 30','空白的高是 5 − x','4 × (5 − 2) ÷ 2 ＝ 6','30 − 6 ＝ 24'],
 '25':['书架上的借还记录','借出 3 本，记作 −3','10 − 3 ＝ 7 本','7 ＋ 5 ＝ 12 本','问周二，就停在周二'],
 '25c':['义卖的服务费 · 自选','1‰ ＝ 每千元收 1 元','2 000 × 1‰ ＝ 2 元','3 000 × 1‰ ＝ 3 元','1 000 − 2 − 3 ＝ 995 元'],
 '26':['从车站接着走','向东 2 格','2 ＋ 3 ＝ 5','5 − 7','−2 在家以西 2 格'],
 '26c':['小车的里程表','向东开 4 千米','位置 4 − 6 ＝ −2','再向东开 2 千米','4 ＋ 6 ＋ 2 ＝ 12 千米'],
 '26d':['油量表上的小格','每千米用油 0.05 升','5/100 ＝ 0.05','4 × 5 ＝ 20 格','1 − 0.05 × 4 ＝ 0.8 升'],
 '27':['分完再分 · 自选','4 ÷ 4 ＝ 1','只拿刚分到的 1 块','1 ÷ 4 ＝ 1/4','4 ÷ 4 ÷ 4 ＝ 1/4']
};
function bcFrame(id,step,t){
 const ink='#184840',sea='#137c70',mint='#9dddc4',orange='#ed9957',rust='#a54b1d',lemon='#ffcf73',ivory='#fffcf2',slate='#52766c',fog='#daebe3',rose='#dd685b';
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rect=(x,y,w,h,c,r=5,b='none',bw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}" stroke-width="${bw}"/>`;
 const dot=(x,y,r,c,b='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
 const line=(x,y,X,Y,c=ink,w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c}" fill="none" stroke-linecap="round" stroke-width="${w}" stroke-dasharray="${d}"/>`;
 const path=(d,c='none',b=ink,w=2)=>`<path d="${d}" fill="${c}" stroke="${b}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const txt=(x,y,str,size=20,c=ink,weight=600)=>sheetMath.svg(x,y,str,c,size,weight,'middle',true);
 const g=(x,y,s,a=1,angle=0,size=1)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" opacity="${a}">${s}</g>`;
 const ease=v=>{const p=Math.max(0,Math.min(1,v));return p*p*(3-2*p)};
 const f=(n,a=.05,b=.8)=>ease((step+t-n-a)/(b-a)),seq=(n,i,len)=>f(n,.06+i*.65/len,.32+i*.65/len);
 const tag=(x,y,s,col=sea,w=98)=>rect(x-w/2,y-15,w,30,col,10)+txt(x,y,s,17,'white');
 const card=(x,y,w,str,col=sea)=>rect(x-w/2,y-22,w,44,'#ffffff',9,col,2)+txt(x,y,str,22,col);
 const money=(x,y,v)=>dot(x,y,17,lemon,'#c78129',2)+dot(x,y,13,'none','#edaf48',1.5)+txt(x,y,v,17,'#835119');
 const book=(x,y,c)=>g(x,y,rect(-24,-31,48,62,c,4,ink)+rect(-17,-18,34,16,ivory,2)+line(-15,22,15,22,ivory)+line(-18,-29,-18,28,ink));
 const pen=(x,y,c)=>g(x,y,rect(-6,-29,12,50,c,2,ink)+path('M-6 21L0 34L6 21Z',lemon)+rect(-6,-30,12,8,ivory,2,ink)+line(-2,27,2,27));
 const person=(x,y,c)=>g(x,y,dot(0,-20,10,'#ffcf93',ink)+path('M-10 -20Q-12 -38 7 -29L12 -21L2 -24L-4 -19Z',ink)+path('M-15 10Q-16 -10 0 -10Q16 -10 15 10Z',c,ink)+line(-7,12,-7,19,ink,5)+line(7,12,7,19,ink,5));
 const home=(x,y)=>g(x,y,rect(-20,-6,40,29,ivory,3,ink)+path('M-27 -5L0 -28L27 -5Z',orange)+rect(-6,4,12,19,sea,2));
 const axis=(lo,hi,zero=0,y=132)=>{
  const pos=n=>32+336*(n-lo)/(hi-lo);
  art+=line(20,y,382,y)+path(`M373 ${y-5}L383 ${y}L373 ${y+5}`)+many(hi-lo+1,k=>line(pos(k+lo),y-5,pos(k+lo),y+7)+txt(pos(k+lo),y+23,k+lo,16,k+lo===zero?rust:ink));
  return pos
 };
 const arrow=(x,X,y,c=sea)=>Math.abs(X-x)<3?'':line(x,y,X,y,c,5)+g(X,y,path('M-9 -6L1 0L-9 6Z',c,c),1,X<x?180:0);
 const pie=(x,y,r,n,start,count,c=orange,spread=0)=>many(n,k=>{
  const rad=Math.PI*2/n,p=k*rad-Math.PI/2,q=p+rad,m=(p+q)/2;
  return g(x+spread*Math.cos(m),y+spread*Math.sin(m),path(`M0 0L${r*Math.cos(p)} ${r*Math.sin(p)}A${r} ${r} 0 0 1 ${r*Math.cos(q)} ${r*Math.sin(q)}Z`,k>=start&&k<start+count?c:fog,ivory,2))
 });
 const counter=(x,y,c)=>dot(x,y,12,c,ink,1.2)+dot(x-3,y-4,3,ivory);
 const s=step;let art='';
 switch(id){
  case '1':{
   art+=many(3,k=>g(86+114*k,81-25*(1-seq(0,k,3)),book(0,-6,[mint,orange,lemon][k])+tag(0,47,s===0?'？':'x 元',sea,72),seq(0,k,3)));
   art+=txt(200,182,['一本多少钱？','x  ＋  x  ＋  x','3x','3x  ＝  12'][s],26,ink);break
  }
  case '2':{
   const v=-2*f(1)+4*f(2,.03,.88),y=105-v*30;
   art+=rect(86,15,28,168,'white',14,ink)+rect(94,y,12,190-y,rose,6)+dot(100,187,19,rose,ink);
   art+=many(5,i=>line(114,45+30*i,129,45+30*i)+txt(151,45+30*i,2-i,18));
   art+=g(0,0,rect(174,30,183,88,mint,10)+txt(266,74,'包括 0',23),f(3)*.95);
   art+=line(45,y,83,y,rust,3)+tag(272,159,Math.round(v)+' ℃',v<-.01?rust:sea);break
  }
  case '3':{
   const d=f(0)-f(1,.2,.85);
   art+=many(5,k=>g(200+(k-2)*(49+21*d),76,rect(-24,-36,48,72,'#8d543c',6,ink)+rect(-17,-29,34,58,'#bf7752',4)+txt(0,0,'1/5',16,ivory)));
   art+=s<2?many(5,k=>person(60+70*k,163,k%2?mint:orange)):card(200,164,263,s===2?'5 × 1/5 ＝ 1':'(−5) × (−1/5) ＝ 1',s===2?sea:rust);break
  }
  case '4':case '9b':{
   const pizza=id==='9b',n=pizza?2:4,num=2*n+1;
   art+=many(3,k=>pie(74+126*k,78,48,n,0,k===2?1:n,pizza?orange:sea,5*f(1)));
   if(!pizza)art+=many(2,k=>g(74+126*k,78,path('M-35 -25Q-4 -13 22 36M-26 -34Q5 -21 32 24M-11 -40Q17 -29 41 9M-39 -9Q-13 4 10 40M-40 7Q-25 18 -9 40','none',mint,3),1-f(1)));
   art+=many(num,k=>g(200+(k-(num-1)/2)*(pizza?58:36),161,counter(0,0,pizza?orange:sea),seq(1,k,num)));
   if(pizza&&s===2)art+=many(5,k=>g(84+k*58,197,person(0,0,k%2?mint:orange),seq(2,k,5),0,.5));
   if(s===3)art+=pizza?g(0,0,rect(55,139,114,44,'none',12,rust,3)+txt(113,201,'拼成 1 块',17,rust),f(3)):txt(200,200,'每条都要 9 份',17);
   break
  }
  case '5':{
   art+=many(3,k=>g(78+122*k,104,rect(-54,-65,108,130,'#f6d8a3',10,'#956332')+many(3,j=>g(0,-40+j*40,rect(-45,-16,90,32,ivory,8,'#cda873')+many(3,l=>g(-28+28*l,0,counter(0,0,[mint,rose,orange][j]),seq(1,l,3))),seq(0,j,3)))));
   art+=txt(200,191,s===0?'每盒 3 袋':s===1?'每袋 3 颗':s===2?'3  ×  3  ×  3':'3³  ＝  27',21);break
  }
  case '6':{
   art+=rect(82,11,236,8,ink)+many(16,k=>{
    const x=131+k%4*52,y=44+Math.floor(k/4)*43,empty=k>=14;
    return g(x,y,rect(-19,-16,38,31,empty?'white':mint,6,empty?rust:sea,2)+rect(-20,6,40,9,empty?lemon:sea,4)+
    (empty?g(0,-4,txt(0,0,'空',15,rust),f(1)):g(0,1,dot(0,-8,7,ink)+path('M-10 3Q0 -10 10 3Z',ink,ink),seq(0,k,14))))
   });
   art+=g(0,0,rect(209,151,97,43,'none',10,rust,3)+txt(342,170,'＋2',19,rust),f(2));
   if(s===3)art+=many(4,k=>g(62,44+43*k,tag(0,0,(k+1)+' 排',sea,57),seq(3,k,4)));break
  }
  case '7':case '9':case '15':case '15b':case '26':case '26c':{
   const pos=axis(-5,5),car=id==='26c',road=id==='26'||car;
   if(id==='15'){
    const a=-2+2*f(2),b=2-2*f(3);
    art+=home(pos(0),45)+arrow(pos(a),pos(0),119,sea)+arrow(pos(b),pos(0),119,orange)+person(pos(a)-11,95,sea)+person(pos(b)+11,95,orange)+txt(200,190,Math.round(b-a)+' 米',22);break
   }
   const swapped=id==='15b'&&s===3&&t>=.36;
   const v=id==='7'?(s<2?-3*f(1):3*f(2)):id==='9'?-4*f(0)+4*f(2):id==='15b'?(swapped?3+2*f(3,.4,.9):-2-3*f(2)):car?4*f(0)-6*f(1)+2*f(2):2*f(0)+3*f(1)-7*f(2);
   if(id==='15b')art+=card(200,35,245,['清早 −2　傍晚 3','□  −  □','(−2)  −  3',swapped?'3  −  (−2)':'(−2)  −  3'][s]);
   else art+=home(pos(0),42);
   if(id==='7'&&s===3)art+=dot(pos(-3),132,7,orange)+line(pos(-3),132,pos(0),132,orange,5);
   if(id==='26')art+=tag(pos(2)+23,36,'车站',sea,69);
   const start=id==='9'&&s>=2?-4:id==='15b'&&s>=2?(swapped?3:-2):car?[0,4,-2,-2][s]:road?[0,2,5,5][s]:0;
   if(start!==0)art+=dot(pos(start),132,5,slate);
   art+=arrow(pos(start),pos(v),126,v<start?orange:sea);
   art+=road?g(pos(v),97,rect(-25,-6,50,17,orange,5,ink)+path('M-18 -6L-10 -19H10L19 -6Z',lemon)+dot(-14,12,6,ink)+dot(14,12,6,ink)):person(pos(v),96,sea);
   art+=tag(200,190,car?'里程　'+Math.round(4*f(0)+6*f(1)+2*f(2))+' 千米':id==='7'&&s===3?'离门口都是 3 格':(id==='15b'?(s>=2?'相减得　':'清早　'):'位置　')+Math.round(v)+(id==='15b'?' ℃':''),sea,170);break
  }
  case '8':{
   const count=s===3?6:0;
   if(s===0)art+=many(2,k=>g(0,k*92,txt(70,62,k?'18 颗':'12 颗',18)+many(k?18:12,j=>g(131+28*(j%9),48+Math.floor(j/9)*28,counter(0,0,k?mint:rose),seq(0,j,k?18:12)))));
   else if(count)art+=many(6,j=>g(50+j*60,97,rect(-25,-74,50,148,'none',10,slate,1.5)+many(5,k=>counter(0,k*26-52,k<2?rose:mint)),seq(3,j,6)))+txt(200,194,'每包 2 颗红的、3 颗绿的',17);
   else art+=many(2,k=>txt(63,68+k*80,k?'18 ＝':'12 ＝',22)+many(3,j=>g(132+j*95,68+k*80,dot(0,0,23,j<2&&s===2?mint:ivory,sea)+txt(0,0,j===0?2:j===1?3:k?3:2,23)+(j<2?txt(47,0,'×'):''),seq(1,j,3))))+many(2,j=>g(0,0,rect(100+j*95,30,64,155,'none',14,orange,3),seq(2,j,2)));break
  }
  case '10':{
   const angle=240*f(0)-120*f(1)+120*f(2);
   art+=dot(126,109,92,'white',ink)+many(60,j=>g(126,109,line(0,-87,0,j%5?-83:-76,ink,j%5?1:3),1,j*6));
   const wedge=`M0 0L0 -72A72 72 0 0 1 62.35 36Z`;
   art+=many(3,j=>g(126,109,path(wedge,j===0?mint:j===1&&s!==1?lemon:fog,'white'),.94,j*120));
   art+=g(126,109,line(0,0,0,-73,rust,4),1,angle)+dot(126,109,6,ink);
   art+=txt(304,73,'60 分钟',22)+tag(304,123,s===1?'每段 20 分':'40 分钟',sea,116)+txt(304,165,s>=2?'2 段 / 3 段':'一圈 ＝ 1 小时',17);break
  }
  case '11':case '19':case '13':{
   if(id==='13'&&s>=2){art+=many(3,k=>g(200+(k-1)*(110-12*f(3)),103,rect(-48,-24,96,48,mint,2,sea)+txt(0,0,'1/3',22)));art+=txt(200,164,'合起来 1 米',20);break}
   const n=id==='11'?6:id==='19'?10:4,sub=id==='11'?2:4;
   art+=rect(26,40,348,130,'white',16,slate)+line(57,136,343,136,fog,2);
   if(id==='11')art+=rect(142,26,116,10,ink,5);
   const removed=id==='19'?f(0,.53,.94)-f(2):f(1);
   art+=many(n,k=>g(200+(k-(n-1)/2)*(n===10?33:45),96-(k>=n-sub?removed*40:0),money(0,0,1),(id==='19'?1:seq(0,k,n))*(k>=n-sub?1-.78*removed:1),0,n===10?.86:1));
   art+=txt(200,152,id==='19'&&s===1?'撤销扣款':(id==='13'?'积分　':'余额　')+Math.round(n*(id==='19'?1:f(0))-sub*removed),19);
   if(removed>.5)art+=tag(200,193,'−'+sub,rust,76);break
  }
  case '12':{
   const w=270;
   art+=many(2,k=>g(72,36+k*74,rect(0,0,w,48,'#eee2d4',6,'#935f3d')+rect(0,0,w/(k+2),48,k?orange:mint,4)+many(k+1,j=>line((j+1)*w/(k+2),0,(j+1)*w/(k+2),48,ink,2))+many(5,j=>g(45*(j+1),0,line(0,0,0,48,ink,2,'3 4'),seq(1,j,5)))+txt(-34,24,s<2?'1/'+(k+2):(3-k)+'/6',19)));
   art+=g(0,0,rect(162,36,45,48,lemon,5,rust,3)+line(184,92,184,160,rust,2,'5 6')+tag(184,185,'多 1 份',rust,94),f(3));break
  }
  case '12b':case '21':case '23b':{
   const red=id==='23b',square=id==='12b',inside=square&&s>=2;
   if(red){
    art+=many(3,k=>g(100+100*k,89-(s>=2?22*f(2):0),rect(-33,-42,66,84,rose,9,rust)+txt(0,0,'−2',28,'white')+g(0,0,line(-27,33,27,-33,ink,5),f(2)),k?seq(1,k,3):1,6*(k-1)));
    art+=tag(200,166,s===0?'扣 2 分':s===1?'合计 −6 分':'撤销后加回 6 分',s<2?rust:sea,206);break
   }
   const box=inside?'(−3)':'3',move=f(inside?2:1);
   art+=rect(121,20,158,50,'white',9,sea,2)+txt(200,46,inside?'(−3)':'3',25,ink);
   art+=rect(inside?163:186,27,inside?74:28,36,'none',6,orange,3)+txt(inside?247:224,33,'2',16,rust)+(inside?'':txt(171,46,'−',25,rust));
   art+=many(2,k=>g(200+(k?76:-76)*move,56+65*move,card(0,0,74,box),move));
   art+=g(0,0,txt(200,121,'×',24)+(inside?'':txt(53,121,'−',31,rust)+txt(76,120,'(',27,rust)+txt(327,120,')',27,rust)),move);
   if(square||s<2)art+=g(0,0,tag(200,183,inside?'得 ＋9':'得 −9',inside?sea:rust),move);
   else art+=g(0,0,tag(200,180,s===2?'撤销 1 笔，补回 9 分':'撤销 2 笔，补回 18 分',sea,248),f(2));break
  }
  case '12c':{
   const n=s===3?4:3;
   art+=many(n,k=>{
    const x=200+(k-(n-1)/2)*90;
    return g(x,0,tag(0,28,'× 1/2',sea,76)+g(0,76-14*seq(0,k,3),tag(0,0,s>=2?'× (−2)':'× 2',rust,76),seq(0,k,3))+g(0,0,txt(0,100,s>=2?'−1':'1',22),seq(1,k,3)),k===3?f(3,.4,.8):1)
   });
   const turns=3*f(2,.12,.98)+f(3,.48,.96);
   art+=dot(200,161,39,fog)+g(200,161,arrow(-31,31,0),1,turns*180)+txt(310,161,s<2?'大小不变':'掉头 '+Math.round(turns)+' 次',17);break
  }
  case '14':{
   const bundle=many(10,j=>rect(-24+5*j,-52,4,104,j%2?lemon:orange,2,rust,.6))+rect(-27,-8,54,16,sea,3);
   art+=many(3,k=>g(53+77*k,95,bundle+g(0,0,txt(0,76,'10',21),seq(1,k,3)),seq(0,k,3)));
   art+=many(4,k=>rect(283+k*19,43,7,103,orange,3,rust))+g(312,95,rect(-48,-56,96,112,mint,8,sea)+txt(0,0,'a',34),f(3))+txt(311,171,s===3?'a':4,21);break
  }
  case '16':{
   art+=path('M0 33Q25 22 50 33T100 33T150 33T200 33T250 33T300 33T350 33T400 33V220H0Z','#d1eef0','#539998');
   art+=many(6,k=>line(42,33+k*30,53,33+k*30)+txt(22,33+k*30,k?-k:0,15));
   art+=line(48,33,48,183);
   for(const [k,depth,c] of [[0,2,orange],[1,5,sea]]){
    const x=k?263:134,y=33+30*depth;
    art+=g(0,0,line(x,33,x,y,c,3,'4 5')+txt(x+62,y,'−'+depth+' 米',17),f(1));
    art+=g(x-25*(1-f(0)),y,path('M-30 0Q0 -34 30 0Q0 34 -30 0L-46 12V-12Z',c)+dot(15,-3,3,ink)+dot(28,-21,4,'none',slate,1.5))
   }
   if(s>=2)art+=tag(275,69,s===2?'−2 更靠近 0':'|−5| ＝ 5',sea,146);break
  }
  case '17':{
   const n=s===0?1:s===1?2:4;
   art+=many(n,k=>{
    const x=200+(k-(n-1)/2)*72;
    const chair=(x,y,angle=0)=>g(x,y,rect(-13,-8,26,16,orange,4,rust)+line(-9,-4,9,-4,ivory),1,angle);
    return g(x+(k===1&&s===1?(1-f(1))*82:0),106,rect(-36,-36,72,72,mint,4,sea,2)+txt(0,0,k+1,21)+chair(0,-50)+chair(0,50,180)+(k===0?chair(-50,0,-90):'')+(k===n-1?chair(50,0,90):'')+
      (s===1?g(0,0,chair(k===0?50:-50,0,90),1-f(1,0,.55)):''),k<=1?1:seq(2,k-2,2))
   });
   art+=txt(200,194,['先放第 1 张','接缝处让出两个位置','只有外侧能坐','拼了 3 次，多 6 个位置'][s],17);break
  }
  case '18':{
   const pos=x=>36+45*x,v=2*f(1,0,.34)+4*f(1,.36,.92)+f(2)-f(3,.3,.85);
   art+=home(36,41)+rect(pos(6)-24,41,48,30,mint,4,ink)+txt(pos(6),55,'学校',16);
   art+=g(pos(2+5*f(2)),24,tag(0,0,'小卖部',rust,84));
   art+=many(7,k=>rect(pos(k)+1,126,43,20,k===6?lemon:fog,3,slate));
   art+=line(36,122,pos(v),122,sea,5)+person(pos(v),96,orange);
   if(s>1)art+=arrow(pos(6),pos(6+f(2)),160,rust)+arrow(pos(7),pos(7-f(3,.3,.85)),186,sea);
   art+=txt(156,180,s<2?'全程 6 格':'多走 '+Math.round(f(2)+f(3,.3,.85))+' 格',19);break
  }
  case '18b':{
   const x=axis(5,11,6,129);
   art+=rect(57,18,286,76,'#ffe6b1',9,'#e4ad50')+txt(200,39,'游乐园入场券',18,rust)+txt(200,71,s===3?'满 6 岁，不满 10 岁':'6 至 10 岁，含两端',20);
   art+=line(x(6),129,x(10),129,sea,6)+(s===0?txt(x(6),110,'？',20):dot(x(6),129,9,sea,sea,3))+(s<2?txt(x(10),110,'？',20):dot(x(10),129,9,s===2?sea:ivory,sea,3));
   art+=g(x(6),188,tag(0,0,'6 岁可进',sea,108),f(1))+g(x(10),188,tag(0,0,s===3?'10 岁不可进':'10 岁可进',s===3?rust:sea,125),f(2));break
  }
  case '20':{
   art+=many(2,j=>g(105+j*190,99,rect(-78,-80,156,160,ivory,12,slate)+many(9,k=>g((k%3-1)*48,(Math.floor(k/3)-1)*50,pen(0,0,[orange,mint,rose][k%3]),seq(j?2:1,k,9),19,.61)),j===0?1:Math.max(.25,f(2))));
   art+=txt(200,200,s===3?'还剩 2 元':s>=2?'2 盒共 18 支':'3 行，每行 3 支',18);break
  }
  case '21b':{
   const move=f(2,.08,.66),cut=f(1,.08,.54);
   art+=many(2,k=>g(117+k*166,46,txt(0,0,'1 升',19),1-move));
   art+=many(6,k=>{
    const x0=117+166*Math.floor(k/3)+(k%3-1)*(42+12*cut),x1=53+Math.floor(k/2)*126+(k%2)*42;
    return g(x0+(x1-x0)*move,108,rect(-21,-37,42,74,k<3?lemon:orange,4,ink)+g(0,0,txt(0,0,'1/3',16),seq(1,k,6)))
   });
   if(cut<1)art+=many(2,k=>g(117+k*166,108,rect(-63,-37,126,74,k?orange:lemon,5,ink)+path('M-63 -38V-48H63V-38','none',sea,2),1-cut));
   if(s===0)art+=tag(200,185,'一杯装 2/3 升',sea,154);
   if(s===1)art+=g(0,0,tag(200,185,'2 升一共 6 份',sea,154),cut);
   art+=many(3,j=>g(74+126*j,109,path('M-51 -48L-46 40Q-46 48 -38 48H38Q46 48 46 40L51 -48','none',sea,3)+line(-54,-48,-43,-48,sea,3)+line(43,-48,54,-48,sea,3)+txt(0,69,'第 '+(j+1)+' 杯',16),f(2,.32,.72)));
   if(s===3)art+=txt(200,31,t===1?'每升分 3 份，每杯装 2 份':t<.68?'先乘 3，再除以 2':'−2/3 的倒数是 −3/2',18);
   break
  }
  case '21c':{
   const count=7-Math.round(3*f(0,.53,.98));
   art+=pie(133,105,85,8,0,count,orange,4*f(1)*(1-f(3)));
   art+=txt(305,80,'每块 1/8',20)+tag(305,126,s===3?'半块':count+' 份',sea,105);
   if(s===3)art+=line(133,20,133,190,ink,3);break
  }
  case '22':{
   const split=f(2);
   art+=many(3,k=>{
    const x=81+k*119;
    return g(0,0,g(0,0,rect(x-52,31,104,134,ivory,10,slate)+tag(x,142,'7 元',sea,81),1-split)+
     g(x-11+(28-26*k)*split,80-28*split,book(0,0,mint),1,0,.9)+g(x+30-30*split,80+61*split,pen(0,0,orange),1,0,.91),k?seq(1,k,3):1)
   });
   art+=txt(200,193,s<2?'一本 5 元，一支 2 元':'3 本 15 元，3 支 6 元',19);
   if(s>=2)art+=line(33,98,367,98,slate,1,'5 6');break
  }
  case '23':{
   const apple=dot(-7,0,14,rose,rust,1)+dot(7,0,14,rose,rust,1)+dot(0,2,13,rose)+path('M0 -12Q-2 -23 7 -23M1 -17Q-13 -29 -15 -19Q-12 -13 1 -17',sea,sea,2);
   art+=rect(23,47,354,79,'#f6d8ac',12,'#986134');
   art+=many(5,k=>g(69+65*k,88+83*(k===4?f(1):k===3?f(1)-f(2):0),apple,k===4?1-f(3):1));
   art+=s===3?many(2,k=>g(74+50*k,170,path('M0 -19Q8 -21 9 -10C12 0 29 18 0 18S-11 0 -9 -10Q-8 -21 0 -19Z',lemon,ink)+line(0,-18,4,-26,sea,3),seq(3,k,2)))+txt(200,174,'2 个梨',17)+txt(200,22,'4 个苹果',17):txt(124,166,['篮子里有 5 个','先拿出 2 个','再放回 1 个'][s],19);break
  }
  case '24':{
   const turn=f(3),x=98,y=22,w=132,h=110;
   art+=rect(x,y,w,h,ivory,0,ink,2)+rect(x,y+h,w,66,mint,0,ink,2);
   // Rotate the copy 180 degrees around the midpoint of the hypotenuse.
   art+=g(x+w/2,y+h/2,path('M-66 -55H66V55Z',lemon,ink),f(3,.04,.22),turn*180)+path('M98 22H230V132Z','#88cdb5',ink,2.5);
   art+=path('M217 22V35H230','none',ink)+line(65,22,65,198)+txt(38,113,'8',20);
   art+=txt(251,165,'3',20,rust)+g(0,0,txt(256,77,'5',20,sea)+line(240,22,240,132,sea,3),f(1))+g(0,0,txt(166,41,'底 6',16),f(2));
   art+=s===3?txt(327,106,'2 块',19):txt(329,82,s?'8 − 3':'高 8',18);break
  }
  case '24b':{
   const x=55,y=30,w=180,m=2*f(2),Y=y+150-m*30;
   art+=rect(x,y,w,150,mint,1,ink,2)+path(`M115 30H235V${Y}Z`,ivory,ink,2);
   art+=many(5,j=>line(x+(j+1)*30,y,x+(j+1)*30,y+150,slate,1,'3 3'))+many(4,j=>line(x,y+(j+1)*30,x+w,y+(j+1)*30,slate,1,'3 3'));
   art+=line(115,17,151,17,ink)+line(200,17,235,17,ink)+txt(175,16,'4',16)+line(250,30,250,Y,rust,3)+dot(235,Y,6,orange,ink);
   art+=txt(312,64,s===0?'高 5':s===1?'5 − x':'高 '+Math.round(5-m),21,rust)+txt(310,139,s<2?'贴纸':'贴高 '+Math.round(m)+' 格',19)+txt(143,200,'总面积 30',17);
   break
  }
  case '25':{
   art+=rect(19,34,362,116,'#f5dfbd',8,'#9e7549')+rect(16,138,368,12,'#af7a49',4);
   const n=10-3*f(0,.48,.9)+5*f(2);
   art+=many(12,k=>g(38+29*k,137,rect(-11,-71-k%3*7,22,71+k%3*7,k>=7?orange:sea,3,ink)+line(-6,-15,6,-15,ivory,3),ease(n-k)));
   art+=tag(200,33,'现有 '+Math.round(n)+' 本',sea,160)+txt(s===3?136:200,186,s<2?'周一　借出 3 本':s===2?'周二　归还 5 本':'周二停笔',18);
   if(s===3)art+=g(0,0,rect(227,165,132,40,'#f5dfbd',7)+txt(293,184,'周三先遮住',16,rust),f(3));break
  }
  case '25c':{
   const n=s===0?1:2;
   art+=many(2,k=>g(0,k*85,txt(46,55,k?'卖出':s?'进货':'一组',17)+many(k?3:n,j=>g(123+94*j,55,rect(-42,-23,84,46,mint,6,sea)+txt(0,0,'1000',17)+g(35,18,money(0,0,1),seq(k?2:1,j,k?3:n),0,.86))),k?f(2):1));
   art+=txt(200,198,s===3?'手续费　2 ＋ 3 ＝ 5 元':'每 1000 元收 1 元',18);break
  }
  case '26d':{
   const used=5*f(1)+15*f(2);
   art+=many(100,k=>rect(22+k%10*17,23+Math.floor(k/10)*17,15,15,k<Math.round(used)?orange:sea,2));
   art+=txt(289,45,'1 升 ＝ 100 格',18)+txt(289,98,'用掉 '+Math.round(used)+' 格',19,rust)+tag(289,158,'剩 '+(100-Math.round(used))+' 格',sea,139);
   break
  }
  case '27':{
   const take=f(1,.05,.6),divide=f(1,.58,.96);
   art+=many(4,k=>g(56+96*k,159,person(0,0,k?mint:orange)+txt(0,40,k?'同学':'你',16)));
   art+=many(4,k=>g(56+k*96,70,pie(0,0,39,4,0,4,orange),k?(1-take)*seq(0,k,4):1-take));
   art+=g(56+144*take,67,pie(0,0,44,4,0,4,orange,7*divide),take*(1-f(2,.03,.38)));
   art+=many(4,k=>g(56+96*k,68,pie(0,0,40,4,0,1,k?lemon:orange),seq(2,k,4)));
   break
  }
 }
 return `<svg viewBox="0 0 400 220" role="img" aria-label="${esc(bcStories[id][0]+'，'+bcStories[id][s+1])}" xmlns="http://www.w3.org/2000/svg">${art}</svg>`
}
// One spoken explanation in the child's own words, without recording or scoring.
const bcRetell={
 '1':['“3x”和“3x＝12”分别告诉你什么？','3x 表示三本的总价。等号又告诉我们，这笔总价正好是 12 元。'],
 '2':['零度不算正温度，为什么还能算进非负数？','非负就是没有低于 0。零正好在分界线上，所以也算。'],
 '3':['为什么 0 找不到自己的倒数？','倒数要和原数相乘得 1。0 乘任何数都得 0，没法拼出 1。'],
 '4':['织两条围巾，只把零头乘 2，会少算什么？','还少算了第二条的两整团。每条都得用 9 小份，两条就是 18 小份。'],
 '5':['三个 3 连乘只有两个乘号，指数为什么写 3？','指数数的是因数。盒数、每盒的袋数、每袋的糖数各用一个 3，共有三个 3。'],
 '6':['空了两把椅子，为什么人数要加 2？','求排数要数全场的座位。有人坐的 14 把，加上空的 2 把，才是所有椅子。'],
 '7':['只知道离门口 3 格，能确定在哪块砖上吗？','还得知道方向。左边第 3 格是 −3，右边第 3 格是 3，都符合。'],
 '8':['12 颗和 18 颗糖都能分成 3 包，为什么还能再分？','每包有 4 颗和 6 颗，还能各分一半。分成 6 包后，每包的 2 颗和 3 颗再也分不匀了。'],
 '9':['如果第一步就向右走 4 格，怎样走回原地？','往左走 4 格。两次走的格数一样，方向相反，合起来就是 0。'],
 '9b':['两块半披萨的倒数，为什么要先数清一共有几个半块？','一共有 5 个半块，取其中 2 个才是一整块。所以要取总量的 2/5。'],
 '10':['0.4 小时到底有多少分钟？怎么检验？','把 60 分钟平均分成 10 份，每份 6 分钟。取 4 份是 24 分钟。'],
 '11':['账本上的 −2 元，能告诉你罐里还剩多少钱吗？','它只告诉你取走了 2 元。还要知道原来有多少，才能求出余额。'],
 '12':['同样叫“一份”，为什么半块和三分之一块不能直接抵消？','两份大小不同。把它们都切成六分之一，就能看出 3 份比 2 份多 1 份。'],
 '12b':['−3² 和 (−3)² 里，负号各出现几次？','前一个只把 3 复制两份，负号留在外面。后一个复制整个 −3，两个负号相乘得正。'],
 '12c':['多配一对半价券和负的翻倍卡，什么变了？','每一对的积是 −1。乘它，大小不变，方向掉一次头，所以只要数奇偶。'],
 '13':['看到“相反数”和“倒数”，各用什么办法检查？','把相反数加起来，和应为 0。把互为倒数的两个数乘起来，积应为 1。'],
 '14':['同样是数字 3，放在十位和个位各代表多少根？','十位是 3 捆，每捆 10 根，共 30 根。个位是散放的 3 根。'],
 '15':['两人站在家的两边，为什么路程不能抵消？','距离只数还要走几格，最小是 0。只要还有一个人没到家，总距离就大于 0。'],
 '15b':['把“清早减傍晚”换成“傍晚减清早”，哪一点变了？','前者从 −2 往左走 3 格，后者从 3 往右走 2 格。答案从 −5 变成了 5。'],
 '16':['−5 离水面更远，为什么反而比 −2 小？','水面以下，越往下位置越低。−5 在 −2 下方，所以 −5 小。'],
 '17':['拼 4 张桌子，为什么只算 3 次新增？换成小棒呢？','第 1 个已经在了，只添 3 次。拼桌每次多 2 个座位，拼方格每次只添 3 根小棒。'],
 '18':['小卖部再往校外挪 1 格，为什么路线会多出 2 格？','去的时候多走 1 格，回到校门还得多走 1 格。两个方向都要计入路程。'],
 '18b':['规定“不满 10 岁”，过 10 岁生日当天还能进去吗？','当天就满 10 岁了，不能进。数轴上把 10 画成空心点，表示取不到。'],
 '19':['撤销一笔扣款，为什么余额会增加？','扣款把钱拿走，撤销就要把钱放回去。减去 −4 元，余额就增加 4 元。'],
 '20':['20 − 3² × 2 里，为什么最后才做减法？','先算出一盒彩笔的支数，再算两盒共要多少钱，才能从 20 元里扣掉这笔钱。'],
 '21':['扣 9 分和撤销一次扣 9 分，方向有什么不同？','扣分是减少，撤销是把分加回来。撤销两笔就加回 9＋9，也就是 18 分。'],
 '21b':['除以 2/3 时，乘 3 和除以 2 各在数什么？','每升有 3 小份，先乘 3 数出总份数。每杯要 2 小份，再除以 2 数出杯数。'],
 '21c':['吃掉 3 份披萨，为什么分母还是 8？','切法没变，每份还是整块的 1/8。变的是手里有几份，所以只减分子。'],
 '22':['买三盒，写成 3 × 5 ＋ 2，漏算了什么？','每盒都有一支笔。只加 2 元就漏了两支笔，还要把 2 元也乘 3。'],
 '23':['5 − (2 − 1) 里的“少拿一个”，为什么变成加 1？','先拿走 2 个就拿多了。要做到少拿 1 个，就得再放回 1 个。'],
 '23b':['把 −2 填进 −3x，两个负号各表示什么？','−2 是一张牌扣的分。前面的负号表示撤销，撤销三张牌，正好加回 6 分。'],
 '24':['为什么把三角形的底乘高，最后还要除以 2？','底乘高算出了整个长方形。它由两个完全一样的三角形拼成，一个只占一半。'],
 '24b':['贴纸再高 1 格，空白部分的面积会怎样变？','空白三角形的底仍是 4 格，高少 1 格。面积就少了 4 × 1 ÷ 2，也就是 2 平方格。'],
 '25':['表里写着“＋5”，能说书架上只有 5 本吗？','＋5 代表还回来 5 本。要把这 5 本加到前一天剩下的 7 本上。'],
 '25c':['只拿赚到的差价算服务费，漏了什么？','买进和卖出都要收费。两次分别按 2000 元、3000 元算，共收 5 元。'],
 '26':['第二段向东走 3 格，为什么停在 5，不在 3？','这一段从车站的 2 出发，接着往右数三格，依次是 3、4、5。'],
 '26c':['小车回到家，里程表为什么没有回到 0？','位置看停在哪里，里程看一共开过多少路。来回的每一段路都要加进去。'],
 '26d':['油表上用掉了 20 小格，为什么是 0.2 升？','一升有 100 小格，每格 0.01 升。20 格就是 20/100 升，写作 0.2 升。'],
 '27':['第二次分饼，为什么从 1 块开始分？','第一次已经分完，你只拿到 1 块。第二次只分手里的这 1 块，所以每人得 1/4 块。']
};
// A single media clock drives the illustration, subtitles, equation and playhead.
// The quiz stays mounted so opening a story never discards a student's draft.
let bcSession=null,bcMuted=false;
const bcTime=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function stopBasicFilm(restore=false){
 const old=bcSession;
 if(!old)return;
 bcSession=null;old.release();
 if(restore&&$('basicPane'))$('basicPane').querySelector('[data-bc-open]')?.focus({preventScroll:true})
}
function playBasicFilm(run=true,pane=$('basicPane'),id=basicKey(pageNo,subPart),onQuiz=null){
 paperReader.pause();
 if(!pane)return;
 stopBasicFilm();if(playing||preAudio)stop(false);
 const story=bcStories[id],[duration,beats]=bcAudio[id],step=+pane.dataset.step||0;
 const root=document.createElement('section');
 root.className='bc-film';root.id='bcRoot';root.setAttribute('aria-label',story[0]+'，动画和语音讲解');
 root.innerHTML=`<div class="bc-heading"><span>举例</span><b>${esc(story[0])}</b><button type="button" data-bc="close">${ico('close')}收起</button></div>
 <div class="bc-stage"><div class="bc-art"></div><div class="bc-equation" aria-live="off"></div></div>
 <div class="bc-moments" aria-label="选择讲解步骤">${['看情境','想一想','算一算','找规律'].map((v,k)=>`<button type="button" data-bc="beat${k}" aria-label="第 ${k+1} 步，${v}" title="${esc(beats[k][1])}">${v}</button>`).join('')}</div>
 <p class="bc-subtitle" aria-live="polite"></p>
 <div class="bc-reflect" hidden><button type="button" data-bc="explain" aria-expanded="false">看思路</button><span aria-live="polite"></span></div>
 <div class="bc-bottom"><div class="bc-progress"><input type="range" min="0" step="0.05" max="${Math.ceil(duration*20)/20}" value="0" aria-label="动画讲解进度"><output></output></div>
 <div class="bc-controls"><button class="btn primary" type="button" data-bc="toggle"></button>
 <button type="button" data-bc="again" title="重听这一步" aria-label="重听这一步">重听</button>
 <button type="button" data-bc="mute"></button>${ratePick()}</div>
 <small class="bc-alert" role="status"></small>
 <div class="bc-tail"><span>${esc(basicsBank[id][0])}</span><button type="button" data-bc="quiz">${basicLabels[step]} ${ico('arrow')}</button></div></div>`;
 if(onQuiz)root.querySelector('[data-bc=close]').remove();
 pane.classList.add('bc-live');pane.append(root);pane.scrollTop=0;
 const get=q=>root.querySelector(q),key=n=>get('[data-bc="'+n+'"]'),r=get('input'),art=get('.bc-art'),caption=get('.bc-subtitle');
 const a=new Audio(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let at=0,phase=-1,lastTick=-1,raf=0,on=false,finished=false,silent=false,stamp=0,offset=0,serial=0,pending=null;
 const live=()=>bcSession?.root===root;
 function reflect(show){
  const button=key('explain');
  button.setAttribute('aria-expanded',String(show));
  button.textContent=show?'再想想':'看思路';
  sheetMath.put(get('.bc-reflect span'),(show?'':'说说看　')+bcRetell[id][show?1:0])
 }
 function controls(){
  key('toggle').innerHTML=ico(on?'pause':'play')+(on?'暂停':finished?'再看一遍':at?'继续':'播放');
  key('mute').innerHTML=silent?'重试声音':ico(bcMuted?'mute':'sound');
  key('mute').ariaLabel=silent?'重试声音':bcMuted?'打开声音':'静音';
  key('mute').title=key('mute').ariaLabel;
  root.classList.toggle('bc-finished',finished);
  const note=get('.bc-reflect');
  if(finished&&note.hidden)reflect(false);
  note.hidden=!finished;caption.hidden=finished;
  key('quiz').innerHTML=(onQuiz?'换题自测':finished?'现在试一试':'回到练习')+ico('arrow')
 }
 function paint(time,force=false){
  at=Math.max(0,Math.min(time,duration));
  const j=beats.reduce((idx,v,k)=>v[0]<=at?k:idx,0);
  const progress=(at-beats[j][0])/((beats[j+1]?.[0]??duration)-beats[j][0]);
  const tick=Math.floor(at*24),changed=j!==phase;
  if(changed){
   phase=j;sheetMath.put(caption,beats[j][1],true);sheetMath.put(get('.bc-equation'),story[j+1]);
   root.querySelectorAll('.bc-moments button').forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)))
  }
  if(force||changed||(!reduce.matches&&tick!==lastTick)){
   art.innerHTML=bcFrame(id,j,reduce.matches||finished?1:progress);lastTick=tick
  }
  r.value=finished?r.max:String(at);get('output').textContent=bcTime(at)+' / '+bcTime(duration)
 }
 function end(){
  disarm();on=false;finished=true;cancelAnimationFrame(raf);paint(duration,true);controls()
 }
 function loop(now){
  if(!live()||!on)return;
  if(silent){paint(offset+(now-stamp)*deskSpeed/1000);if(at>=duration){end();return}}
  else if(a.readyState>=1&&!a.seeking&&pending===null)paint(a.currentTime);
  raf=requestAnimationFrame(loop)
 }
 function startClock(){
  cancelAnimationFrame(raf);stamp=performance.now();offset=at;
  if(on)raf=requestAnimationFrame(loop)
 }
 let retried=false,watch=0;
 function disarm(){clearTimeout(watch);watch=0}
 function watchAudio(){
  disarm();
  if(on&&!silent)watch=setTimeout(()=>{if(on&&!a.ended)fallback()},8000)
 }
 function retryVoice(){
  if(!live())return;
  serial++;disarm();
  if(finished)seek(0);
  silent=false;pending=at;a.load();play()
 }
 function fallback(){
  if(!live()||silent)return;
  disarm();serial++;
  if(on&&!retried){
   retried=true;retryVoice();return
  }
  silent=true;a.pause();get('.bc-alert').textContent='声音没连上，可以继续看字幕。';controls();startClock()
 }
 function play(){
  paperReader.pause();
  if(finished)seek(0);
  if(!at)paint(0,true);
  const token=++serial;on=true;controls();
  if(!silent){
   get('.bc-alert').textContent='';a.playbackRate=deskSpeed;watchAudio();
   a.play().catch(err=>{
    if(!live()||token!==serial||!on)return;
    if(err.name==='NotAllowedError'){pause();get('.bc-alert').textContent='点一下播放，就能听到讲解。'}
    else fallback()
   })
  }
  startClock()
 }
 function pause(){
  disarm();serial++;on=false;a.pause();cancelAnimationFrame(raf);controls()
 }
 function seek(t){
  const target=Math.max(0,Math.min(t,duration));
  finished=target>=duration;
  if(!silent){if(a.readyState>=1){a.currentTime=target;pending=null}else pending=target}
  paint(target,true);if(finished)pause();else{controls();startClock()}
 }
 function release(){
  pause();a.onwaiting=a.onplaying=a.onended=a.onloadedmetadata=a.onerror=null;a.removeAttribute('src');a.load();
  root.remove();pane.classList.remove('bc-live')
 }
 root.onclick=e=>{
  const cmd=e.target.closest('[data-bc]')?.dataset.bc;
  if(!cmd)return;
  if(cmd==='quiz'&&onQuiz){onQuiz();return}
  if(cmd==='close'||cmd==='quiz'){
   stopBasicFilm(true);
   if(cmd==='quiz')pane.querySelector('#basicForm input,.bs-options button:not(:disabled),.bs-actions .primary')?.focus({preventScroll:true});
   return
  }
  if(cmd==='explain')reflect(key('explain').getAttribute('aria-expanded')!=='true');
  if(cmd==='toggle')on?pause():play();
  if(cmd==='mute'){
   if(silent){bcMuted=a.muted=false;retryVoice();return}
   bcMuted=!bcMuted;a.muted=bcMuted;controls()
  }
  if(cmd==='again'||cmd.startsWith('beat')){
   const j=cmd==='again'?phase:+cmd.at(-1);
   seek(beats[j][0]);if(cmd==='again'&&!on)play()
  }
 };
 r.oninput=()=>seek(r.value===r.max?duration:+r.value);
 root.onchange=e=>{if(e.target.matches('select')){if(onQuiz)deskSpeed=+e.target.value;a.playbackRate=+e.target.value;startClock()}};
 bcSession={root,release,pause};
 a.onloadedmetadata=()=>{if(pending!==null){a.currentTime=pending;pending=null}a.playbackRate=deskSpeed};
 a.onplaying=disarm;a.onwaiting=watchAudio;
 a.onended=()=>{if(live()&&!silent)end()};a.onerror=fallback;
 a.muted=bcMuted;a.preload='metadata';a.src=bcSource(id);
 paint(0,true);controls();key('toggle').focus({preventScroll:true});
 if(run)play();
 else if(['1','5','8','11','13','14','20'].includes(id))art.innerHTML=bcFrame(id,0,1)
}
window.addEventListener('pagehide',()=>stopBasicFilm());
document.addEventListener('visibilitychange',()=>{if(document.hidden)bcSession?.pause()});

const basicLabels=['辨概念','算一步','换题练'];
const basicTries=(id,k)=>state.basics?.[id]?.[k]||[];
const basicPass=(id,k)=>basicTries(id,k).at(-1)?.ok;
function basicMatch(id,k,val){
 const answer=basicsBank[id][k+2][1];
 if(k===0)return val===answer[0];
 if(!exactNumber(val,answer))return false;
 // Question 10 asks explicitly for a fraction in lowest terms.
 return id!=='10'||sheetMath.inputNumber(val).lowest
}
function validateBasics(data,valid,obj,date){
 if(data==null)return;
 const natPart=(id,j)=>Number.isInteger(j)&&j>=0&&j<rqs(parseInt(id,10)).length&&basicKey(parseInt(id,10),j)===id;
 valid(obj(data));
 for(const [id,record] of Object.entries(data)){
  valid(Object.hasOwn(basicsBank,id)&&obj(record));
  for(const [part,tries] of Object.entries(record)){
   valid(['0','1','2'].includes(part)&&Array.isArray(tries));
   for(const a of tries)valid(obj(a)&&typeof a.value==='string'&&a.value.length<=48&&date(a.date)&&natPart(id,a.part)&&
    (part==='0'?basicsBank[id][2][1].includes(a.value):exactNumber(a.value,a.value))&&a.ok===basicMatch(id,+part,a.value))
  }
 }
}

// The lesson stays mounted and paused while the student practises a prerequisite.
function switchBasicTab(open){
 $('dcSide').hidden=open;
 $('dcCoach').querySelectorAll('.dc-side-tabs button[data-dc^="aid-"]').forEach(b=>{
  const on=b.dataset.dc==='aid-'+(open?'basics':aidTab);
  b.setAttribute('aria-pressed',String(on));b.classList.toggle('active',on)
 })
}
function closeBasics(returnToQuestion=false){
 stopBasicFilm();
 $('basicPane')?.remove();switchBasicTab(false);
 if(returnToQuestion){
  if(deskFull)expandDesk(false);
  if(photoMode||deskTab!=='redo')tapDesk('tab-redo');
  const target=document.querySelector('#dcForm input:checked')||document.querySelector('#dcForm input,#dcAnswer .primary');
  target?.focus({preventScroll:true})
 }
}
function openBasics(k){
 if(playing||preAudio)stop(false);
 if($('dcSide').classList.contains('dc-more-open'))toggleDeskExtra(false);
 const id=basicKey(pageNo,subPart);
 const part=partOf(pageNo,subPart);
 if(!part.help&&!part.tries.length){part.help=true;save();if($('dcAnswer'))drawAnswer()}
 if(!$('basicPane'))$('dcCoach').insertAdjacentHTML('beforeend','<section id="basicPane" aria-label="基础概念和计算"></section>');
 switchBasicTab(true);
 const start=basicLabels.findIndex((_,j)=>!basicPass(id,j));
 showBasicStep(k??(start<0?0:start))
}
function showBasicStep(k,peek=false,repeat=false){
 stopBasicFilm();
 const pane=$('basicPane'),id=basicKey(pageNo,subPart),topic=basicsBank[id];
 const [title,rule,concept]=topic,task=topic[k+2],tries=basicTries(id,k),last=repeat?null:tries.at(-1),done=last?.ok;
 const position=(pageNo+id.charCodeAt(id.length-1)+2)%3;
 const options=[0,1,2].map(j=>(j+position)%3);
 const progress=basicLabels.map((label,j)=>`<button type="button" data-basic-step="${j}" aria-pressed="${k===j}" class="${basicPass(id,j)?'bs-done':''}"><span>${basicPass(id,j)?'✓':j+1}</span>${label}</button>`).join('');
 const choices=options.map((index,j)=>{
  const selected=last&&last.value===concept[1][index];
  return `<button type="button" data-basic-pick="${index}" class="${selected?(done?'bs-yes':'bs-no'):''}" ${done?'disabled':''}><span>${'ABC'[j]}</span>${esc(concept[1][index])}${selected?(done?' ✓':' ✕'):''}</button>`
 }).join('');
 let note='';
 if(last){
  const msg=k===0?concept[2+concept[1].indexOf(last.value)]:done||peek?task[3]:task[2];
  note=`<div class="bs-feedback ${done?'bs-right':'bs-again'}" role="status"><b>${done?(tries.length===1||tries.at(-2).ok?'答对了':'已订正'):k===0?'再选一次':peek?'看完自己算一遍':'再算一次'}</b> ${esc(msg)}</div>`
 }
 const label=rqs(pageNo)[subPart].label.replace(' · 圈记','');
 const next=basicLabels.findIndex((_,j)=>!basicPass(id,j));
 const action=done&&next!==-1?`<button class="btn primary" data-basic-step="${next}">${next===0?'辨一辨概念':next===1?'动手算一步':'换道题试试'}${ico('arrow')}</button>`:
   last&&!done&&k&&!peek?'<button class="btn flat" data-basic-help>看计算过程</button>':'';
 pane.dataset.step=String(k);
 sheetMath.set(pane,`<div class="bs-head"><span>第 ${pageNo} 题${rqs(pageNo).length>1?' · '+esc(label):''}</span><button type="button" class="bc-open" data-bc-open title="${esc(bcStories[id][0])} · ${Math.round(bcAudio[id][0])} 秒">${ico('play')}听动画讲解</button>${done?'<button type="button" class="bs-repeat" data-basic-repeat>再练一次</button>':''}</div>
 <h3>${esc(title)}</h3><div class="bs-rule">${esc(rule)}</div>
 <div class="bs-nav" role="group" aria-label="练习步骤">${progress}</div>
 <p class="bs-question" id="bsQuestion">${esc(task[0])}</p>
 ${k===0?`<div class="bs-options">${choices}</div>`:done?`<div class="bs-value">我的答案　<b>${esc(sheetMath.answer(last.value))}</b></div>`:
 `<form id="basicForm"><input type="text" autocomplete="off" maxlength="32" name="number" aria-labelledby="bsQuestion" placeholder="${task[1].includes('/')?'分子和分母用 / 隔开':'填数字，不写单位'}" required><button class="btn primary">核对</button></form>`}
 ${note}<div class="bs-actions"><button data-basic-back class="btn ${done&&next<0?'primary':'flat'}">${done&&next<0?'回原题验证':'回原题'}</button>${action}</div>`);
 pane.scrollTop=0;
 function submit(value){
  const ok=basicMatch(id,k,value);
  const record=(state.basics??={})[id]??={};
  (record[k]??=[]).push({date:day(),value,ok,part:subPart});
  save();showBasicStep(k);
  const target=ok?pane.querySelector('.bs-actions .primary'):pane.querySelector('#basicForm input,.bs-no');
  target?.focus({preventScroll:true})
 }
 pane.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-bc-open')){playBasicFilm();return}
  if(b.hasAttribute('data-basic-repeat')){showBasicStep(k,false,true);pane.querySelector('#basicForm input,.bs-options button')?.focus({preventScroll:true});return}
  if(b.hasAttribute('data-basic-back')){closeBasics(true);return}
  if(b.hasAttribute('data-basic-pick')){submit(concept[1][+b.dataset.basicPick]);return}
  if(b.hasAttribute('data-basic-step')){
   showBasicStep(+b.dataset.basicStep);
   pane.querySelector('#basicForm input,.bs-nav [aria-pressed=true]')?.focus({preventScroll:true});return
  }
  if(b.hasAttribute('data-basic-help')){showBasicStep(k,true);$('basicForm').elements.number.focus({preventScroll:true})}
 };
 const form=$('basicForm');
 if(form){
  const input=form.elements.number;
  if(last){input.value=last.value;input.select()}
  input.oninput=()=>input.setCustomValidity('');
  form.onsubmit=e=>{
   e.preventDefault();const val=input.value.trim();
   const parsed=sheetMath.inputNumber(val);let msg=parsed.error||'';
   if(!msg&&id==='10'&&exactNumber(val,task[1])&&!basicMatch(id,k,val))msg=sheetMath.reduceTip(parsed);
   if(msg){input.setCustomValidity(msg);input.reportValidity();return}
   submit(val)
  }
 }
}
function basicReport(){
 const groups=[[],[]],follow=[],fixed=[];
 for(const [id,record] of Object.entries(state.basics||{})){
  if(!Object.hasOwn(basicsBank,id))continue;
  const i=parseInt(id,10);
  for(const [step,tries] of Object.entries(record)){
   if(!tries.length)continue;
   const k=Number(step),part=tries.at(-1).part;groups[k===0?0:1].push(tries[0].ok);
   if(tries[0].ok&&tries.at(-1).ok)continue;
   const label='第 '+i+' 题 · '+(rqs(i).length>1?rqs(i)[part].label.replace(' · 圈记','')+' · ':'')+basicsBank[id][0]+' · '+basicLabels[k];
   (tries.at(-1).ok?fixed:follow).push(`<a href="#paper/${i}/base-${part}-${k}">${esc(label)}${ico('next')}</a>`)
  }
 }
 const topics=Object.keys(basicsBank).sort((a,b)=>parseInt(a,10)-parseInt(b,10)||a.localeCompare(b));
 const catalog=topics.map(id=>{
  const i=parseInt(id,10),parts=rqs(i).map((_,j)=>j).filter(j=>basicKey(i,j)===id);
  const part=parts.find(j=>focusIndices(i).includes(j))??parts[0];
  return `<div><span>${i}</span><b>${esc(basicsBank[id][0])}</b><a class="bc-link" href="#paper/${i}/film-${part}" aria-label="第 ${i} 题动画，${esc(bcStories[id][0])}">${ico('play')}动画</a>${[0,1].map(k=>`<a href="#paper/${i}/base-${part}-${k}" aria-label="第 ${i} 题 ${esc(basicsBank[id][0])} ${basicLabels[k]}">${basicPass(id,k)?'✓ ':''}${k===0?'概念':'计算'}</a>`).join('')}</div>`
 }).join('');
 const count=g=>g.length?'首答正确 '+g.filter(Boolean).length+' / '+g.length:'还没练';
 return `<section class="dc-digest bs-report"><div class="spread"><h2>基础概念与计算</h2>${go('overview/basics','按题挑选 '+topics.length+' 组基础练习 '+ico('next'),'flat')}</div>
 <p class="sub">只看“补基础”里的已答练习。换题练计入计算，订正保留首答，不计入月考得分。</p>
 <div class="bs-count"><span>概念辨析　<b>${count(groups[0])}</b></span><span>基础计算　<b>${count(groups[1])}</b></span></div>
 ${follow.length?`<h3>还需再练</h3><div class="bs-links">${follow.join('')}</div>`:''}
 ${fixed.length?`<details><summary>已订正的基础题（${fixed.length}）</summary><div class="bs-links">${fixed.join('')}</div></details>`:''}
 <details class="bs-index"><summary>按题号选基础练习（${topics.length} 组）</summary><div class="bs-catalog">${catalog}</div></details></section>`
}

const paperKey='dec26';
const paperGroups=[['选择题',1,6],['填空题',7,18],['计算题',19,22],['简答题',23,27]];

const deskLabs=[6,10,15,16,17,18,21,24,26],redReasons=['还没弄清','没读清条件','概念没分清','列式卡住','符号或运算','没来得及','其他'];
const deskPeers={1:[4,14],2:[11,16],3:[9,13],4:[1,14],5:[12,20],6:[14,17],7:[18,26],8:[10,19],9:[3,13],10:[8,25],11:[16,25],12:[5,21],13:[9,15],14:[1,17],15:[13,16],16:[7,18],17:[6,24],18:[7,26],19:[21,22],20:[12,21],21:[12,20],22:[19,23],23:[14,24],24:[17,23],25:[11,26],26:[18,25],27:[3,12]};
const deskBridge={1:'先分清式子和等式，再看字母怎样表示一个数。',2:'沿数轴找零的位置，再比较数的大小。',3:'把一个数与它的倒数相乘，会得到什么？',4:'先判断是不是代数式，再看怎么写。',5:'每多一层关系，就多乘一个相同的数。',6:'先找哪些量需要补齐，再写带字母的式子。',7:'从到一个点的距离，过渡到两段距离之和。',8:'约分时，分子和分母能同时除以几？',9:'把相反数和倒数放进同一道题里比较。',10:'先统一单位，再计算数量。',11:'同一个符号，放进不同的生活情境分别表示什么？',12:'先圈出乘方的底数，再确定乘积的符号。',13:'先用已知关系代换，再动笔计算。',14:'从表示一个数，试着走到表示一组图形。',15:'从绝对值的意义出发，再检验代入的正负号。',16:'把两个数放回数轴，左右位置就清楚了。',17:'第 6 题要补人数，第 24 题要找高度。试着说清式子里的每一个数。',18:'第 7 题只看一个点，第 26 题还要分清位置与路程。',19:'把符号和数字放在一起看，再交换顺序。',20:'负号的位置和运算顺序都能改变结果。',21:'第 12、20 题也有负号和乘方，先看平方作用于谁。',22:'把整个括号分给每一项，再看符号。',23:'先用字母表达，再合并同类项。',24:'从图里找数量关系，写成式子再代入。',25:'把涨跌表示成正负变化，再跟踪累计量。',26:'位置有方向，路程把走过的每一段都算进去。',27:'先把新规定翻译成普通除法。'};
const dcPath={scan:'M8 3H4v4M16 3h4v4M20 17v4h-4M8 21H4v-4M3 12h18M8 8h8M8 16h6',wide:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',close:'M5 5l14 14M5 19 19 5',soundwave:'M3 10v4M7 6v12M11 3v18M15 7v10M19 5v14M23 10v4',edit:'m15 5 4 4M4 20l4-1L20 7a3 3 0 0 0-4-4L4 15z',hand:'M5 13l3 3V5a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v4-2a1.5 1.5 0 0 1 3 0v3-1a1.5 1.5 0 0 1 3 0v4c0 4-2 6-6 6h-2q-3 0-5-3l-4-4q-1-3 2-1Z',board:'M3 4h18v13H3zM9 21l3-4 3 4M7 12l3-3 3 2 4-4',flag:'M6 21V4q3-2 6 0t6 0v9q-3 2-6 0t-6 0',keyboard:'M2 5h20v14H2zM6 9h.2M10 9h.2M14 9h.2M18 9h.2M8 14h8',down:'m6 9 6 6 6-6'};
Object.assign(paths,dcPath);
const dd=()=>state[paperKey]??={data:{},cursor:17,filter:'all'};
const recFor=i=>dd().data[i]??={parts:{},cause:0,notes:'',say:0};
const rqs=i=>retryBank[i];
const focusIndices=i=>i===12?[2]:i===17?[1]:rqs(i).map((p,j)=>p.optional?-1:j).filter(x=>x>=0);
const gotPart=(i,j)=>recFor(i).parts[j]?.tries?.at(-1)?.ok===true;
function redoDone(i){let required=focusIndices(i);return required.length>0&&required.every(j=>gotPart(i,j))}
function redoStatus(i){
 const rec=recFor(i),p=Object.values(rec.parts),focus=focusIndices(i);
 if((focus.length?focus.map(j=>rec.parts[j]):p).some(a=>a?.tries?.at(-1)?.ok===false))return '再试一次';
 if(redoDone(i))return focus.every(j=>rec.parts[j].tries[0].ok&&!rec.parts[j].tries[0].help)?'首答正确':'已订正';
 if(p.some(a=>a.tries?.length))return !focus.length&&rqs(i).every((_,j)=>gotPart(i,j))?'核对完成':'已做部分';
 return '未重做'
}
const deskVisible=()=>nums.filter(i=>dd().filter==='all'||marked.includes(i));
const onDesk=()=>!!$('paperdesk');
const dcBtn=(a,txt,c='',attrs='')=>`<button type="button" data-dc="${a}" class="${c}" ${attrs}>${txt}</button>`;
const dotLabel=i=>i===12?'圈第 3 空':i===17?'圈第 2 空':i===27?'自选拓展':i===26?'先读题':i===23||i===4?'待核对':marked.includes(i)?'圈题':'对照题';
let keepFocus=false,deskTab='redo',aidTab='video',photoMode=false,subPart=0,deskSpeed=1,deskFull=false;
function startPart(i){
 const r=recFor(i),f=focusIndices(i);
 const wrong=rqs(i).findIndex((_,j)=>r.parts[j]?.tries?.at(-1)?.ok===false);
  if(wrong>=0)return wrong;
  return f.find(j=>!gotPart(i,j))??f[0]??Math.max(0,rqs(i).findIndex((_,j)=>!gotPart(i,j)))
}
const partOf=(i,j)=>recFor(i).parts[j]??={tries:[],draft:'',help:false};
// Keep the shared stem and diagram visible as the student changes subquestions.
function deskPrompt(i){
 const full=originalPrint(i,true);
 if(i<25)return full;
 const brief={
  25:'<span data-rd="0">上周五收盘时，每股 20 元。</span>下表记录了本周各交易日每股的涨跌额，单位为元。',
  26:['快递员从 C 出发','向东骑 1 千米到 D','再向东骑 4 千米到 B','然后向西骑 10 千米到 A','最后返回 C。'].map((line,j)=>`<span data-rd="${j}">${line}</span>`).join('，'),
  27:'<span data-rd="0">选做题。</span><span data-rd="1">把若干个相同的非零有理数从左到右依次相除，叫作除方。</span><span data-rd="2">例如，2 ÷ 2 ÷ 2 读作“2 的圈 3 次方”。</span>'
 };
 const extra={
  25:'小李按上周五收盘价买入，本周五卖出。买进、卖出各收成交额的 1‰ 作为手续费。',
  26:'数轴上每格表示 1 千米。',
  27:'原卷部分上标待核，下面用新例子练习这条规则。'
 };
 return `<div class="dc-brief">${brief[i]}</div>${full}<div class="dc-condition"${i===27?' data-rd="3"':''}>${extra[i]}</div>`
}
function paperDesk(no){
 const d=dd(),i=nums.includes(+no)?Number(no):nums.includes(d.cursor)?d.cursor:17;
 if(!marked.includes(i))d.filter='all';
 d.cursor=i;pageNo=i;current=i===18?1:0;step=0;track=[];deskTab='redo';aidTab=marked.includes(i)?'video':'think';subPart=Math.max(0,startPart(i));photoMode=false;deskFull=false;
 app.innerHTML=`<div id="paperdesk" class="${keepFocus?'dc-focused':''}">
 <div class="dc-heading"><div class="dc-title"><h1>12 月数学月考</h1><span>上海预初 · 六年级上学期</span><span>60 分钟　满分 100 分</span></div>
 <div class="dc-actions"><a href="#gaps" class="btn gt-main">${ico("flag")}查缺补漏</a><a class="btn flat" href="#overview">${ico('chart')}全卷诊断</a>${practiceExam.launch()}${dcBtn('print','打印原题','btn')}${dcBtn('focus',keepFocus?ico('close')+'退出专注':ico('wide')+'专注模式','btn','title="专注模式，按 Esc 退出"')}</div></div>
 <div class="dc-layout"><aside class="dc-card dc-nav" id="dcNav" aria-label="试卷题号"></aside>
 <section class="dc-card dc-center" id="dcCenter"></section><aside class="dc-card dc-coach" id="dcCoach" aria-label="讲解与家长陪练"></aside></div>
 <div class="dc-shortcuts">${ico('keyboard')}<span><kbd>←</kbd><kbd>→</kbd> 切换题目</span><span><kbd>1</kbd> – <kbd>4</kbd> 选择答案</span><span><kbd>Enter</kbd> 核对答案</span><span><kbd>Esc</kbd> 退出放大</span><span class="dc-save">${esc($('storage').textContent)}</span><a href="#scope">教学范围与依据 ${ico('next')}</a></div></div>`;
 drawNav();drawCenter();drawCoach();save()
}
function drawNav(){
 let d=dd(),shown=deskVisible(),n=core.filter(redoDone).length;
 $('dcNav').innerHTML=`<div class="dc-nav-h"><b>答题卡</b><span>${pageNo} / 27</span></div>
 <div class="dc-filters">${[['all','全部 27'],['marked','圈题 13']].map(([v,l])=>dcBtn('filter-'+v,l,d.filter===v?'sel':'','aria-pressed="'+(d.filter===v)+'"')).join('')}</div>
 ${paperGroups.map(([txt,a,b])=>`<div class="dc-group"><h3>${txt}</h3><div class="dc-numbers">${shown.filter(i=>i>=a&&i<=b).map(i=>`<a href="#paper/${i}" title="第 ${i} 题 · ${nameOf(i)} · ${dotLabel(i)} · ${redoStatus(i)}" class="${marked.includes(i)?'circ':''} ${redoDone(i)?'done':''} ${redoStatus(i)==='再试一次'?'retry':''}" ${i===pageNo?'aria-current="true"':''} aria-label="第 ${i} 题，${dotLabel(i)}，${redoStatus(i)}">${i}</a>`).join('')}</div></div>`).join('')}
 <div class="dc-key"><span>圈题</span><span>已做对</span><span>待重试</span></div>
 <div class="dc-progress"><div><span>重点题已做对</span><b>${n} / 12</b></div><progress aria-label="重点题已做对" max="12" value="${n}"></progress><small>第 27 题自选，不计入进度</small></div>`
}
function deskLink(dir){
 let a=deskVisible(),j=a.indexOf(pageNo);
 return a[j+dir]
}
function drawCenter(){
 paperReader.close();
 let i=pageNo,g=guide[i],p=deskLink(-1),n=deskLink(1),canLab=deskLabs.includes(i);
 let tabs=[['redo','edit','重做原题'],...(marked.includes(i)?[['gap','flag','找错因']]:[]),...(canLab?[['lab','hand','动手试试']]:[]),...(marked.includes(i)?[['similar','book',i===27?'自选挑战':'同类练习']]:[])];
 const arr=(id,v)=>id?`<a class="dc-turn" href="#paper/${id}" title="${v==='prev'?'上一题':'下一题'} · 第 ${id} 题" aria-label="${v==='prev'?'上一题':'下一题'}">${ico(v)}</a>`:`<button class="dc-turn" disabled aria-label="${v==='prev'?'上一题':'下一题'}">${ico(v)}</button>`;
 $('dcCenter').innerHTML=`<div class="dc-head"><div class="dc-tit"><span class="dc-number">${i}</span><h2>${nameOf(i)}</h2>${tag(dotLabel(i),marked.includes(i))}</div><div class="dc-prevnext">${deskTab==='redo'&&!photoMode?paperReader.bar(i):''}${arr(p,'prev')}${arr(n,'next')}</div></div>
 <div class="dc-tabs dc-maintabs">${tabs.map(([a,k,t])=>dcBtn('tab-'+a,ico(k)+t,deskTab===a?'active':'','aria-pressed="'+(a===deskTab)+'"')).join('')}${dcBtn('photo',ico('scan')+(photoMode?'返回题目':'完整原题'),'dc-photo-link '+(photoMode?'active':''),'aria-pressed="'+photoMode+'"')}</div><div id="dcWorkspace"></div>`;
 let el=$('dcWorkspace');
 if(photoMode){
  el.innerHTML=`<section class="dc-reading"><div class="spread"><h3>第 ${i} 题 · 排版原题</h3>${dcBtn('zoom',ico('wide')+'放大','btn flat')}</div>${photo(i)}<p>${esc(g.seen)}</p><p class="small">公开版只展示排版题目，圈题表示本套练习的重点。</p>${i>=26?dcBtn('aid-note','核对空白原因','btn flat'):''}${dcBtn('photo',ico('prev')+'返回'+tabs.find(x=>x[0]===deskTab)[2],'btn topspace')}</section>`;return
 }
 if(deskTab==='lab'){el.innerHTML='<div id="liveLab"></div><div class="dc-lab-foot">'+dcBtn('tab-redo','回原题验证 '+ico('arrow'),'btn primary')+dcBtn('tab-similar','换题试试','btn flat')+'</div>';([17,18,24,26].includes(i)?mountLab:mountMoreLab)($('liveLab'),i);return}
 if(deskTab==='similar'){
  showTraining(i,false,el);
  const aside=el.querySelector('.aside');
  if(aside){
   const details=document.createElement('details'),summary=document.createElement('summary');
   details.className='dc-review';
   summary.textContent=aside.querySelector('h2').textContent;
   aside.replaceWith(details);details.append(summary,aside)
  }
  return
 }
 el.innerHTML=`<div class="dc-problem">${deskPrompt(i)}</div><section class="dc-answer" id="dcAnswer"></section>`;
 drawAnswer()
}
function photo(i){return originalPrint(i)}
function zoomPhoto(){
 const box=document.createElement('dialog');box.className='dc-lightbox';box.innerHTML=`<div class="spread"><h2>原卷第 ${pageNo} 题</h2>${dcBtn('closebox',ico('close')+'关闭','btn flat')}</div>${photo(pageNo)}<p>${esc(guide[pageNo].seen)}</p>`;
 document.body.append(box);box.addEventListener('close',()=>box.remove());box.onclick=e=>{if(e.target===box||e.target.closest('[data-dc=closebox]'))box.close()};box.showModal()
}

function pauseForHelp(i=pageNo){
 rqs(i).forEach((q,k)=>{const p=partOf(i,k);if(!p.tries.length)p.help=true});
 save()
}
// Q23 asks for collected terms. Q17 and Q24 also allow an unsimplified expression.
function collected23(value){
 const source=drillNormalize(value).replace(/\s/g,'').replace(/[×·⋅]/g,'*').replace(/\[/g,'(').replace(/\]/g,')');
 // After checking equivalence, require three terms with one integer coefficient each.
 // Count the integers before dropping redundant brackets, so 2(2a) cannot pass as 22a.
 if((source.match(/\d+/g)||[]).length!==3)return false;
 let text=source;
 while(true){
  const next=text.replace(/\(([+-]?(?:\d+\*?[abc]?|[abc](?:\*[+-]?\d+)?))\)/g,'$1');
  if(next===text)break;
  text=next;
 }
 while(text.startsWith('(')&&text.endsWith(')'))text=text.slice(1,-1);
 const term='(?:\\d+\\*?[abc]|[abc]\\*[+-]?\\d+)';
 return new RegExp('^[+-]?'+term+'(?:[+-][+-]?'+term+'){2}$').test(text)
}
function drawAnswer(){
 paperReader.close();
 const i=pageNo,qs=rqs(i),q=qs[subPart],part=partOf(i,subPart),last=part.repeat?undefined:part.tries.at(-1),ok=last?.ok,first=part.tries[0],at=[...focusIndices(i),...qs.map((_,j)=>j)].find(j=>!gotPart(i,j)&&(!qs[j].optional||i===27)&&j!==subPart)??-1;
 $('dcAnswer').dataset.part=String(subPart);
 const originalAnswer=({14:'50+a',17:'4+3(n-1)',23:'4a-6b+3c',24:'18+3x'})[i];
 const canWrite=!!originalAnswer&&!!q.choices,writing=canWrite&&part.write;
 const full=qs.length===1&&i<7&&i!==4;
 const choiceLabels=full?originalMathLabels[i].slice(-4):i===16?q.choices.map(c=>({'<':'小于','>':'大于','=':'等于'})[c]):null;
 const switcher=qs.length>1?`<div class="dc-slot">${qs.map((p,j)=>dcBtn('part-'+j,(gotPart(i,j)?ico('check'):'')+esc(i===27?['列式 · 自选','连除 · 自选'][j]:i===26?['1 · 标位置','2 · 方位','3 · 路程','3 · 用油'][j]:p.label.replace(' · 圈记',''))+(p.optional&&!p.label.includes('自选')?' · 自选':''),j===subPart?'sel':'','aria-pressed="'+(subPart===j)+'"')).join('')}</div>`:'';
 const control=writing?`<input type="text" maxlength="60" required name="response" aria-label="自己列式" autocomplete="off" value="${esc(part.draft)}" placeholder="输入算式，乘号可用 ×、* 或省略"><div class="dc-formtip">可用括号、乘号和除以非零数的写法，字母用 ${i===23?'a、b、c':i===14?'a':i===17?'n':'x'} 表示未知量。</div>`:q.choices?`<div class="dc-choices ${full?'dc-short':''}">${q.choices.map((c,j)=>`<label class="${last&&!ok&&c===last.value?'mistaken':''}"><input type="radio" name="response" value="${esc(c)}" ${choiceLabels?'aria-label="'+esc('ABCD'[j]+'，'+choiceLabels[j])+'" ':''}${part.draft===c?'checked':''} required><b>${'ABCD'[j]}</b>${full?'':'<span>'+esc(c)+'</span>'}</label>`).join('')}</div>`:
 `<input type="text" autocomplete="off" name="response" maxlength="32" value="${esc(part.draft)}" placeholder="${q.answer.includes('/')?'分数用 / 输入，整数后可加空格':'在这里填写答案'}" aria-label="填写第 ${i} 题答案" required>`;
 const next=deskLink(1);
 const focusDone=redoDone(i);
 const optionalStep=[18,25].includes(i)&&focusDone?qs.findIndex((q,j)=>j!==subPart&&q.optional&&!gotPart(i,j)):-1;
 const continueOwn=optionalStep<0?dcBtn('aid-note','记下原因','btn flat'):dcBtn('part-'+optionalStep,'选做 · '+(i===18?'不等式':optionalStep===1?'卖出价':'净收益'),'btn flat');
 const nextStep=at>=0&&!focusDone?dcBtn('part-'+at,'接着做 '+esc(qs[at].label)+ico('arrow'),'btn primary'):marked.includes(i)?dcBtn('tab-similar','换题试试 '+ico('arrow'),'btn primary'):next?go('paper/'+next,'下一题 '+ico('arrow'),'primary'):go('overview','看诊断','primary');
 let label=ok?part.tries.length>1?(first.ok?'重做正确':'订正正确'):first.help?'看过提示后做对了':'首次重做正确':last?'先想想这一步':'我的作答';
 sheetMath.set($('dcAnswer'),`<div class="spread"><h3>${label}</h3>${switcher}</div>
 ${full?'':`<p class="dc-ask"${i>=25?` data-rd="${[6,5,4][i-25]}"`:''}>${esc(writing?({14:'写出这个两位数的代数式。',17:'如果摆 n 格，一共需要多少根小棒？请用含 n 的式子表示。',23:'先去括号，合并同类项，写出化简的结果。',24:'用含 x 的代数式表示阴影部分的面积。'})[i]:q.q)}</p>`}
 ${ok?`<div class="dc-good"><div>${ico('check')} <b>${esc(writing?sheetMath.expression(last.value):q.answer)}</b>${first.ok?'':'<small>首答　'+esc(sheetMath.answer(first.value))+'</small>'}</div><p>${esc(q.why)}</p></div><div class="dc-buttons">${nextStep}${dcBtn('retry','再做一次','btn flat')}${continueOwn}</div>`:
 `<form id="dcForm">${control}
 <div id="dcClue" aria-live="polite">${last||part.hint?`<div class="dc-clue">${last?'<b>上次填了 '+esc(sheetMath.answer(last.value))+'。</b> ':''}${esc(deskHint(i,last,q))}</div>`:''}</div>
 <div class="dc-buttons"><button class="btn primary" type="submit">${last?'再核对一次':'核对答案'}${ico('arrow')}</button>${dcBtn('hint',ico('hint')+(part.hint?'再给个提示':'给我提示'),'btn flat')}
 ${canWrite?dcBtn('type',ico('edit')+(writing?'切换选项':'自己列式'),'btn flat'):''}${last&&marked.includes(i)?go(scTo(i),'看动画找原因','flat'):last?dcBtn('aid-steps','分步看看','btn flat'):''}
 ${!last&&part.help?'<small>已看过辅助内容</small>':''}</div></form>`}`);
 if(marked.includes(i)&&(last||part.hint)){
   const gs=gapSummary(i);
   $('dcAnswer').insertAdjacentHTML('beforeend',`<div class="dc-gt-jump"><span>${gs.stuck?'再看一步 · '+gs.stuck.c.skill:gs.done===4?'四步已练完，可回看作答过程':gapBank[i].focus}</span><a href="#gap/${i}">${gs.n?'查看辨错练习':'找错因，练 4 题'}${ico('next')}</a></div>`)
  }
 if(!ok){
  const f=$('dcForm');
  f.oninput=e=>{e.target.setCustomValidity('');part.draft=e.target.value;save()};
  f.onsubmit=e=>{e.preventDefault();const val=String(new FormData(f).get('response')||'').trim();
   if(writing&&linearMatch(val,originalAnswer)===null){const input=f.elements.response;input.setCustomValidity('请检查括号和字母。只能除以非零的数，输入框内只写式子，不写等号和单位。');input.reportValidity();return}
   if(!q.choices){
    const input=f.elements.response;
    const parsed=sheetMath.inputNumber(val);
    let error=parsed.error||'';
    if(i===10&&exactNumber(val,q.answer)&&!parsed.lowest)error=sheetMath.reduceTip(parsed);
    if(error){if(error.includes('数值正确')){part.help=true;save()}input.setCustomValidity(error);input.reportValidity();return}
   }
   const right=writing?linearMatch(val,originalAnswer)&&(i!==23||collected23(val)):q.choices?val===q.answer:exactNumber(val,q.answer);
   part.tries.push({value:val,ok:right,help:part.help||part.tries.length>0,date:day()});part.draft='';part.repeat=false;save();drawAnswer();drawNav();
   if(!$('basicPane')&&aidTab==='video'&&part.tries.length===1&&((i===17&&subPart===1)||(i===18&&subPart===0))){stop();inGate=false;drawCoach()}
   $('dcAnswer').scrollIntoView({block:'nearest'})
  }
 }
}
function deskHint(i,last,q,partIndex=subPart){
 if(!last)return q.hint;
 const j=i===17&&partIndex===1?findExpr(last.value):q.choices?.indexOf(last.value);
 if(i===17&&partIndex===1)return ['只摆一格试试。4＋3×1 等于 7，比第一格多出来的三根，放在哪里？','摆两个正方形，靠在一起的那条边，会不会被算了两次？','', '每一个都只算三根，第一格靠左的那一根怎么办？'][j]||q.hint;
 if(i===18&&partIndex===0)return ['把小球放在 0。左边 4 格、右边 1 格，加起来符合条件吗？','把点放在 −4，那两段分别有多长？','把点放在 −5。往右走到两个端点，最左一格经过了几次？'][j]||q.hint;
 if(i===23&&partIndex===0&&linearMatch(last.value,'4a-6b+3c'))return '式子的值相同，化简还没完成。先去括号，再合并同类项，让 a、b、c 各只出现一次，算出每一项的系数。';
 const tailor=paperClue(i,partIndex,j,last.value);if(tailor)return tailor;
 if(i===21&&partIndex===0&&num(last.value)<0)return '平方只作用在 4 上。前一个括号是负数，后面乘的 −16 也是负数，积应该是什么符号？';
 if(i===24&&partIndex===0&&linearMatch(last.value,'36-6*(6-x)'))return '底乘高算出的是一个长方形的面积。空白三角形只占这个长方形的几分之几？';
 return q.hint
}
function findExpr(s){return rqs(17)[1].choices.findIndex(v=>linearMatch(s,v)===true)}
function pathChoice(i){
 const ans=recFor(i).parts[i===17?1:0]?.tries?.[0]?.value;
 if(!ans)return 4;
 const j=i===17?findExpr(ans):rqs(18)[0].choices.indexOf(ans);
 return (i===17?[0,1,3,2]:[0,1,2,3])[j]??4
}
const coverText=i=>({1:'等号前后有什么不同？',6:'少两人，为什么要加二？',10:'一分钟占一小时的几分之几？',12:'0.125 和 −8，怎样配对？',15:'两段距离的和为什么是零？',16:'负号在绝对值外面怎么办？',17:'每添一格，要几根小棒？',18:'越过端点 1 格，为什么多走 2 格？',21:'平方算到了谁？',24:'空白三角形的高在哪里？',25:'价格是怎么变化的？',26:'骑回原点，路程是零吗？',27:'四个数，要除几次？'})[i];
function coverArt(i){
 let g='',cream='#fcfbdf',gold='#ffc277',sea='#89dfc3';
 const line=(x,y,a,b,c,w=4,d='')=>seg(x,y,a,b,c,w,'stroke-linecap="round" '+d);
 const txt=(x,y,t,s=21,c=cream)=>T(x,y,t,c,s,600);
 if(i===17){
  for(let j=0;j<3;j++){
   let x=42+j*79,c=j?gold:sea;
   for(let [x0,y0,x1,y1] of [[x+5,44,x+73,44],[x+5,123,x+73,123],[x+79,49,x+79,118],...(!j?[[x,49,x,118]]:[])]){
    g+=line(x0+1,y0+4,x1+1,y1+4,'#0f443e',10)+line(x0,y0,x1,y1,c,9)+line(x0-1,y0-1,x1-1,y1-1,j?'#ffdbab':'#b1efd8',2)
   }
   g+=txt(x+40,92,j===0?'4':'＋?',23,j?gold:sea)
  }
  g+='<path d="M83 28Q119 5 157 29l-11 0m11 0-4-10M162 28Q198 5 236 29l-11 0m11 0-4-10" stroke="#daedd3" stroke-width="2.2" stroke-linecap="round" fill="none"/>'+line(291,46,309,46,cream,3,'stroke-dasharray="2 6"')
 }else if([16,18,26,15].includes(i)){
  g+=line(25,99,306,99,'#d4ece3',2)+line(295,92,306,99,cream,2)+line(295,106,306,99,cream,2);
  for(let j=-5;j<=2;j++){let x=46+(5+j)*33;g+=line(x,89,x,98,cream,2)+txt(x,123,j<0?'−'+-j:j,15)}
  let l=i===26?46:79,r=i===26?210:244,x=178;
  g+=line(l,99,x,99,sea,6)+line(x,99,r,99,gold,6)+`<circle cx="${x}" cy="99" r="9" fill="#fff4d5"/><path fill="none" stroke-width="3" d="M${l} 81 Q${(l+x)/2} 9 ${x} 81" stroke="${sea}"/><path fill="none" stroke-width="3" d="M${x} 81 Q${(r+x)/2} 18 ${r} 81" stroke="${gold}"/>`+txt((l+x)/2,34,'?',20,sea)+txt((r+x)/2,38,'?',20,gold)
 }else if(i===24){g+='<path d="M60 24H264V126Z" fill="#84dabc"/><path d="M162 24L264 86V24Z" fill="#164e47"/><path d="M60 24H264V126H60ZM60 24L264 126M162 24L264 86" fill="none" stroke="#e3f2da" stroke-width="3"/>'+txt(162,76,'S',25,'#17483f')+txt(280,114,'x',21,gold)}
 else if(i===10){g+='<circle cx="154" cy="76" r="57" fill="none" stroke="#94d8bb" stroke-width="4"/><path d="M154 76V19A57 57 0 0 1 182.5 125.36Z" fill="#ffc277"/>'+line(154,76,154,29,cream)+line(154,76,175,112,cream)+txt(261,90,'25 分',20)}
 else{let v=({1:['3','x(x+1)','m+n=n+m'],6:['6 人','6 人','4 人'],12:['0.125','×','(−8)'],21:['−4²','?','(−4)²'],25:['＋4','−2','＋4.5'],27:['−3','÷','−3']})[i];
 v.forEach((x,k)=>{let X=62+100*k,c=k===1?gold:sea;g+=txt(X,84,x,x.length>6?16:23,c)+line(X-30,102,X+30,102,c,3)});
 g+='<path d="M54 51Q112 20 166 48T263 51" stroke="#fff4db" fill="none" stroke-width="2" stroke-dasharray="6 6"/>'}
 return `<svg class="dc-art" viewBox="0 0 326 150" role="img" aria-label="${coverText(i)}">${g}</svg>`
}
function drawCoach(){
 stopBasicFilm();
 const i=pageNo,m=marked.includes(i),g=guide[i],r=recFor(i);
 const tabs=[m?['video','动画讲解']:['think','方法提示'],['basics','补基础'],['steps','分步解析'],['note','陪练记录']];
 $('dcCoach').innerHTML=`<div class="dc-tabs dc-side-tabs">${tabs.map(([a,t])=>dcBtn('aid-'+a,t,a===aidTab?'active':'','aria-pressed="'+(a===aidTab)+'"')).join('')}${dcBtn('big',ico(deskFull?'close':'wide'),'dc-big','aria-label="'+(deskFull?'收起讲解':'放大讲解')+'" title="'+(deskFull?'收起讲解':'放大讲解')+'"')}</div>
 <div class="dc-help" id="dcSide"></div>`;
 const el=$('dcSide'),from=deskPeers[i],links=`<section class="dc-peers"><h3>举一反三</h3><p>${deskBridge[i]}</p>${from.map(n=>`<a href="#paper/${n}"><span>第 ${n} 题</span>${nameOf(n)}${ico('next')}</a>`).join('')}</section>`;
 if(aidTab==='video'){
  const v=i===17||i===18,path=v?pathChoice(i):0;
  el.innerHTML=`<div id="learnbody" class="dc-lesson"><button type="button" data-dc="play" class="dc-cover" aria-label="播放第 ${i} 题动画讲解"><span class="dc-cover-head">${ico('soundwave')} <span>语音微课</span><span>${v?ideas[i-17][path][1].split(' ').length:4} 步</span></span>${coverArt(i)}<strong>${coverText(i)}</strong><span class="dc-playcap">${ico('play')}${v&&path!==4?'按我的首答听讲解':'播放讲解'}</span></button></div>
 <div class="dc-now"><div class="spread"><span>${ico('sound')} 温柔女声</span>${ratePick()}
  <button type="button" class="dc-more" data-dc="more" aria-expanded="false" aria-controls="dcExtra">想一想 · 举一反三</button></div></div>${v?dcBtn('different','换个想法听讲解 '+ico('next'),'dc-branch'):''}
 <div id="dcExtra">${storyPreview(i)}<div class="dc-watch"><h3>${ico('hint')} 想一想</h3><p>${oral[i]}</p></div>${links}</div>`
 }else if(aidTab==='think')sheetMath.set(el,`<section class="dc-watch"><h3>${ico('hint')} 从哪儿下手</h3><p>${rqs(i)[0].hint}</p></section>${links}`);
 else if(aidTab==='steps'){
  sheetMath.set(el,`<article class="dc-solution"><h3>${g.name}</h3><p class="sub">${scope(i)}</p><p class="dc-solvelead">${esc(rqs(i)[i===12?2:i===17?1:0].hint)}</p>${g.steps.map((t,k)=>`<div class="dc-how" hidden><b>${k+1}</b><p>${esc(t)}</p></div>`).join('')}
  <div class="dc-result" hidden><b>${i===27||i===4?'对照纸卷再确认':'参考答案'}</b><p>${esc(g.answer)}</p><hr><b>容易错在哪里</b><p>${esc(g.trap)}</p></div><div class="dc-buttons">${dcBtn('reveal','看第一步 '+ico('next'),'btn primary')}${dcBtn('showall','全部展开','btn flat')}</div></article>`);
 }else {
 const say=['还没讲','能独立讲清','提醒后讲清','仍需再讲'];
 sheetMath.set(el,`<section class="dc-notes"><h3>读题提醒</h3><p>${esc(g.seen)}</p>${i>=26?reasonsFor(i):''}<label>${i>=26?'复盘后确认的原因':'和孩子确认的错因'}<select id="dcCause">${redReasons.map((t,k)=>`<option value="${k}" ${r.cause===k?'selected':''}>${t}</option>`).join('')}</select></label>
 <h3>试着讲给家长听</h3><p>${oral[i]||rqs(i)[0].hint}</p><select aria-label="口述表现" id="dcSay">${say.map((s,j)=>`<option value="${j}" ${r.say===j?'selected':''}>${s}</option>`).join('')}</select>
 <label>陪练笔记<textarea rows="3" maxlength="500" placeholder="记下孩子当时怎么想，哪一步需要再试…" id="dcMemo">${esc(r.notes)}</textarea></label><div class="dc-note-state">${localOK?'自动保存在本机':'临时模式，离开前请备份'}</div><a href="#overview">看全卷诊断 ${ico('arrow')}</a></section>`);
 $('dcCause').onchange=e=>{r.cause=+e.target.value;save()};
 $('dcSay').onchange=e=>{r.say=+e.target.value;save()};
 $('dcMemo').oninput=e=>{r.notes=e.target.value;save()}
 }
}
function ratePick(){return `<select class="dc-rate" aria-label="讲解语速">${[.8,.9,1,1.1,1.25].map(v=>`<option value="${v}" ${v===deskSpeed?'selected':''}>${v===1?'正常语速':v+' 倍速'}</option>`).join('')}</select>`}

function startDeskVoice(alternative=false){
 paperReader.pause();
 stop();step=0;inGate=false;gateSeen=false;pauseForHelp();const i=pageNo;
 if(i===17||i===18){
  current=i-17;
  if(alternative){$('learnbody').innerHTML=diagnosis();return}
  pick=pathChoice(i);
  const h=histories[current]||={choices:[],checks:[],tries:[]};
  if(pick!==4&&h.last!==pick){h.choices.push({id:pick,own:'',at:Date.now()});h.last=pick;save()}
  track=seq(pick);openLesson(true);
  if(pick===4)$('learnbody').querySelector('.reasonline span').textContent='从头讲一遍'
 }else{
  track=shortScenes(i).map((_,j)=>'m'+i+'_'+stepOrder(i,j));
  sheetMath.set($('learnbody'),smallLesson(i)+`<div class="dc-subtitles">${shortScenes(i).map(([t],k)=>`<button id="side${k}" type="button" data-act="jump${k}"><b>${k+1}</b>${esc(i===25&&k?'自选 · '+t:t)}</button>`).join('')}</div>`);
  // These two lists share the secondary panel with the related lessons.
  const chapters=document.createElement('details');
  chapters.innerHTML='<summary>按步骤回听</summary>';
  chapters.append($('learnbody').querySelector('.dc-subtitles'));
  $('dcExtra').prepend($('learnbody').querySelector('details'),chapters);
  smallDraw(i);smallPlay(i)
 }
}
function showNextStep(all){
 const remaining=[...$('dcSide').querySelectorAll('.dc-how[hidden],.dc-result[hidden]')];
 remaining.slice(0,all?999:1).forEach(el=>el.hidden=false);
 const b=$('dcSide').querySelector('[data-dc="reveal"]');
 if(remaining.length>2)b.innerHTML='看下一步 '+ico('next');if(remaining.length===2)b.innerHTML='核对答案 '+ico('next');
 if(remaining.length===1||all)b.parentNode.innerHTML=dcBtn('aid-steps','从头看','btn')+dcBtn('tab-redo','重新作答','btn flat')
}
function expandDesk(val){
 toggleDeskExtra(false);deskFull=val;$('paperdesk').classList.toggle('dc-expanded',val);
 const b=$('dcCoach').querySelector('.dc-big');
 [document.querySelector('header'),$('dcCenter'),$('dcNav'),app.querySelector('.dc-heading'),app.querySelector('.dc-shortcuts'),document.querySelector('footer')].filter(Boolean).forEach(el=>el.inert=val);
 b.innerHTML=ico(val?'close':'wide');b.title=val?'收起讲解':'放大讲解';b.setAttribute('aria-label',b.title);
 if(val)b.focus()
}
function toggleDeskExtra(open){
 const side=$('dcSide'),b=side.querySelector('.dc-more');
 if(!b)return;
 if(open&&playing)stop(false);
 side.classList.toggle('dc-more-open',open);
 b.setAttribute('aria-expanded',String(open));
 b.textContent=open?'返回讲解':'想一想 · 举一反三';
 side.scrollTop=0
}
function tapDesk(a){
 if(a==='more')toggleDeskExtra(!$('dcSide').classList.contains('dc-more-open'));
 const i=pageNo;
 if(a==='aid-basics'){
  if($('basicPane'))closeBasics();else openBasics();
  return
 }
 if($('basicPane')&&a==='aid-'+aidTab){closeBasics();return}
 if(a==='print'){paperReader.pause();bcSession?.pause();if(playing)stop(false);if(preAudio)preAudio.pause();openPaperPrint(core.slice().sort((x,y)=>x-y))}
 if(a==='focus'){const on=$('paperdesk').classList.toggle('dc-focused');keepFocus=on;app.querySelector('[data-dc="focus"]').innerHTML=ico(on?'close':'wide')+(on?'退出专注':'专注模式')}
 if(a.startsWith('filter-')){dd().filter=a.slice(7);save();if(dd().filter==='marked'&&!marked.includes(i))location.hash='paper/'+(nums.find(n=>n>i&&marked.includes(n))||17);else{drawNav();drawCenter()}}
 if(a==='tab-gap'){location.hash='gap/'+i;return}if(a.startsWith('tab-')||a==='photo'){
  if(deskFull)expandDesk(false);
  if(a==='photo')photoMode=!photoMode;else{deskTab=a.slice(4);photoMode=false}
  if(photoMode||deskTab==='lab')pauseForHelp();
  if(playing||preAudio)stop(false);
  drawCenter();
 }
 if(a==='zoom')zoomPhoto();
 if(a.startsWith('part-')){
  subPart=+a.slice(5);drawAnswer();
  if($('basicPane'))openBasics()
 }
 if(a==='hint'){
  const p=partOf(i,subPart);
  if(!p.hint){p.help=true;p.hint=true;save();drawAnswer();$('dcClue').scrollIntoView({block:'nearest'})}
  else{tapDesk('aid-steps');if($('dcSide').querySelectorAll('.dc-how[hidden]').length>1)showNextStep(false)}
 }
 if(a==='retry'){Object.assign(partOf(i,subPart),{repeat:true,hint:false,draft:''});save();drawAnswer()}
 if(a==='type'){let p=partOf(i,subPart);p.write=!p.write;[p.draft,p.hiddenDraft]=[p.hiddenDraft||'',p.draft];save();drawAnswer();if(p.write)$('dcForm').elements.response.focus()}
 if(a.startsWith('aid-')){
  stop();inGate=false;aidTab=a.slice(4);
  if(['note','think'].includes(aidTab))pauseForHelp();drawCoach();
  if(deskFull)expandDesk(true)
 }
 if(a==='reveal'||a==='showall'){pauseForHelp();showNextStep(a==='showall')}
 if(a==='big'){paperReader.pause();expandDesk(!deskFull)}
 if(a==='play'||a==='different')startDeskVoice(a==='different')
}
app.addEventListener('click',e=>{
 if(e.target.closest('#dcExtra .dc-subtitles button')&&$('dcSide').classList.contains('dc-more-open')){
  toggleDeskExtra(false);$('play')?.focus({preventScroll:true})
 }
 if(e.target.closest('.dc-practice summary')&&playing)stop(false);
 const hit=e.target.closest('[data-dc]');if(hit&&onDesk()){
  tapDesk(hit.dataset.dc);
  if(hit.dataset.dc==='play'&&e.detail===0)$('play')?.focus({preventScroll:true})
 }
 if(onDesk()&&e.target.closest('.dc-lesson [data-act^=think]'))pauseForHelp()
});
app.addEventListener('change',e=>{
 if(!e.target.matches('.dc-rate'))return;
 deskSpeed=+e.target.value;paperReader.rate();if(player)player.playbackRate=deskSpeed;if(preAudio)preAudio.playbackRate=deskSpeed;
 document.querySelectorAll('.dc-rate').forEach(el=>el.value=String(deskSpeed));
});
document.addEventListener('keydown',e=>{
 if(!onDesk()||document.querySelector('dialog[open]')||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(e.key==='Escape'){
 if(bcSession)stopBasicFilm(true);
 else if($('basicPane'))closeBasics();
 else if($('dcSide').classList.contains('dc-more-open'))toggleDeskExtra(false);
 else if(deskFull)expandDesk(false);else if($('paperdesk').classList.contains('dc-focused'))tapDesk('focus');return}
 if(deskFull||e.target.closest('input,select,textarea,[contenteditable],#liveLab,#learnbody,#basicPane'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){let n=deskLink(e.key==='ArrowLeft'?-1:1);if(n){e.preventDefault();location.hash='paper/'+n}}
 if(!e.target.closest('button,a')&&$('dcForm')){
  if(/^[1-4]$/.test(e.key))$('dcForm').querySelectorAll('input[type=radio]')[Number(e.key)-1]?.click();
  if(e.key==='Enter'){$('dcForm').requestSubmit();e.preventDefault()}
 }
});
function redoSummary(){
 const blocks=[['数量关系与列式',[17,6,1,24],'从具体个数到含字母的式子，能不能先解释常数和变化的部分？'],['数轴与距离',[18,16,15,26],'用端点、内部和外部各一个点检验。第 26 题先确认空白原因。'],['符号与运算',[12,21],'先圈平方的底数，再把长算式拆成两项。'],['单位与涨跌',[10,25],'换单位、判断涨跌方向和截止日期。手续费自选。']];
 const total=core.filter(redoDone).length,wrong=core.filter(i=>redoStatus(i)==='再试一次'),clean=core.filter(i=>redoStatus(i)==='首答正确').length;
 const next=wrong[0]||core.find(i=>!redoDone(i)&&!blocked(i));
 const notes=nums.filter(i=>{const q=recFor(i);return q.notes||q.cause||q.say||Object.values(q.parts).some(v=>v.tries?.length)});
 return `<section class="dc-digest"><div class="spread"><h2>12 月月考 · 原题重做</h2>${go('paper/'+(next||dd().cursor),next?'继续第 '+next+' 题 '+ico('arrow'):'回试卷 '+ico('arrow'),'primary')}</div>
 <p class="sub">12 道题中有 ${total} 道已做对重点步骤，首次无辅助答对 ${clean} 道，${wrong.length} 道待重试。第 27 题自选。只统计重做情况，不估算原卷分数。</p>
 <p class="sub">第 18 题先判位置，第 25 题先看周四价格。完成重点步骤后可继续原卷的选做部分。</p>
 <div class="row wrap">${[18,25].map(i=>{
   const j=rqs(i).findIndex((q,k)=>q.optional&&!gotPart(i,k));
   return go('paper/'+i+'/part-'+(j<0?1:j),'第 '+i+' 题 · '+(i===18?'不等式写法':'周五价格与净收益')+(j<0?' ✓':'')+ico('next'),'flat')
 }).join('')}</div>
 <div class="dc-bands">${blocks.map(([name,ids,s])=>`<section><div class="spread"><b>${name}</b><span>${ids.filter(redoDone).length} / ${ids.length}</span></div><p>${s}</p><div>${ids.map(n=>`<a href="#paper/${n}" class="${redoDone(n)?'ready':redoStatus(n)==='再试一次'?'again':''}" title="${nameOf(n)} · ${redoStatus(n)}">${n}</a>`).join('')}</div></section>`).join('')}</div>
 ${notes.length?`<details class="dc-listlog"><summary>逐题查看首答、订正和陪练笔记（${notes.length} 题）</summary>${notes.map(n=>{const r=recFor(n);return `<article><a href="#paper/${n}">第 ${n} 题 · ${nameOf(n)} ${ico('next')}</a><b>${redoStatus(n)}</b>
 ${rqs(n).map((q,j)=>{const t=r.parts[j]?.tries;return !t?.length?'':`<p>${q.label}　${md(t[0].date)} 首答 ${esc(t[0].value)} ${t[0].ok?'✓':'✕'}${t[0].help?'（已看辅助内容）':''}${t.length>1?'　最近 '+esc(t.at(-1).value)+(t.at(-1).ok?' ✓':' ✕'):''}</p>`}).join('')}
 <p>${r.cause?'原因 · '+redReasons[r.cause]+'　':''}${r.say?'口述 · '+['','独立讲清','提醒后讲清','仍需再讲'][r.say]:''}</p>${r.notes?'<p>陪练笔记　'+esc(r.notes)+'</p>':''}</article>`}).join('')}</details>`:''}</section>`
}
function validateDesk(data,valid,nat,obj,date){
 if(data==null)return;
 valid(obj(data)&&obj(data.data)&&nums.includes(data.cursor)&&['all','marked'].includes(data.filter));
 for(const [id,rec] of Object.entries(data.data)){
  valid(nums.includes(+id)&&obj(rec)&&obj(rec.parts)&&nat(rec.cause)&&rec.cause<redReasons.length&&nat(rec.say)&&rec.say<=3&&typeof rec.notes==='string'&&rec.notes.length<=500);
  for(const [j,p] of Object.entries(rec.parts)){
   valid(nat(+j)&&+j<rqs(+id).length&&obj(p)&&Array.isArray(p.tries)&&typeof p.draft==='string'&&typeof p.help==='boolean');
   for(const a of p.tries)valid(obj(a)&&typeof a.value==='string'&&typeof a.ok==='boolean'&&typeof a.help==='boolean'&&date(a.date))
  }
 }
}


function mountMoreLab(el,i){
  i=Number(i);
  const tasks={
    6:'换个分组条件，看看该加还是减。',
    10:'转动分针，找出 0.25 小时在哪里。',
    15:'拖动两个圆点，让距离之和变成 0。',
    16:'移动橙点，再试着去掉外面的负号。',
    21:'换一换括号，再试试除以分数。'
  };
  if(!tasks[i])return;
  const initial={extra:0,count:2,mins:25,x:-1,y:-1,none:0,part:9,tab:0,neg:0,inv:-1};
  const state={...initial},ink='#163d39',green='#087860',warm='#b24e14',faint='#a9cbbd',mint='#c9eedb',orange='#ffe4c2';
  const num=a=>String(a).replace('-','−'),rep=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
  const line=(x,y,X,Y,c=ink,w=2,style='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${style||'none'}"/>`;
  const text=(x,y,s,c=ink,size=19,bold=600)=>sheetMath.svg(x,y,s,c,size,bold);
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect=(x,y,w,h,c,stroke='none',r=5,dash='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="1.7" stroke-dasharray="${dash||'none'}"/>`;
  const knob=(x,y,c)=>dot(x,y,16,c+'23')+dot(x,y,11,c)+dot(x,y,5,'white');
  const arrow=(x,y,X,c)=>{const d=Math.sign(X-x);return line(x,y,X-6*d,y,c,3)+line(X,y,X-d*7,y-5,c,3)+line(X,y,X-d*7,y+5,c,3)};
  const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const d=gcd(a,b);return d===b?String(a/b):a/d+'/'+b/d};
  const choose=(key,labels,values=labels.map((_,k)=>k))=>`<div class="ml-choices">${labels.map((label,k)=>`<button type="button" class="ml-btn ml-pick" data-ml-key="${key}" data-ml-choice="${values[k]}">${label}</button>`).join('')}</div>`;
  const range=(key,min,max,label,cap)=>`<div class="ml-row" data-ml-track="${key}">
    <span class="ml-cap">${cap}</span>
    <button class="ml-btn ml-shift" type="button" data-ml-change="-1" aria-label="${label}减一">−</button>
    <input class="ml-range" aria-label="${label}" type="range" min="${min}" max="${max}" value="${state[key]}">
    <button class="ml-btn ml-shift" type="button" data-ml-change="1" aria-label="${label}加一">＋</button>
    <span class="ml-value"></span></div>`;
  const top={
    6:choose('extra',['只有一组少人','分完还有人剩下']),
    10:choose('mins',['15 分','25 分','30 分','45 分'],[15,25,30,45]),
    16:choose('none',['保留外面的 −','去掉外面的 −']),
    21:choose('tab',['① 平方算到谁','② 除以分数'])
  }[i]||'';
  const controls={
    6:range('count',1,5,'相差的人数','少了'),
    10:range('mins',0,59,'不到一小时的分钟数','分钟'),
    15:range('x',-5,4,'点 x 的位置','x')+range('y',-5,4,'点 y 的位置','y'),
    16:range('part',0,12,'比四多的十二分之一的个数','小格'),
    21:'<div class="ml-sub">'+choose('neg',['原题　(−4²)','换成　(−4)²'])+'</div><div class="ml-sub" hidden>'+choose('inv',['−7/2','2/7','−2/7'])+'</div>'
  }[i];
  el.innerHTML=`<section class="ml-root ml-q${i}" aria-label="第 ${i} 题动手实验">
    <div class="ml-head"><span>${tasks[i]}</span><button class="ml-reset" type="button">重置</button></div>
    ${top}<svg class="ml-view ${[10,15,16].includes(i)?'ml-drag':''}" role="img" viewBox="0 0 520 164"></svg>
    <div class="ml-panel">${controls}</div>
    <div class="ml-summary" aria-live="polite" aria-atomic="true"><div class="ml-eq"></div><div class="ml-explain"></div></div>
  </section>`;
  const root=el.querySelector('.ml-root'),svg=root.querySelector('svg');
  const find=s=>root.querySelector('.ml-'+s);
  const tracks=[...root.querySelectorAll('[data-ml-track]')];
  const show=(g,alt,eq,desc)=>{
    svg.innerHTML=g;svg.setAttribute('aria-label',alt);
    sheetMath.put(find('eq'),eq);sheetMath.set(find('explain'),desc);
  };
  function seats(){
    const n=state.count,extra=state.extra,m=extra?18+n:18-n;
    const pupil=(x,y,c)=>dot(x,y-6,5.5,c)+rect(x-10,y+2,20,9,c,'none',4);
    let g='';
    for(let k=0;k<3;k++){
      const x=14+k*169;
      g+=rect(x,8,154,99,'white',faint,12);
      for(let j=0;j<6;j++){
        const px=x+33+44*(j%3),py=36+Math.floor(j/3)*43;
        const missing=k===2&&!extra&&j>=6-n;
        g+=rect(px-18,py-18,36,36,missing?orange:mint,missing?warm:'none',8,missing?'4 4':'');
        g+=missing?text(px,py+7,'+',warm,24):pupil(px,py,green);
      }
    }
    if(extra){
      g+=text(119,144,'组外还剩 '+n+' 人',warm,18)+rep(n,k=>pupil(218+k*37,137,warm));
    }else{
      g+=text(91,138,'6 人',green)+text(260,138,'6 人',green)+text(429,138,(6-n)+' 人，空 '+n+' 座',warm,18);
    }
    find('cap').textContent=extra?'剩下':'少了';
    const op=extra?'−':'＋';
    show(g,`三个六人组，${extra?'组外多出':'最后一组少'}${n}人，共${m}名学生。`,
      `(${m} ${op} ${n}) ÷ 6 ＝ 3 组`,
      `把 ${m} 名学生记作 m。${extra?'先减掉组外的人':'先把空位补上'}，组数是 <b>(m ${op} ${n}) ÷ 6</b>。`);
  }
  function clock(){
    const v=state.mins,cx=93,cy=82,theta=a=>a*Math.PI/30;
    const point=(a,r)=>[cx+r*Math.sin(theta(a)),cy-r*Math.cos(theta(a))];
    let g=dot(cx,cy,76,green)+dot(cx,cy,73.5,'white');
    if(v>0)g+=`<path d="M93 82V10A72 72 0 ${v>30?1:0} 1 ${point(v,72).join(' ')}Z" fill="${orange}"/>`;
    let labels='';
    for(let k=0;k<60;k++){
      g+=line(...point(k,k%5?67:61),...point(k,72),k%5?faint:green,k%5?1.4:2.8);
      if(k%15===0){const [x,y]=point(k,41);labels+=text(x,y+5,k,ink,16)}
    }
    const end=point(v,65);
    g+=line(cx,cy,...end,warm,3)+dot(cx,cy,5,warm)+knob(...end,warm)+'<g stroke="white" stroke-width="3.5" paint-order="stroke fill">'+labels+'</g>';
    g+=text(346,28,'1 小时分成 60 小格',ink,20);
    for(let j=0;j<60;j++){
      const a=j%15;
      g+=rect(199+a*19+Math.floor(a/5)*6,44+Math.floor(j/15)*19,15,15,j<v?orange:'white',j<v?warm:faint,3);
    }
    g+=text(346,147,`${v} 分 ＝ ${v}/60 小时`,warm,20);
    const part=frac(v,60),value=frac(120+v,60);
    show(g,`分针转了${v}分钟，60格中涂了${v}格。`,`2 小时 ${v} 分 ＝ 2 ＋ ${part} ＝ ${value} 小时`,
      v===15?'正好四分之一圈。<b>0.25 小时就是 15 分钟</b>。':v===25?'25 和 60 都能除以 5。试着点 <b>15 分</b>，看看哪次正好转了四分之一圈。':'每格是一小时的六十分之一。每 5 格一组，看看能不能约分。');
  }
  function distances(){
    const X=v=>71+(v+5)*46;
    const {x,y}=state,a=Math.abs(x-1),b=Math.abs(y+3);
    let g='';
    for(const [k,v,goal,key,c,d] of [[0,x,1,'x',green,a],[1,y,-3,'y',warm,b]]){
      const py=k?124:43,A=X(goal),B=X(v);
      g+=text(26,py+6,key,c,23)+line(58,py,503,py,faint,2);
      g+=rep(10,j=>line(X(j-5),py-5,X(j-5),py+4,ink,1.5)+text(X(j-5),py+27,num(j-5),j-5===goal?c:ink,17,j-5===goal?700:400));
      g+=text(151,py-22,k?'|y ＋ 3| ＝ '+d:'|x − 1| ＝ '+d,c,18);
      g+=text(398,py-22,'目标 '+num(goal),c,17);
      g+=line(A,py,B,py,c,5)+rect(A-7,py-7,14,14,'white',c,2)+knob(B,py,c);
    }
    show(g,`x 在${x}，离一有${a}格。y 在${y}，离负三有${b}格。`,
      `两段距离之和　${a} ＋ ${b} ＝ ${a+b}${a+b?'':' ✓'}`,
      !a&&!b?'两个点都到位了！代入原式，<b>−3 − 1 − 1/2 ＝ −9/2</b>。':
        (x-1===-y-3?`竖线里的数是 ${num(x-1)} 和 ${num(y+3)}。取绝对值后，<b>两段距离不能抵消</b>。`:
        (!a?'x 到位了，移动 y，让它和 −3 重合。':!b?'y 到位了，移动 x，让它和 1 重合。':'方框是目标，圆点是你的位置。试试让两段距离都为零。')));
  }
  function compare(){
    const k=state.part,plus=state.none,amount=k===0?'4':k===12?'5':'4又'+frac(k,12);
    const right=(plus?'':'−')+amount,symbol=plus||k<8?'＜':k===8?'＝':'＞';
    const pos=plus?444+k*46/12:476-k*36,left=plus?30+46/3:188;
    const X=j=>plus?30+46*j:44+36*j;
    let g=text(133,24,'左边　−4又2/3',green,19)+text(385,24,'右边　'+right,warm,19);
    g+=line(24,98,500,98,ink,2);
    if(!plus){
      g+=rep(13,j=>line(X(j),90,X(j),106,ink,1.7));
      g+=text(44,131,'−5',ink,17)+text(476,131,'−4',ink,17);
      g+=line(left,54,476,54,green,4);
      if(k)g+=line(pos,76,476,76,warm,4);
      g+=line(left,54,left,98,green,1.6,'4 4')+line(pos,76,pos,98,warm,1.6,'4 4');
      g+=text(260,154,'从 −4 向左数，绿色 8 格，橙色 '+k+' 格',ink,17);
    }else{
      g+=rep(11,j=>line(X(j),90,X(j),106,ink,1.7)+text(X(j),127,num(j-5),ink,16));
      g+=arrow(260,61,pos,warm)+line(pos,61,pos,98,warm,1.6,'4 4');
      g+=text(260,154,'去掉外面的负号，右式就是到 0 的距离',ink,17);
    }
    g+=dot(left,98,9,green)+(pos===left?dot(pos,98,5,warm):knob(pos,98,warm));
    show(g,`绿色点为负四又三分之二，橙色点为${right}。`,
      `−4又2/3　${symbol}　${plus?'':'−'}|−${amount}|`,
      plus?'左边是负数，右边是正数。把外面的负号放回去，再比一次。':
      k===8?'两点重合，因为 <b>8/12 ＝ 2/3</b>。':k===9?'原题的 3/4 就是 9/12。橙点更靠左，<b>右式更小</b>。':
      `橙点在绿点${k<8?'右':'左'}边。数轴上越靠右，数就越大。`);
  }
  function signs(){
    const {tab,neg,inv}=state;
    root.querySelectorAll('.ml-sub').forEach((a,k)=>a.hidden=tab!==k);
    let g='';
    if(!tab){
      const c=neg?green:warm;
      g+=rep(16,j=>{
        const x=31+37*(j%4),y=11+37*Math.floor(j/4);
        return rect(x,y,31,31,neg?mint:orange,c,6)+text(x+15.5,y+23,neg?'+':'−',c,23);
      });
      g+=text(342,35,neg?'负号跟着 4 一起平方':'只把 4 平方',ink,19);
      g+=text(342,83,neg?'(−4) × (−4)':'− (4 × 4)',c,28)+text(342,131,neg?'＝ 16':'＝ −16',c,26);
      show(g,neg?'两个负四相乘得到十六。':'先算四乘四，再取相反数，得到负十六。',
        neg?'改动后　(−1/6) × 16 ＝ −8/3':'原题　(−1/6) × (−16) ＝ 8/3',
        neg?'括号把负号包进了底数，两次相乘就得正数。':'原题的 ² 紧跟在 4 后面。先平方，再添负号。');
    }else{
      const good=inv===2,c=good?green:warm;
      const input=['−7/2','2/7','−2/7'][inv]||'?',out=['49/4','−1','1'][inv]||'?';
      g+=text(260,26,'用哪个数去乘，能让积等于 1？',ink,19);
      const card=(x,label,color,fill)=>rect(x-54,47,108,53,fill,color,10)+text(x,82,label,color,24);
      g+=card(84,'−7/2',ink,'white')+text(172,82,'×',ink,24)+card(260,input,c,inv<0?'white':good?mint:orange)+text(348,82,'＝',ink,24)+card(436,out,c,good?mint:'white');
      g+=text(260,139,['分子和分母要交换位置','两数异号，积是负数','积为 1，找到了倒数'][inv]||'在下面选一个数，试试乘回去',c,18);
      show(g,`负二分之七乘以${input}，结果为${out}。`,
        good?'7/3 ÷ (−7/2) ＝ 7/3 × (−2/7) ＝ −2/3':'7/3 ÷ (−7/2) ＝ 7/3 × □',
        good?'回到原题，合并两项，<b>8/3 − 2/3 ＝ 2</b>。':'除以一个非零数，等于乘它的倒数。两个互为倒数的数，积是 1。');
    }
  }
  function draw(){
    for(const b of root.querySelectorAll('[data-ml-key]'))b.setAttribute('aria-pressed',String(state[b.dataset.mlKey]===+b.dataset.mlChoice));
    for(const row of tracks){
      const key=row.dataset.mlTrack,v=state[key],r=row.querySelector('input'),[a,b]=row.querySelectorAll('button');
      r.value=v;a.disabled=v===+r.min;b.disabled=v===+r.max;
      let val=num(v)+({count:' 人',mins:' 分',part:' 格'}[key]||'');
      r.setAttribute('aria-valuetext',val);sheetMath.put(row.querySelector('.ml-value'),val);
    }
    ({6:seats,10:clock,15:distances,16:compare,21:signs})[i]();
  }
  function update(key,v){
    const r=root.querySelector('[data-ml-track="'+key+'"] input');
    if(r)v=Math.max(+r.min,Math.min(+r.max,Math.round(v)));
    if(state[key]!==v){state[key]=v;draw()}
  }
  root.addEventListener('input',e=>{if(e.target.matches('.ml-range'))update(e.target.parentElement.dataset.mlTrack,+e.target.value)});
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('ml-reset')){Object.assign(state,initial);draw()}
    if(b.dataset.mlKey)update(b.dataset.mlKey,+b.dataset.mlChoice);
    if(b.dataset.mlChange){const k=b.parentElement.dataset.mlTrack;update(k,state[k]+Number(b.dataset.mlChange))}
  });
  if([10,15,16].includes(i)){
    const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    let pointer=null,key;
    const move=e=>{
      if(e.pointerId!==pointer)return;
      const {x,y}=point(e);
      if(i===10){
        if(Math.hypot(x-93,y-82)>12)update('mins',(Math.round(Math.atan2(x-93,82-y)*30/Math.PI)+60)%60);
      }else if(i===15)update(key,(x-71)/46-5);
      else if(!state.none)update('part',(476-x)/36);
      else update('part',(x-444)*12/46);
    };
    svg.addEventListener('pointerdown',e=>{
      if(e.button!==0||pointer!==null)return;
      const {x,y}=point(e);if(i===10&&x>190)return;
      e.preventDefault();key=y<82?'x':'y';pointer=e.pointerId;svg.setPointerCapture(pointer);move(e);
    });
    svg.addEventListener('pointermove',move);
    svg.addEventListener('lostpointercapture',()=>pointer=null);
  }
  draw();
}

// 每一组先辨认错步，再查前置知识，最后两道用不同情境验证。
const gapBank=(()=>{
 const pick=(skill,q,choices,index,tip,why,miss)=>({skill,q,choices,answer:choices[index],tip,why,miss});
 const num=(skill,q,answer,tip,why,pairs=[],letter='')=>({skill,q,answer,tip,why,pairs,letter});
 const set=(focus,clue,key,ask,criterion,ex,steps)=>({focus,clue,key,ask,criterion,ex,steps});
 return {
 17:set('分清总格数与新增次数','8 格写出了 25 根。再看第 2 空，把“8”换成 n 时，哪些格子已经算过了？','用最小的例子验通式','只摆一个正方形，你的式子能算出 4 吗？','能说明第一格已经摆好，后面有 n−1 次新增。也可以按上、下、竖三排解释 3n＋1。','第一格用 4 根，以后每格添 3 根，所以摆 n 格要用 4＋3n 根。',[
  pick('定位重复计数','哪一句能说明这段推理的问题？',['两格相邻也必须各用 4 根','第一格已经摆好，只再添 n−1 格','每格都只用 3 根，去掉 4 就行'],1,'把 n 换成 1，看看两边数出几根。','摆 1 格时还没有添过。4＋3n 却算出 7，恰好多算了一次。应写成 4＋3(n−1)。',['把两格靠在一起。中间那根小棒两边都能用，数两次就多了。','','只用 3 根能围出第一个完整的正方形吗？左边还缺一根。']),
  num('数新增次数','已经摆好第一格，想摆成一排 11 格。每次只添一格，还要添几次？','10','从第 2 格开始数，数到第 11 格。','11 是最后的总格数，减掉已有的 1 格，才是新增的 10 次。',[['11','11 是终点。开始时已经有 1 格，还用再添第 1 格吗？'],['34','这里问的是添加的次数，先别算小棒的根数。']]),
  num('把小棒换成方桌','一张方桌可以坐 4 人。把若干张方桌沿直线拼在一起，每多拼一张就多坐 2 人。拼成 9 张桌子，能坐多少人？','20','先画一张桌子，旁边还有几张要拼？','第一张坐 4 人，余下 8 张每张多坐 2 人。4＋2×8＝20 人。',[['22','4 个座位已经属于第一张桌子。9 张桌子要拼接几次？'],['18','第一张桌子也只坐 2 人吗？'],['36','拼接处的两个位置不能再坐人。']]),
  num('独立写出通式','一条手链的第一节用 7 颗珠子，以后每添一节用 4 颗。做 n 节，共需多少颗？用含 n 的式子表示。','4n+3','先想 n＝1 时要用几颗。','第一节 7 颗，余下 n−1 节每节 4 颗。7＋4(n−1)＝4n＋3。',[['7+4n','试 n＝1，这时还没有添过，式子该给出 7。'],['4n','开头这一节比后来每一节多了几颗？']],'n')
 ]),
 6:set('区分空位和多出的人','题干的“少 2 人”描述的是一组没坐满。先确认少的是人数还是组数。','把空位画出来再决定加减','最后一组缺 2 人，和另有 2 人没分到组，分别怎么列式？','能说清有空位要补齐，有人未入组要先扣除。两种情况都是先调整人数，再除以每组人数。','每组 6 人，只有一组少 2 人。看到“少”，我把 m 人减去 2，再除以 6。',[
  pick('看清“少”的对象','怎样检验这里的减法？',['只要题目里有“少”，就应该减','少了两人，就是少了两个组','用 16 人试分，6、6、4，补 2 人才够 3 个满组'],2,'把最后一组的 6 个位置画出来。','16 人占了 3 组，补上 2 个空位才得到 18 个位置。用 (16−2)÷6 连整数都得不到。',['把题目改成“还差两人满座”。要让所有座位坐满，需要再来人还是让人离开？','缺两个人并没有撤掉任何组，2 的单位是人。','']),
  num('先补足总容量','23 位同学坐车，每车 5 个座位，只有最后一辆还空 2 个座位。这些车一共有几个座位？','25','乘客和空位合在一起才是全部座位。','23 人占了 23 个位置，再加 2 个空位，共有 25 个座位。',[['5','5 是车辆数，题目问全部座位。'],['21','空位没有被人占用，但它仍是车上的一个座位。']]),
  num('识别真正的余数','有 38 本书，每 6 本捆成一捆，最后还有 2 本散放着。一共捆好了几捆？','6','散放的两本算进捆里了吗？','这里的 2 本是未捆的书。捆起来的有 38−2＝36 本，36÷6＝6 捆。',[['7','第 7 捆并没有捆好。这里数的是成捆的书。']]),
  pick('用字母表示组数','有 x 只杯子，每盒装 8 只，只有最后一盒差 3 只装满。用了几盒？',['(x＋3)÷8','(x−3)÷8','x÷8＋3'],0,'如果只有 5 只杯子，恰好用 1 盒。','先补足最后一盒的 3 个空位，x＋3 是全部容量，再除以 8。',['','取 x＝5，只有一盒。你的式子能得到 1 吗？','3 是杯子的个数，不能把它当作盒数。'])
 ]),
 1:set('区分代数式和等式','把题目中的“不属于”圈出来，再看整个选项。','看它表示一个量，还是在说明关系','遮住 2x＋1＝9 的右半边，再放回来，分别是什么？','能指出单独一个数也是代数式，等号左右各是式子，整个带等号的句子是等式。','我把 3 排除在代数式之外，因为它没有字母。',[
  pick('只看字母的误区','怎样纠正这句话？',['单独一个数也能表示一个量','一定要同时看到数字和字母','只要有字母，整个选项就是代数式'],0,'想想“有 3 本书”，这里的数量能不能直接写作 3？','单独的数或字母都可以是代数式。3 本身就表示一个量。',['','只有 x 时，它也能表示一个数量，不要求再写数字。','x＝3 也有字母，整个等式是在陈述两个量相等。']),
  num('分清两边与整体','看 2a＋5＝11。把等号两边各看成一个整体，左右共有几个代数式？','2','分别读出等号左边和右边。','左边 2a＋5 是一个，右边 11 也是一个。用等号连接起来，整体是等式。',[['1','右边的 11 单独也表示一个量。'],['3','整句含有等号，它不能再算作第三个代数式。']]),
  num('把数量写成式子','每层有 x 本书，有 4 层。又拿走了 3 本书。请只写表示剩余本数的代数式。','4x-3','先求 4 层共有几本，再扣掉只拿走一次的 3 本。','4 层一共 4x 本。只拿走 3 本，剩 4x−3 本。',[['4*(x-3)','这样每一层都拿走了 3 本。实际一共只拿了 3 本。']],'x'),
  pick('审清否定词','下列各项中，哪一项整体不属于代数式？',['−8','a(a＋2)','a＋2＝2＋a'],2,'先找要求选出的是“属于”还是“不属于”。','等式即使对所有 a 都成立，仍然是等式。−8 和 a(a＋2) 都能表示一个量。',['单独的负数也能表示一个量。题目让选“不属于”的一项。','括号外的 a 和括号里的式子相乘，仍然表示一个量。',''])
 ]),
 24:set('先找对高，再减去空白','右边标的 x 在下段，空白小三角形在上面。可先拖动分点，看看两段怎样一起变。','让分点走到边界，检查面积','如果 x 从 2 增到 3，空白和阴影各怎样变？','能说明小三角形的高为 6−x。x 每增加 1，空白少 3，阴影就多 3。','右上角三角形的底是 6，右边写着 x，所以空白面积是 6×x÷2。',[
  pick('定位三角形的高','哪一步需要修改？',['三角形的面积不用除以 2','右上角空白的高应该是 6−x','底应该用长方形的整条长 12'],1,'小三角形的直角顶点在右上角，从那里沿右边向下量。','上段和下段合起来才是 6。已知下段是 x，上段的长度就是 6−x。',['用两个相同三角形能拼成一个长方形，一个三角形要取一半。','','上方左边 6 个单位没有落在小三角形的底边上。']),
  num('从整段找到上段','一条竖边总长 8，下段长 3。以剩余的上段为高、底长为 4 的三角形，面积是多少？','10','先求高，再求面积。','上段长 8−3＝5，面积为 4×5÷2＝10。',[['6','你用了下段的 3。需要的是和它相邻的上段。'],['20','底乘高得到整个长方形面积，还要取一半。'],['5','高找到了。还需要用底和高求面积。']]),
  num('从图形关系列式','大三角形面积为 40。挖掉一个底长 6、高为 (8−x) 的小三角形。用含 x 的式子表示剩余面积。','16+3x','先把整个小三角形的面积括起来，再从 40 里减。','40−3(8−x)＝40−24＋3x＝16＋3x。x 变大时挖掉的部分更小，剩下的面积就更大。',[['16-3x','减掉的整个式子是 24−3x。去掉括号时，第二项的符号也要变。'],['40-3x','把高完整写成 8−x，别漏掉整条边。']],'x'),
  num('用变化量复核','一块纸板剪掉一个三角形。三角形底长始终是 10，高从 7 变成 5。剩余纸板的面积比原来增加多少？','10','剪掉的三角形少了多少面积，剩下的纸板就多了多少。','高减少 2，剪掉的面积减少 10×2÷2＝10，剩余面积增加 10。',[['25','25 是改变后剪掉的面积。比较两次相差多少。'],['-10','剪掉的变小，留下的就变大。这里求增加的量。']])
 ]),


 18:set('判断哪些点满足距离和','逐个试端点、中间点和外侧点，看看每个符号是怎么来的。','用重合点和折返路检验','两端之间表示小数的点也可以吗？从端点往外走半格，和会多多少？','能说清整段含两端，表示小数的点也可以。在外侧多走的半格会算两次，总和多 1。','点走到两端时，有一段路长是 0，所以不能选端点。',[
  pick('端点能否取到','怎样检查这个判断？',['距离必须大于 0','把点放在左端，0 加整段长度刚好符合','只要是整数点就一定符合'],1,'一个点到它自己有多远？','原题左端是 −4。放在那里，到两端的距离为 0 和 5，和是 5。右端同理，所以两端都要保留。',['两个点重合时，距离恰好是 0。','','原题中 2 也是整数，但到 −4 和 1 的距离分别是 6 和 1。']),
  num('检查线段内部','A 在 −3，B 在 5。Q 在 1.5，Q 到 A、B 的两段距离加起来是多少？','8','先画出三个点，Q 是在两端之间还是外面？','从 −3 到 1.5 有 4.5 格，从 1.5 到 5 有 3.5 格，合起来是 8。中间的小数也可以。',[['3.5','这只是到右边的距离，还要加到左边的距离。'],['4.5','到左端的距离对了，右边还剩一段。']]),
  num('用多出的路倒推','两座桥相距 10 米。小林在同一直线上、两座桥的外侧，到两座桥的距离之和是 16 米。他离较近的桥几米？','3','超出 10 米的部分包含两段同样长的路。','比两桥间距多 16−10＝6 米。较近的一段被算了两次，所以长 3 米。验算 3＋13＝16。',[['6','6 米是多出来的总长度。到近桥和到远桥都要走这段。'],['13','这是到远桥的距离。两桥之间还隔着 10 米。']]),
  num('从整段改为整数点','A 在 −2，B 在 4。到 A、B 的距离之和等于 6 的整数点有几个？','7','从最左边能取的点开始，逐个写到最右边。','−2、−1、0、1、2、3、4，共 7 个。6 是间隔数，起点也要计入。',[['6','一共 6 个间隔，起点也是一个点。'],['5','两个端点的距离和也都是 6。']])
 ]),
 16:set('绝对值外的负号与负数比较','右边有两个负号。先只处理竖线里面的数，再看外面还有什么。','先化简，再把数放回数轴','把 −|−3| 和 |−3| 都标出来，谁更靠右？','能解释绝对值是距离，外面的负号再取相反数。两个负数中离 0 近的那个大。','因为绝对值不会小于 0，所以 −|−6|＝6。',[
  pick('区分负号的作用范围','问题出在哪里？',['把竖线外的负号也丢掉了','绝对值里面是负数，所以绝对值为负','6 的相反数是 1/6'],0,'用一个方框盖住两条竖线之间的整个绝对值，外面还剩什么？','|−6|＝6，最外面还要取相反数，所以 −|−6|＝−6。',['','到原点的距离不能是负数。先单算 |−6|。','1/6 是倒数。相反数与原数相加得 0。']),
  num('先算绝对值','计算 −|3−8|。','-5','先算竖线里面的减法，再取距离，最后读外面的符号。','3−8＝−5，|−5|＝5，外面还有负号，结果为 −5。',[['5','5 是绝对值的结果。竖线左边还写了什么？']]),
  num('比较同为负数的两个量','在 −2又1/4 和 −|−2又1/3| 中，写出较大的数。','-9/4','把 1/4 和 1/3 都改成十二分之几。','两个数是 −27/12 和 −28/12。−27/12 离 0 更近，较大，即 −9/4。',[['-7/3','把两个数都放在 0 左边，绝对值大的位置反而更靠左。'],['7/3','先看看绝对值外面的负号还在不在。']]),
  num('用温差验证','甲地 −3.8 ℃，乙地 −3.2 ℃。较暖的地方比另一处高多少摄氏度？','0.6','先找更靠右的温度，再求两个位置相差几格。','乙地更暖。−3.2−(−3.8)＝0.6，所以高 0.6 ℃。',[['-0.6','“高多少”求的是正的差，要用较高温度减较低温度。'],['7','两个温度都在 0 以下，没有跨过 0。']])
 ]),
 15:set('分开检查绝对值和代入','先检查 x、y 能否让两段距离同时为 0，再检查求值时字母的先后顺序。','将找到的数代回原条件','两个绝对值的和是 0，能让一个等于 2、另一个等于 −2 吗？','能说明两个绝对值都非负，不能一正一负抵消。代入负数时会加括号。','|a|＋|b|＝0 时，a＝2、b＝−2 也可以，因为正负能相消。',[
  pick('和为零的条件','哪一种检验是正确的？',['代入后是 2＋(−2)＝0','只要其中一个数是 0 就可以','代入后是 2＋2＝4，所以不符合'],2,'先分别写出 |2| 和 |−2|。','两段距离都不小于 0，若有一段大于 0，总和就大于 0。因此每段只能是 0。',['第二个数有绝对值号，要先算它到原点的距离。','如果第一段为 0、第二段为 1，和就大于 0。','']),
  num('符号反向检查','|y＋7|＝0，y 是多少？','-7','什么数与 7 相加为 0？','代入 y＝−7，得到 |−7＋7|＝0。',[['7','把 7 代回去，7＋7 能变成 0 吗？']]),
  num('带着括号代入','|x＋2|＋|y−3|＝0，求 y−x。','5','先把 x 和 y 分别写在纸上，减去负数时加括号。','x＝−2，y＝3。于是 y−x＝3−(−2)＝5。',[['1','x 是 −2。减去 x 应写成 3−(−2)。'],['-5','题目求的是 y−x，哪个数写在前面？']]),
  num('从距离语言还原式子','点 a 到 −4 的距离与点 b 到 −1 的距离之和为 0。求 a−b−1/2。','-7/2','两点都要落在各自的目标位置。','a＝−4，b＝−1，代入 −4−(−1)−1/2＝−3−1/2＝−7/2。',[['-11/2','减去 b 就是减去 −1。给被减去的负数加括号。'],['-3','还要减去最后的 1/2。']])
 ]),
 26:set('把当前位置和累计路程分两行','先在陪练记录中确认是否来得及读题，再用短路线试一次。','一行记位置，一行记走过的长度','回到起点时，位置、路程和耗油量分别会变成零吗？','能用带符号的变化算位置，用每段长度相加算路程，记得算上返程。','从家向东走 4 米，再向西走 4 米。最后的位置是 0，所以总路程也是 0。',[
  pick('区分位置和路程','哪一句能纠正这个结论？',['往西就是负数，路程也要减','走了两段 4 米，位置是 0，路程是 8 米','重复走过的那一段只能算一次'],1,'想象鞋底在路上走了几次。','向东和向西的位置变化会抵消。走过的两段都消耗体力，路程要相加。',['负号标记方向。向西走也会消耗时间和体力。','','去一次、回一次，即使路线重合，也确实走了两遍。']),
  num('从上一站出发','原点出发，向东为正。先向东 2 千米，再向东 5 千米，最后向西 9 千米。此时所在点表示哪个数？','-2','每次从前一站出发，先标出第二站。','第二站是 2＋5＝7。再向西 9 千米，7−9＝−2。',[['-9','9 是最后一段的长度。开始向西时已经在哪里？'],['16','16 是走过的总长度。这里问所在的位置。'],['2','最后停在原点西边，应该带什么符号？']]),
  num('补齐隐含的返程','从学校向北走 6 千米，再向南走 10 千米，最后沿原路回到学校。全程走了多少千米？','20','先算转身回学校之前，离学校还有多远。','前两段走了 16 千米，停在学校南边 4 千米，还要走 4 千米返回。总路程为 6＋10＋4＝20 千米。',[['16','只加了题目中写出的两段，最后回学校还要走。'],['4','4 是最后一段的长度。前面的路也要算。'],['0','回到学校是位置归零。']]),
  num('用全程求耗油','小车从仓库向东开 8 千米，再向西开 3 千米，接着直接开回仓库。每千米耗油 0.05 升，一共耗油多少升？','0.8','先写出三段路长，再把总路程乘每千米耗油量。','前两段结束后还在仓库东边 5 千米。全程 8＋3＋5＝16 千米，耗油 16×0.05＝0.8 升。',[['0.55','11 千米只包含前两段，车还没回到仓库。'],['16','16 的单位是千米，还需要换成耗油量。']])
 ]),

 12:set('先配成对，再判断正负','只看原卷被圈的第 3 空。把乘方写成连乘，检查每一对的积和一共有几对。','先算一对，再画出所有的对','如果只把两边的指数都从 8 改成 7，积会怎样变？','能说出每对是 −1，8 对是正，7 对是负。能用展开和重排讲清楚。','每个 0.125 都能和一个 −8 配成 −1，所以 8 对相乘也是 −1。',[
  pick('一对的积与总积','问题出在哪里？',['0.125 其实是 1/125','只要碰到一个负数，总积必为负','还要把 8 个 −1 相乘，每两个负号配成正号'],2,'先试一试两对的积。','8 对会得到 8 个 −1。每两个 −1 的积是 1，4 个 1 相乘还是 1。',['试试 0.125 乘 8。积恰好是 1。','两个负数相乘会得到正数。','']),
  num('看单对大小','先算一对，0.25×(−8) 等于几？','-2','0.25 是四分之一。','8 的四分之一是 2，正数乘负数得到 −2。',[['-1','0.25 的倒数是 4。−8 是 −4 的几倍？'],['2','检查两个因数的正负号。']]),
  num('积的大小与符号','计算 0.5⁵ × (−4)⁵。','-32','把五个 0.5 和五个 −4 一一配对，分别写出一对和五对的积。','每对 0.5×(−4)＝−2，五个 −2 相乘，两个一组剩一个负号，结果为 −32。',[['32','共有 5 个负数，能两两配完吗？'],['-2','这只是一对的积，一共有 5 对。'],['-10','这五个 −2 是相加还是相乘？']]),
  num('因数个数不相同','三张卡片写着 0.2，四张写着 −5。把七张卡片上的数全部相乘，积是多少？','5','每种各取一张配对。最后还剩哪一张？','能配 3 对，每对的积为 −1，三对相乘得 −1。剩下的一张是 −5，所以积是 5。',[['-1','三对算完了，还剩下一张 −5。'],['-5','三对相乘是负数，最后一张也是负数。']])
 ]),
 21:set('分开查底数、倒数与符号','这题分成乘法项和除法项。先分别复算，找出是哪一项开始和自己的结果不同。','把运算顺序写在符号上','−4² 与 (−4)² 各是多少？除以负分数时，谁要变成倒数？','能把 −4² 写成 −(4×4)，把 (−4)² 写成 (−4)×(−4)。做除法只把除数变为倒数。','括号里写着 (−4²)，所以我把它算成 (−4)×(−4)＝16。',[
  pick('平方作用在哪一部分','应当怎样展开 (−4²)？',['−(4×4)','(−4)×(−4)','−(4＋4)'],0,'看看指数 2 在右括号的里面还是外面。','指数紧跟在 4 后面，先算 4×4，再取相反数，得 −16。若写成 (−4)²，才是两个负数相乘。',['','两个 −4 相乘对应的是 (−4)²。原式的指数还在括号里面。','平方指两个相同的数相乘。']),
  num('只翻转除数','计算 (3/5)÷(−9/10)。','-2/3','保留被除数，把除数写成倒数，再改用乘法。','(3/5)×(−10/9)＝−2/3。乘回 −9/10，可以得到原来的 3/5。',[['-3/2','用了被除数的倒数吗？检查第一个分数有没有保持原样。'],['2/3','除数是负数，被除数是正数，商应该带什么符号？'],['-27/50','改成乘号时，除数的分子分母也要交换。']]),
  num('两项合并','计算 (−1/3)×(−3²)＋2÷(−4)。','5/2','先在纸上分两行写出乘法项和除法项，最后相加。','−3²＝−9，第一项等于 3。第二项等于 −1/2。相加为 3−1/2＝5/2。',[['-7/2','第一项是负数乘负数。检查平方的底数。'],['7/2','2 除以 −4 的商是负数，合并时带上负号。']]),
  num('括号换位再判断','计算 (−1/3)×(−3)²＋2÷(−4)。','-7/2','观察 2 这个指数在括号里面还是外面。','(−3)²＝9，第一项等于 −3。再加 −1/2 得 −7/2。只有底数的范围变了，乘法项的符号就变了。',[['5/2','这次平方包括负号。把 (−3)² 写成两个因数。'],['-5/2','第二项是负的二分之一，两个负数相加更小。']])
 ]),
 10:set('把分钟换成一小时的几分之几','这题同时考单位换算和最简分数。先检查一小时分成几份，再检查有没有约分。','换回原单位检查','2.25 小时为什么不是 2 小时 25 分？','能把小数部分乘 60 验出 15 分钟，并用分钟数除以 60 转回小时。','我把 1 小时 20 分写成 1.20 小时，因为小数点后写分钟数就行。',[
  pick('识别时间的进率','哪种检验能发现问题？',['1 小时有 100 分钟，写法正确','0.20 小时只有 12 分钟，与 20 分钟不同','20 分钟占 1 小时的 1/2'],1,'把小数部分乘每小时的分钟数。','0.20×60＝12。20 分钟占一小时的 20/60＝1/3，所以原时长是 1又1/3 小时。',['从整点到下一个整点，分针只走 60 格。','','半小时有 30 分钟。20 分钟这样的时段能拼几段才满一小时？']),
  num('反向换算','0.35 小时是多少分钟？','21','想一想完整的一小时对应几分钟。','0.35×60＝21 分钟。验算 21÷60＝0.35。',[['35','这个数的小数部分按百分之一小时计，每份只有 0.6 分钟。']]),
  num('跨整点求时长','电影从上午 9 时 50 分播到上午 11 时 5 分。共播放多少小时？用最简分数表示。','5/4','先算到 10 时，再算到 11 时，最后加 5 分钟。','共 10＋60＋5＝75 分钟。75/60 同除以 15，得到 5/4 小时，也就是 1又1/4 小时。',[['1.15','1 小时 15 分里的 15 分钟要除以 60。'],['75','这是分钟数。题目要求小时。']]),
  num('先统一单位','一段音频长 7/6 小时，已经听了 25 分钟。还剩多少分钟？','45','先把总时长和已听时长换成相同的单位。','7/6 小时是 60×7/6＝70 分钟，再减 25 分钟，还剩 45 分钟。',[['70','这是总时长。已经听过的部分要扣掉。']])
 ]),
 25:set('区分变化量、当前值和截止日','先核对第 1 问的涨跌。第 2 问的手续费单独选练，不混入这组基础检查。','在要问的那一天画停止线','周四的价格为什么不受周五的变化影响？','能按顺序累加，明确哪一天停止。能区分当天涨跌和当天结束时的总数。','题目问周四的收盘价，我把这周表里的五个涨跌数都加到了起始价格上。',[
  pick('找准截止日','这样算出的实际是哪一天的价格？',['周四','周一','周五'],2,'把每一个涨跌数和星期几连起来。','周一到周五有五次变化。只求周四就停在第四次，周五的数据还没发生。',['数一数周一到周四一共有几次变化。','周一只经历了第一次数值变化。','']),
  num('变化量和当前值','起始库存有 32 件，周一变动 −5 件，周二变动 ＋2 件。周二结束时库存有几件？','29','题目问剩下多少，记得从起始库存出发。','32−5＋2＝29 件。−3 只是两天的合计变化量。',[['-3','算出了变化量，再把它加到原来的 32 件上。'],['25','周二是增加 2 件。']]),
  num('筛出所需数据','水箱原有 18 升水。周一到周四分别变化 ＋3.5、−2、＋1、−4 升。周三结束时有多少升？','20.5','先遮住周三以后的记录。','只算前三次，18＋3.5−2＋1＝20.5 升。',[['16.5','你已经算到了周四。把最后一天还原。'],['2.5','这是合计变化量，还要加上原有的水。']]),
  num('从末值反推起点','图书角上午借出 8 本，下午归还 5 本，闭馆时有 41 本。当天没有其他变动，开馆时有多少本？','44','从闭馆开始，倒着撤销最后一次变化。','归还前有 41−5＝36 本，借出前有 36＋8＝44 本。顺推 44−8＋5＝41。',[['38','41 已经是闭馆时的数量。从结果倒推时，变化要反向。']])
 ]),
 27:set('按新定义逐个连除','这题是自选拓展。只用照片中能辨认的连除规则，下面全部使用重新给出的数字。','不靠记忆，按定义读一遍','写出四个相同的数连除，数一数实际有几个除号。','能写清四个数之间有三个除号，并按从左到右的顺序计算。','按“四个相同非零数依次相除”的规则，我写下 3÷3÷3÷3÷3，因为要做四次除法。',[
  pick('区分数的个数和运算次数','怎样修改才符合定义？',['写四个 3，中间有三个除号','改成四个 3 相乘','最后三个 3 要先用括号括起来'],0,'先写四个数，再在相邻的两个数之间添上除号。','四个数之间只有三个空隙，正确展开为 3÷3÷3÷3。',['','这道题临时规定的是依次相除。','定义没有要求先算后面的部分，加括号会改变顺序。']),
  num('检查运算顺序','按从左到右的顺序，计算 5÷5÷5。','1/5','先把左边两个数的商写下来。','5÷5＝1，再算 1÷5＝1/5。',[['5','如果把后面两个数先除，得到的是 5÷(5÷5)。']]),
  num('按规则计算负数','规定三个相同非零数从左到右依次相除。取这三个数都是 −4，结果是多少？','-1/4','先算两个相同负数的商，再进行最后一次除法。','(−4)÷(−4)＝1，1÷(−4)＝−1/4。',[['1/4','最后除数的负号不能丢。']]),
  num('换个数读定义','规定把四个相同的非零数从左到右依次相除。四个数都是 1/2，结果是多少？','4','前两个相同的数相除得 1，接着每除以 1/2 就乘 2。','先得 1，接着 1÷(1/2)＝2，最后 2÷(1/2)＝4。',[['1/4','除以二分之一，要乘它的倒数。'],['2','数一数是否已经做完三次除法。']])
 ])
 };
})();
function openGapPrint(ids){
  const active=document.querySelector('dialog.gppr-dialog[open]');
  if(active)return active;
  const order=Array.from(new Set(ids.map(Number))).filter(n=>gapBank[n]?.steps?.length>=4);
  if(!order.length)return;
  // Separate the two examples for each skill while keeping the supplied order.
  const questions=[2,3].flatMap(j=>order.map(id=>({id,item:gapBank[id].steps[j]})));
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const typeset=text=>String(text).split(/(?<=[，。？！])/u).map(clause=>{
    if(clause.length<=24)return '<span class="gppr-unit">'+esc(clause)+'</span>';
    return esc(clause);
  }).join('');
  const pile=document.createElement('div'),dialog=document.createElement('dialog');
  const find=k=>dialog.querySelector('.gppr-'+k);
  const button=(name,content,label)=>`<button type="button" class="gppr-button gppr-${name}" aria-label="${label||content}">${content}</button>`;
  pile.setAttribute('aria-hidden','true');
  pile.className='gppr-pile';
  dialog.className='gppr-dialog';
  dialog.setAttribute('aria-labelledby','gppr-title');
  dialog.innerHTML=`<div class="gppr-top"><h2 id="gppr-title" class="gppr-title">打印换题练习</h2>${button('close','×','关闭')}</div>
    <div class="gppr-main"><div class="gppr-panel">
      <div class="gppr-caption">本次练习</div>
      <div class="gppr-amount"><b class="gppr-big">${questions.length}</b> 道新题</div>
      <div class="gppr-help">每个考点换两种问法，分两轮穿插出题。练习页不标考点，留出草稿和作答空间。</div>
      <label class="gppr-option"><input type="checkbox" class="gppr-check">另附家长答案与讲解</label>
      <div class="gppr-help">答案另起一页，按练习序号对应原卷题号。建议孩子先独立完成。</div>
      <div class="gppr-bottom">
        <div class="gppr-info" aria-live="polite"></div>
        ${button('print','打印或保存为 PDF')}
      </div>
    </div><div class="gppr-preview">
      <div class="gppr-viewport"><div class="gppr-previewpage"></div></div>
      <div class="gppr-bar">${button('prev','‹','上一页')}<span class="gppr-index" aria-live="polite"></span>${button('next','›','下一页')}${button('zoom','放大')}</div>
    </div></div>`;
  document.body.append(pile,dialog);
  let index=0,studentPages=0,zoom=false;
  function makePage(parent){
    const sheet=document.createElement('div');
    sheet.className='gppr-page'+(parent?' gppr-key':'');
    sheet.innerHTML=`
     <div class="gppr-pagehead">
       <div><div class="gppr-course">六年级数学　/　第一学期</div>
         <div class="gppr-hero">${parent?'参考答案与讲解':'独立练习'}</div></div>
       <div class="gppr-name">${parent?'家长核对　·　按练习序号排列':'姓名<span class="gppr-fill"></span>日期<span class="gppr-fill"></span>'}</div>
     </div>
     <div class="gppr-items"></div>
     <div class="gppr-pagefoot"><span>知新　/　${parent?'家长页':'练习页'}　·　共 ${questions.length} 题</span><span class="gppr-folio"></span></div>`;
    pile.append(sheet);return sheet;
  }
  function makeCard({id,item},j,parent){
    const card=document.createElement('div'),letters='ABCDEFGH';
    card.className='gppr-card';
    const {q,choices,answer,why}=item;
    let body='';
    if(parent){
      const selected=choices?choices.indexOf(answer):-1;
      const label=selected>=0?letters[selected]+'　':'';
      body=`<div class="gppr-maintext">
        <div class="gppr-correct"><b class="gppr-solution">${label}${esc(answer).replaceAll('-','−')}</b><span class="gppr-ref">原卷第 ${id} 题</span></div>
        <div class="gppr-why">${typeset(why)}</div></div>`;
    }else{
      const options=choices?`<div class="gppr-choices">${choices.map((v,k)=>`<div class="gppr-choice"><span class="gppr-letter">${letters[k]}.</span>${esc(v)}</div>`).join('')}</div>`:'';
      body=`<div class="gppr-maintext"><div class="gppr-question">${typeset(q)}</div>${options}<div class="gppr-space"></div><div class="gppr-writing">答<span class="gppr-line"></span></div></div>`;
    }
    sheetMath.set(card,`<span class="gppr-n">${j+1}.</span>${body}`);
    return card;
  }
  // Measure the actual font wrapping and reserve a minimum scratch area for each question.
  function paginate(parent){
    const model=makePage(parent),body=model.querySelector('.gppr-items');
    const cards=questions.map((e,j)=>makeCard(e,j,parent));body.append(...cards);
    const limit=body.clientHeight-14,sizes=cards.map(c=>Math.ceil(c.getBoundingClientRect().height)+1);
    const n=cards.length,max=parent?12:6;
    const plan=Array(n+1);plan[n]={count:0,cost:0};
    for(let a=n-1;a>=0;a--){
      let h=0;
      for(let b=a+1;b<=Math.min(n,a+max);b++){
        h+=sizes[b-1];
        if(h>limit&&b>a+1)break;
        const count=1+plan[b].count,cost=(limit-h)**2+plan[b].cost;
        if(!plan[a]||count<plan[a].count||(count===plan[a].count&&cost<plan[a].cost))plan[a]={count,cost,b};
      }
    }
    model.remove();
    for(let a=0;a<n;a=plan[a].b){
      const b=plan[a].b,sheet=makePage(parent),group=cards.slice(a,b);
      const left=Math.max(0,Math.floor((limit-sizes.slice(a,b).reduce((x,y)=>x+y,0))/(b-a)));
      sheet.style.setProperty('--gppr-extra',Math.min(parent?26:110,left)+'px');
      sheet.querySelector('.gppr-items').append(...group);
    }
    return plan[0].count;
  }
  function resize(){
    const view=find('viewport'),holder=find('previewpage'),sheet=holder.firstElementChild;
    if(!sheet)return;
    const scale=zoom?1:Math.min(1,(view.clientWidth-22)/sheet.offsetWidth,(view.clientHeight-18)/sheet.offsetHeight);
    holder.style.width=sheet.offsetWidth*scale+'px';holder.style.height=sheet.offsetHeight*scale+'px';
    sheet.style.transform='scale('+scale+')';
  }
  function display(next){
    index=Math.max(0,Math.min(next,pile.children.length-1));
    find('previewpage').replaceChildren(pile.children[index].cloneNode(true));
    find('prev').disabled=index===0;find('next').disabled=index===pile.children.length-1;
    find('index').textContent=(index<studentPages?'练习':'答案')+'　'+(index+1)+' / '+pile.children.length;
    find('zoom').textContent=zoom?'整页':'放大';
    find('viewport').classList.toggle('gppr-zoomed',zoom);
    resize();find('viewport').scrollTo(0,0);
  }
  function build(){
    const keys=find('check').checked;
    pile.replaceChildren();
    studentPages=paginate(false);
    const answers=keys?paginate(true):0;
    Array.from(pile.children).forEach((sheet,j)=>{
      sheet.querySelector('.gppr-folio').textContent='第 '+(j+1)+' 页　/　共 '+pile.children.length+' 页';
    });
    find('info').textContent='A4 纵向　·　练习 '+studentPages+' 页'+(keys?'，答案 '+answers+' 页':'');
    display(keys?studentPages:0);
  }
  find('check').addEventListener('change',build);
  find('prev').onclick=()=>display(index-1);
  find('next').onclick=()=>display(index+1);
  find('zoom').onclick=()=>{zoom=!zoom;display(index)};
  find('close').onclick=()=>dialog.close();
  find('print').onclick=()=>window.print();
  const observer=new ResizeObserver(resize);
  dialog.addEventListener('close',()=>{
    observer.disconnect();pile.remove();dialog.remove();
    if(!document.querySelector('.gppr-dialog[open]'))document.body.classList.remove('gppr-printing');
  },{once:true});
  dialog.showModal();document.body.classList.add('gppr-printing');
  build();observer.observe(find('viewport'));return dialog;
}

const gapLabels=['辨错因','补一步','换题练','再检验'];
const gapGroups=[['列式与数量关系',[17,6,1,24]],['数轴与距离',[18,16,15,26]],['符号与运算',[12,21]],['单位与变化量',[10,25]],['自选拓展',[27]]];
const gapCue={
 1:['一盒笔，另有 2 支','x ＋ 2','x ＋ 2 ＝ 8'],
 6:['14 人  ·  每车 5 座','14 ＋ 1 ＝ 15','15 ÷ 5 ＝ 3 辆'],
 10:['0.5 时 ⇄ 30 分','0.3 × 60 ＝ 18','换回分钟再比较'],
 12:['2 × (−1/2) ＝ −1','3 对 → −1','4 对 → ＋1'],
 15:['两段距离之和为 0','第二段能是 −1 吗？','0 ＋ 0 ＝ 0'],
 16:['早上 −5 ℃','中午 −2 ℃','−5 ＜ −2'],
 17:['第一张，拼接 0 次','3 张 → 2 次','4 张 → 3 次'],
 18:['两棵树相距 6 米','往外走 1 米','1 ＋ 7 ＝ 6 ＋ 2'],
 21:['3² ＝ 3 × 3','−3² ＝ −9','(−3)² ＝ 9'],
 24:['整段 8，下段 3','上段 8 − 3 ＝ 5','空白减小，阴影增大'],
 25:['周一收盘 10 元','算到周三就停','10 ＋ 2 − 1 ＝ 11'],
 26:['东 3 步，西 3 步','位置 3 − 3 ＝ 0','路程 3 ＋ 3 ＝ 6'],
 27:['2 ÷ 2 ÷ 2','先算 2 ÷ 2 ＝ 1','再算 1 ÷ 2 ＝ 1/2']
};
const gapLines={"g1": "想象桌上有一盒笔，旁边还有两支。用字母表示盒里的支数，再加二，就能表示总支数。要是接着写上等于八，你就说出了两边相等的关系。整句话，就是等式了。", "g6": "换个例子，十四个小朋友坐车，每辆坐五人，只有最后一辆空了一个座位。咱们试着补上这个空位。十五个座位，刚好三辆车。你看，补的是一个人，车的辆数没变。", "g10": "咱们把半小时换回分钟，试试看。半小时是零点五小时，乘六十，刚好三十分钟。要是写成零点三小时，乘六十，就只有十八分钟了。换回去一验，马上就能发现差别。", "g12": "试试把三个二和三个负二分之一放在一起相乘。每个二，都找一个负二分之一做搭档。一对的积是负一，三对相乘就是负一。要是再添一对呢？结果就变成正一了。", "g15": "想象两只小蚂蚁，到家门口的距离加起来是零。如果第一只离家还有一步，第二只就得离家负一步，才凑得成零。距离能是负的吗？所以呀，两只都已经到家了。", "g16": "想想冬天的气温。早上零下五度，到了中午，气温升到零下两度。温度升高了，对吧？在数轴上，也是从负五向右走到负二。所以，负二比负五大。", "g17": "换成三张方桌拼成一排。第一张先摆好，接上第二张，拼了一次。再接上第三张，又拼了一次。你看，三张桌子只拼了两次。试试四张呢？只需要再多拼一次。", "g18": "把两棵树想成两个端点，它们相隔六米。你站在中间，到两棵树的距离加起来就是六米。要是站在左边那棵树外一米呢？一边一米，另一边七米。多出的那一米，算了两次。", "g21": "先把三的平方写成三乘三。如果负号放在整个乘积前面，结果就是负九。再试试把负三用括号括起来，整体平方。两个负三相乘，结果可是正九。你能指出是谁在做平方吗？", "g24": "换个长方形试试。右边的总长是八，下面一段长三。右上角的空白三角形，用的是上面那段，所以高是五。要是把分点往上移一格，空白就变小了。阴影呢？当然就变大了。", "g25": "假设周一收盘是十元。周二涨两元，周三跌一元，周四又涨三元。要是只问周三收盘多少，咱们就先遮住周四。十加二，再减一，正好十一元。算到哪一天，要看清楚哦。", "g26": "试试从家门口向东走三步，再向西走三步。你回到了家门口，位置又是零。可是，鞋子可实实在在走了六步。算耗油量的时候，也要把去的路和回来的路都算进去。", "g27": "咱们按这道题的规定，试试三个二连除。先算二除以二，等于一。再用一除以二，结果是二分之一。别急着把后两个二先算掉，连除要从左往右，一步一步来。"};
const gapPart=(i,j)=>state.gaps?.[i]?.[j]||{tries:[],draft:''};
function ensureGap(i,j){
 const sets=state.gaps??={};
 return (sets[i]??={})[j]??={tries:[],draft:''}
}
function gapPartStatus(p){
 const first=p.tries[0],last=p.tries.at(-1);
 return {first,last,done:!!last?.ok,own:!!first?.ok&&!first.help,err:!!last&&!last.ok,
  label:last?.ok?(!first.ok?'订正后答对':first.help?'提示后答对':'首答正确'):last?'待订正':p.hint||p.voice?'已看提示':p.draft?'作答中':'待练'}
}
function gapSummary(i){
 const steps=gapBank[i].steps.map((c,j)=>({...gapPartStatus(gapPart(i,j)),c,j}));
 const stuck=steps.find(s=>s.err),todo=stuck||steps.find(s=>!s.done),weak=steps.find(s=>s.first&&!s.first.ok)||steps.find(s=>s.first?.help);
 const done=steps.filter(s=>s.done).length,own=steps.filter(s=>s.own).length,n=steps.filter(s=>s.first).length,transfer=steps.slice(2).filter(s=>s.own).length;
 const newMiss=status(i).again,orig=redoStatus(i)==='再试一次',last=listFor(i).at(-1),recent=(state.mixes||[]).flat().filter(t=>t.id===i).at(-1);
 const trouble=newMiss||orig||last&&!last.ind||recent&&!recent.ok&&(!last||last.time<recent.time);
 const reason=stuck?'先订正 · '+stuck.c.skill:done===4?transfer===2?'两道新题首答正确':'已完成，需隔日再验':n?'下一步 · '+todo.c.skill:orig?'原题重做待订正':newMiss?'新记录里再次出错':trouble?'上次练习需回看':i===26&&blocked(i)?'先确认空白原因':'尚未辨错';
 return {i,steps,stuck,todo,weak,n,done,own,transfer,reason,rank:stuck?0:done===4?9:trouble?1:n?2:i===26&&blocked(i)?6:4};
}
function gapQueue(){
 return core.map(gapSummary).filter(x=>x.done<4&&!(x.i===26&&blocked(26)&&!x.n&&!redoDone(26)&&!listFor(26).length)).sort((a,b)=>a.rank-b.rank);
}
function gapNeed(){
 return core.filter(i=>{const s=gapSummary(i);return s.stuck||s.weak&&s.transfer<2||redoStatus(i)==='再试一次'||status(i).again||listFor(i).at(-1)?.ind===false})
}
function gapSpeakStatus(s){
 if(s.stuck)return '这次卡在「'+s.stuck.c.skill+'」。先说清这一步，再重试。';
 if(s.done===4)return s.transfer===2?'两道换题均首答正确。建议隔几天再独立做一道。':'四步已完成，有新题借助了提示或订正。下次试着独立完成。';
 if(s.weak)return '「'+s.weak.c.skill+'」已借助练习补过，下一步检查「'+s.todo.c.skill+'」。';
 return s.n?'已答对 '+s.done+' 步，接下来检查「'+s.todo.c.skill+'」。':gapBank[s.i].clue
}
const gapLink=(i,txt='开始辨错',cls='primary')=>go('gap/'+i,txt+' '+ico('arrow'),cls);
const gapPrintBtn=(type,txt,cls='')=>`<button type="button" class="btn ${cls}" data-gapprint="${type}">${ico('print')}${txt}</button>`;
function drawGapHub(){
 const xs=core.map(gapSummary),n=xs.filter(s=>s.done===4).length,wait=xs.filter(s=>s.stuck),next=gapQueue()[0],more=gapNeed();
 const show=next||xs.find(s=>s.done!==4),id=show?.i,ind=xs.filter(s=>s.transfer===2).length;
 app.innerHTML=`<section class="gt-page">
 <div class="gt-crumb"><a href="#paper">${ico('prev')} 返回试卷</a><span>12 月数学月考</span><span>上海预初 · 六年级上</span></div>
 <div class="gt-heading"><h1>查缺补漏</h1><div class="row wrap">${go('overview/basics','基础概念与计算','flat')}${go('overview','全卷诊断','flat')}${more.length?gapPrintBtn('weak','打印待巩固题（'+more.length*2+' 道）'):''}${practiceExam.launch()}${gapPrintBtn('all','打印 24 道新题')}</div></div>
 <div class="gt-spot"><div>${show?`<div class="gt-cap">${show.stuck?'优先订正':show.n?'接着练':'建议先看'}　/　第 ${id} 题</div><h2>${gapBank[id].focus}</h2><p>${gapSpeakStatus(show)}</p><div class="row">${gapLink(id,show.stuck?'回到这一步':show.n?'继续练习':'试一组 · 4 小题')}${go(scTo(id),ico('play')+'动画课堂','flat')}${go('paper/'+id,'看原题','flat')}</div>`:`<h2>12 组练习都已完成</h2><p>隔几天再独立做一道新题，看看还能不能讲清楚。</p>${go('learn','查看复测安排','primary')}`}</div>
 <div class="gt-metrics">${[[n,'完成整组'],[wait.length,'有待订正'],[ind,'两道新题均首答正确']].map(([v,l])=>`<div><strong>${v}<small> / 12</small></strong><span>${l}</span></div>`).join('')}<p>只统计下面 12 组基础练习。首答正确要求本小题未用辅助。<br>原卷不估分，隔周复测单独记录。</p></div></div>
 <div class="gt-hline"><h2>逐题检查</h2><span>每格代表一道练习，点击可直接进入</span><div class="gt-legend"><i class="first"></i>首答正确<i class="fixed"></i>提示或订正<i class="error"></i>待订正<i></i>待练</div></div>
 <div class="gt-table">${gapGroups.map(([title,ids])=>`<section class="gt-group"><h3>${title}</h3><div>${ids.map(i=>{const s=gapSummary(i);return `<div class="gt-line"><a href="#paper/${i}" class="gt-num" title="打开第 ${i} 题原题">${i}</a><a class="gt-name" href="#gap/${i}">${gapBank[i].focus}</a>
 <div class="gt-chips">${s.steps.map(({j,c,done,own,err,label})=>`<a href="#gap/${i}/${j}" class="${own?'first':done?'fixed':err?'error':''}" title="${c.skill} · ${label}">${gapLabels[j]}</a>`).join('')}</div>
 <span class="gt-status ${s.stuck?'warn':''}">${s.reason}</span><a href="#gap/${i}" aria-label="查看第 ${i} 题练习" class="gt-next">${ico('next')}</a></div>`}).join('')}</div></section>`).join('')}</div>
 <p class="gt-foot">第 12 题只看第 3 空，第 17 题只看第 2 空。第 25 题的手续费和第 27 题的新定义可单独选练，不计入基础进度。</p></section>`
}
function gapReport(){
 const queue=gapQueue(),seen=core.map(gapSummary).filter(s=>s.n),wait=seen.filter(s=>s.stuck),next=queue[0],weak=gapNeed();
 return `<section class="dc-digest gt-report"><div class="spread"><h2>查缺补漏 · 换题表现</h2>${practiceExam.launch()}${go('gaps','查看全部 '+ico('next'),'flat')}</div>
  ${location.hash==='#report'?'':practiceExam.reportLine()}<p class="sub">${seen.length?'已练 '+seen.length+' 组，'+wait.length+' 组待订正，'+seen.filter(s=>s.transfer===2).length+' 组的两道换题都在未用辅助时首答正确。':'先看孩子怎样判断错例，再看换一道题能否自己做对。圈题表示复习重点，结合练习记录分析原因。'}</p>
 ${seen.sort((a,b)=>a.rank-b.rank).map(s=>`<details><summary><b>第 ${s.i} 题　${gapBank[s.i].focus}</b><span>${s.reason}</span></summary>${gapReview(s)}${parentGapPrompt(s)}${gapLink(s.i,'回到练习','flat')}</details>`).join('')}
 <div class="row wrap">${next?gapLink(next.i,'先练第 '+next.i+' 题'):go('learn','看复测','primary')}${weak.length?gapPrintBtn('weak','打印待巩固题'):''}</div></section>`
}
function gapReview(s){
 return `<div class="gt-review">${s.steps.map(({c,j,first,last,label,done,err,own})=>`<a href="#gap/${s.i}/${j}"><span>${c.skill}</span><small>${first?'首答　'+esc(sheetMath.answer(first.value))+(last!==first?'　→　'+esc(sheetMath.answer(last.value)):''):'尚未提交'}</small><em class="${own?'first':done?'fixed':err?'error':''}">${label}</em></a>`).join('')}</div>`
}
app.addEventListener('click',e=>{
 const k=e.target.closest('[data-gapprint]')?.dataset.gapprint;
 if(k){stopGapVoice();openGapPrint(k==='all'?core:k==='weak'?gapNeed():[+k])}
});
function gapMatch(q,v){
 if(q.choices)return v===q.answer;
 return q.letter?linearMatch(v,q.answer):exactNumber(v,q.answer)
}
function gapError(q,v){
 if(q.choices)return q.miss[q.choices.indexOf(v)]||q.tip;
 return q.pairs.find(([a])=>q.letter?linearMatch(v,a):exactNumber(v,a))?.[1]||q.tip
}
function validateGap(data,valid,nat,obj,date){
 if(data==null)return;
 valid(obj(data));
 for(const [id,row] of Object.entries(data)){
  valid(String(+id)===id&&marked.includes(+id)&&obj(row));
  for(const [k,p] of Object.entries(row)){
   valid(['0','1','2','3'].includes(k)&&obj(p)&&Array.isArray(p.tries)&&typeof p.draft==='string'&&p.draft.length<=72);
   for(const field of ['hint','peek','voice'])valid(p[field]==null||typeof p[field]==='boolean');
   const q=gapBank[id].steps[k];
   for(const a of p.tries)valid(obj(a)&&typeof a.value==='string'&&a.value.length<=72&&typeof a.ok==='boolean'&&typeof a.help==='boolean'&&date(a.date)&&a.ok===gapMatch(q,a.value))
  }
 }
}


let gapNarrator=null;
function stopGapVoice(){
 if(gapNarrator){gapNarrator.pause();gapNarrator=null}
}
window.addEventListener('pagehide',stopGapVoice);
function gapVoiceSet(i,j,done){
 const root=$('gtListen'),button=$('gtListenButton'),parts=gapCue[i],el=$('gtMainCue'),bar=$('gtDuration');
 let voiceRequest=0;
 const mark=()=>{if(!done&&root.isConnected){const p=ensureGap(i,j);p.voice=true;save();$('gtHelped').hidden=false}};
 const active=on=>{button.innerHTML=ico(on?'pause':'play')+(on?'暂停短讲':gapNarrator?.ended?'再听一遍':gapNarrator?.currentTime?'继续听':'听个例子');button.setAttribute('aria-pressed',String(on))};
 root.querySelector('details').ontoggle=e=>{if(e.target.open)mark()};
 button.onclick=async()=>{
  const request=++voiceRequest;
  if(gapNarrator&&!gapNarrator.paused){gapNarrator.pause();active(false);return}
  const a=gapNarrator??=new Audio(voices['g'+i]);
  a.playbackRate=deskSpeed;
  a.ontimeupdate=()=>{
   if(!a.duration||a!==gapNarrator)return;
   let t=a.currentTime/a.duration,n=t<.33?0:t<.65?1:2;
   bar.value=t;
   if(el.dataset.cue!==''+n){
    el.dataset.cue=''+n;sheetMath.put(el,parts[n],true);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240})
   }
  };
  a.onpause=()=>{if(a.paused)active(false)};a.onended=()=>active(false);
  a.onplay=()=>{if(gapNarrator===a&&!a.paused)active(true)};
  a.onplaying=()=>{if(gapNarrator===a&&!a.paused)mark()};
  try{await a.play()}catch(error){
   if(error.name==='AbortError'||request!==voiceRequest||gapNarrator!==a)return;
   active(false);delete el.dataset.cue;el.textContent='声音未能播放，请重试或展开讲稿。'
  }
 };
 root.querySelector('select').onchange=e=>{deskSpeed=+e.target.value;if(gapNarrator)gapNarrator.playbackRate=deskSpeed}
}
function gapPractice(i,j){
 stopGapVoice();
 const s=gapSummary(i),g=gapBank[i];
 if(![0,1,2,3].includes(j))j=s.todo?.j??3;
 const {c:q,first,last,done,err,label}=s.steps[j],p=gapPart(i,j);
 const next=s.steps.slice(j+1).find(x=>!x.done)||s.todo,complete=s.done===4;
 const steps=s.steps.map(x=>`<a href="#gap/${i}/${x.j}" ${x.j===j?'aria-current="step"':''} title="${x.label}"><b class="${x.own?'first':x.done?'fixed':x.err?'error':''}">${x.done?ico('check'):x.j+1}</b><span>${gapLabels[x.j]}</span></a>`).join('');
 const input=q.choices?`<div class="dc-choices gt-options">${q.choices.map((v,k)=>`<label class="${err&&last.value===v?'mistaken':''}"><input name="gapAnswer" type="radio" value="${esc(v)}" required ${p.draft===v?'checked':''}><b>${'ABC'[k]}</b><span>${esc(v)}</span></label>`).join('')}</div>`:
 `<input type="text" required autocomplete="off" aria-label="填写答案" name="gapAnswer" maxlength="64" placeholder="${q.letter?'写含 '+q.letter+' 的式子，不加等号和单位':'分数用 / 输入，整数后可加空格'}" value="${esc(p.draft)}">`;
 const aid=p.hint||p.voice||p.peek;
 const wrong=err?`<div class="dc-clue" role="status"><b>刚才填了 ${esc(sheetMath.answer(last.value))}　</b>${esc(gapError(q,last.value))}${p.peek?`<p><b>逐步核对　</b>${esc(q.why)}</p>`:''}</div>`:p.hint?`<div class="dc-clue" role="status">${esc(q.tip)}</div>`:'';
 const score=`<div class="dc-good"><div>${ico('check')}<b>${label}</b>${first&&!first.ok?'<small>首答　'+esc(sheetMath.answer(first.value))+'</small>':''}</div><p>${esc(q.why)}</p></div>`;
 const nav=`<div class="dc-buttons">${next?gapLinkStep(i,next.j,'下一步 · '+gapLabels[next.j]):go('train/'+i,'去同类练习 '+ico('arrow'),'primary')}${go('paper/'+i,'回原题验证','flat')}${complete?go('gaps','看整卷结果','flat'):''}</div>`;
 const summary=complete?`<section class="gt-final"><div class="spread"><h3>这组练完了</h3><span>首答正确　${s.own} / 4</span></div><p>${gapSpeakStatus(s)}</p>${gapReview(s)}
 <div class="gt-say"><b>讲给家长听</b><p>${g.ask}</p><details><summary>家长核对要点</summary><p>${g.criterion}</p></details><label>这次能讲清楚吗？<select id="gtOral">${['还没讲','能独立讲清','提醒后讲清','仍需再讲'].map((v,k)=>`<option value="${k}" ${recFor(i).say===k?'selected':''}>${v}</option>`).join('')}</select></label></div></section>`:'';
 app.innerHTML=`<section class="gt-page gt-lesson">
 <div class="gt-crumb"><a href="#gaps">${ico('prev')} 查缺补漏</a><a href="#paper/${i}">12 月月考 · 第 ${i} 题</a><span>${i===27?'自选拓展':nameOf(i)}</span></div>
 <div class="gt-heading"><h1>${g.focus}</h1><div class="row">${go('paper/'+i,ico('file')+'回原题','flat')}${gapPrintBtn(i,'打印两道新题')}</div></div>
 <div class="gt-lesson-grid"><div class="dc-card gt-left">
 <div class="gt-steps">${steps}</div>
 <section class="gt-body dc-answer"><div class="gt-cap">第 ${j+1} 步　/　${q.skill}</div>
 ${j===0?`<div class="gt-example"><span>找一找 · 这段解法有问题</span><p>${esc(g.ex)}</p></div>`:''}
 <h2>${esc(q.q)}</h2>
 ${done?score+nav:`<form id="gtForm">${input}<div id="gtAlert" aria-live="polite">${wrong}</div><div class="dc-buttons"><button type="submit" class="btn primary">${err?'再核对一次':'核对答案'} ${ico('arrow')}</button>${err?(p.peek?'':'<button class="btn flat" type="button" id="gtPeek">'+ico('book')+'看解法</button>'):p.hint?'':'<button class="btn flat" type="button" id="gtHint">'+ico('hint')+'给我提示</button>'}<small id="gtHelped" ${aid?'':'hidden'}>本题已用辅助</small></div></form>`}
 ${summary}</section></div>
 <aside class="gt-aside">
 <section id="gtListen" class="dc-card"><div class="gt-sound"><div class="spread"><span>${ico('soundwave')} 换个例子听</span><small>温柔女声</small></div>
 <div id="gtMainCue">${g.key}</div><progress id="gtDuration" aria-label="短讲播放进度" max="1" value="0"></progress><div class="spread"><button type="button" class="btn" id="gtListenButton">${ico('play')}听个例子</button>${ratePick()}</div></div>
 ${scStart(i)}<details><summary>查看讲稿</summary><p>${esc(gapLines['g'+i])}</p></details>${done?'':'<small>提交前听短讲或看讲稿，会记录为使用辅助。</small>'}</section>
 <section class="dc-card gt-evidence"><h3>${ico('scan')} 读题提醒</h3><p>${esc(guide[i].seen)}</p>
 ${i>=26?reasonsFor(i):''}<a href="#paper/${i}">打开原题和动画 ${ico('next')}</a>
 ${deskLabs.includes(i)?`<a href="#paper/${i}/lab">动手试试 ${ico('next')}</a>`:''}</section>
 <div class="gt-aside-end"><span>本组已做对　${s.done} / 4</span>${go('gaps','换一组','flat')}</div></aside></div></section>`;
 gapVoiceSet(i,j,done);
 if(complete)$('gtOral').onchange=e=>{recFor(i).say=+e.target.value;save()};
 if(!done){
  const form=$('gtForm'),field=form.elements.gapAnswer;
  const redraw=()=>{save();gapPractice(i,j);$('gtAlert')?.scrollIntoView({block:'nearest'})};
  if($('gtHint'))$('gtHint').onclick=()=>{ensureGap(i,j).hint=true;redraw()};
  if($('gtPeek'))$('gtPeek').onclick=()=>{ensureGap(i,j).peek=true;redraw()};
  form.oninput=e=>{e.target.setCustomValidity('');ensureGap(i,j).draft=e.target.value;save()};
  form.onsubmit=e=>{
   e.preventDefault();const v=field.value.trim(),r=ensureGap(i,j);
   const valid=q.choices?q.choices.includes(v):q.letter?linearMatch(v,q.answer)!==null:exactNumber(v,v);
   if(!valid){if(!q.choices){field.setCustomValidity(q.letter?'请填一次式。乘号可省略，请去掉等号和单位。':sheetMath.inputNumber(v).error);field.reportValidity()}return}
   const ok=gapMatch(q,v);
   if(ok&&i===10&&j===2&&!sheetMath.inputNumber(v).lowest){r.hint=true;save();$('gtHelped').hidden=false;field.setCustomValidity(sheetMath.reduceTip(sheetMath.inputNumber(v)));field.reportValidity();return}
   r.tries.push({value:v,ok,help:!!(r.hint||r.voice||r.peek||r.tries.length),date:day()});r.draft='';
   redraw();
   if(ok)app.querySelector('.dc-good')?.scrollIntoView({block:'nearest'})
  }
 }
}
const gapLinkStep=(i,j,t)=>go('gap/'+i+'/'+j,t+' '+ico('arrow'),'primary');


function paperClue(i,k,j,value){
 const is=x=>exactNumber(value,String(x)), one=(...xs)=>xs.some(is);
 if(i===1)return ['3 能直接表示数量。把题干中的“不属于”圈出来，哪一个选项说了两边相等？','x 与 (x＋1) 相乘，积仍表示一个量。找找哪个选项在判断两个量的关系。','','分数与 y 相乘仍表示一个量，题目要求找出“不属于”的一项。'][j];
 if(i===6)return ['','试着分 16 人。两组坐满，最后一组坐 4 人。再减 2 人能凑成满组吗？','加在除法后面的 2 代表两组。题干里的 2 是人，应该在哪一步补？','先辨清单位。“少 2 人”没有少掉两组。画出最后一组还空几个位置。'][j];
 if(i===10){
  if(is(2.25))return '0.25 小时是四分之一小时，乘 60 只有 15 分钟。怎样表示 25 分钟？';
  if(is(145))return '145 的单位是分钟。每 60 分钟算一个小时，还差哪一步？';
  if(is('5/12'))return '25 分钟这部分已经换对了，还有原来的整 2 小时。';

 }
 if(i===12&&k===2){
  if(is(-1))return '−1 是一对的积。把 8 对的积写成 8 个 −1 相乘，还剩没有配对的负号吗？';
  if(one(8,-8))return '这 8 对之间是乘法。先试试 2 对的积是 1 还是 −2。';
  if(is(0))return '配对以后是相乘。一个正数和一个负数相乘，哪个因数为 0 才会得到 0？'
 }
 if(i===15){
  if(!k&&is(-1))return '把 −1 放进 |x−1|，已经得到 2。另一段距离能把这个 2 抵消吗？';
  if(k===1&&is(3))return '把 3 代入 |y＋3|，结果是 6。要让它为 0，y 要在哪一侧？';
  if(k===2&&is(-4))return 'y−x 算到了 −4，后面的二分之一还没算。';
  if(k===2&&is('7/2'))return '原式开头是 y−x，先写 y 对应的数，再减去 x。';
  if(k===2&&is('-7/2'))return '−4 再减 1/2，要往数轴的哪边走？'
 }
 if(i===16)return j===0?'先检查右边外面的负号。两数都为负，把分数通分后，哪一个离 0 更近？':'2/3 和 3/4 通分后差十二分之一。比较时不要只看两个整数部分。';
 if(i===17&&!k)return is(28)?'4＋3×8 里已经先摆好一个，还要再添 8 个吗？':is(32)?'8 个独立正方形需要 32 根。连成一排会共用几条边？':'';
 if(i===18&&k===1)return j===3?'右边的 1 到自己是 0，到 −4 是 5。右边能取到 1 吗？':j===2?'试把 x 放在 −5。两段的和会大于还是等于 5？':'把点放在左端，0＋5 也满足。符号里怎样表示可以相等？';
 if(i===21){
  if(!k&&is('-1/6'))return '第一个括号已经算对。还要乘后面的 −4²，底数是哪一部分？';
  if(k===1&&is('-3/2'))return '试用商乘回除数。做除法时只有后面的 −7/2 要取倒数。';
  if(k===1&&is('2/3'))return '大小算对了。正数除以负数，商的符号是什么？';
  if(k===2&&is('10/3'))return '把两项写成 8/3 和 −2/3，第二项的负号还在吗？'
 }
 if(i===24&&!k){
  if(linearMatch(value,'36-3x'))return '你用的是下面一段 x。沿着右上角的空白往下量，空白三角形的高是哪一段？';
  if(linearMatch(value,'18-3x'))return '减掉 3(6−x) 时，整个括号都要被减去。第二项会变成什么符号？';
  if(linearMatch(value,'36+3x'))return '阴影包含在面积 36 的大三角形里。取 x＝2，结果能超过 36 吗？'
 }
 if(i===24&&k===1)return is(12)?'12 是空白的面积，还要从大三角形中减去。':is(30)?'x＝2 是下段的长。空白三角形的高在上段。':'';
 if(i===25){
  if(!k&&is(21))return '21 元已经算到周五。题目问周四，最后一天的 −3 需要算吗？';
  if(!k&&is(4))return '4 元是到周四的合计变化，还要从上周五的收盘价出发。';
  if(k===1&&is(24))return '24 元是周四的价格。卖出前还有一天的变化。';
  if(k===2)return is(1000)?'这是未扣手续费的差价。买入和卖出各要扣一次。':is(980)?'买入的手续费已扣，卖出那次按多少元成交？':is(979)?'卖出手续费已扣，买入时的费用呢？':is(960)?'买入和卖出金额不同，两次的手续费会完全一样吗？':''
 }
 if(i===26){
  if(!k)return ['','向东规定为正。从 C 向东 1 千米，D 的符号应该是什么？','每段路的长度不能直接填成坐标。第二段要从 D 出发。','D 已在 1 的位置。从 D 往东再走 4，B 在哪儿？'][j];
  if(k===1)return ['A 点对应负数，向东规定为正。负号表示哪边？','10 千米从 B 开始量，题目问从 C 到 A。','先找 A 在 C 的哪一边，再量它与 C 的距离。'][j];
  if(k===2)return is(15)?'前三段已经算完。最后从 A 骑回 C 还要几千米？':is(0)?'回到原点是位置回到 0，车轮转过的路不会抵消。':'';
  if(k===3&&j===0)return '0.6 升只够行驶 15 千米。最后从 A 到 C 的路算进去了吗？'
 }
 if(i===27)return k===1&&is(1)?'试着给每个除号编号。只能从最左边开始，不能两两分组后直接相除。':''
}

// 家长接着问孩子具体卡住的这一步。问句与讲解分开，先留思考时间。
const followQuestions={
 1:['把等号拿掉，左、右各有几个完整的式子？','拿走的 3 本是每层各拿 3 本，还是只拿一次？','如果等号左右永远相等，它还是等式吗？'],
 6:['坐车的人和空位加在一起，数到的是什么？','散放着的两本也打进捆里了吗？','如果恰好用一盒，里面应该有几只杯子？代回你的式子试试。'],
 10:['把小时换成分钟，要把一份放大到多少份？','从 9 时 50 分到 10 时有几分钟？你是怎么跨过整点的？','已经听过的 25 分钟，可以直接从小时数里减吗？'],
 12:['0.25 相当于几分之一？再看乘积的符号。','先只算一对。五对连乘以后还剩几个负号没配上？','哪种卡片会剩下一张？这张卡片还要不要乘？'],
 15:['你填的数加上 7 能得到 0 吗？','把 x 写进括号，y 减去的是一个正数还是负数？','两段距离各是 0，两个点各自停在哪里？最后还要减去多少？'],
 16:['把两条竖线围住的部分换成一个数，前面还有什么符号？','把两个数画在数轴上，哪一个更靠右？','比较气温和求温差，最后要写的量有什么不同？'],
 17:['从第几格开始，才发生了第一次添加？','第一张方桌坐几人？还剩几张要拼？','用一节和两节分别验一验，珠子总数相差几颗？'],
 18:['如果 Q 是小数，两段路还能拼成整段吗？','多出来的路中，离近桥的那一段要走几次？','你数的是间隔还是点？左边第一个点算了吗？'],
 21:['把商乘回除数，能还原被除数吗？','先别相加，乘法项、除法项各是什么符号？','这一次指数写在括号里面还是外面？把被平方的部分指给我看。'],
 24:['高是已经给出的下段，还是要用整段减去下段？','从大面积里减去整个小面积，去括号后 x 前面是什么符号？','每次剪去的面积变小，留下的面积会怎样？需要比较哪两个量？'],
 25:['−3 件表示柜子里的总件数，还是两天合起来的变化？','从哪一天起的数据不需要参加计算？','从闭馆时往回推，先撤销的是归还还是借出？怎么撤销？'],
 26:['走到最后一段之前，你从哪里出发？','最后转身时人在学校哪一侧？还要走多远？','先只告诉我三段路各有多长。算耗油还差哪一步？'],
 27:['第一个除号算完后，算式里剩下什么？','前两个负数相除得几？还剩几个负数要除？','除以二分之一，相当于乘几？一共做几次除法？']
};
function parentGapPrompt(s){
 const t=s.stuck||s.weak, g=gapBank[s.i];
 if(!t)return `<p><b>可以追问　</b>${g.ask}</p><p>${g.criterion}</p>`;
 const a=t.err?t.last:t.first,ask=t.j?followQuestions[s.i][t.j-1]:g.ask;
 const clue=a.ok?'这一步曾看过提示，请孩子自己复述做法。':gapError(t.c,a.value);
 return `<div class="gt-parent-prompt"><b>${t.err?'先看这一步':'回顾曾经卡住的地方'}　·　${t.c.skill}</b><p>${!t.j?esc(g.ex)+'　':''}${esc(t.c.q)}</p><p><b>${a.ok?'练习记录':'根据这次填的「'+esc(sheetMath.answer(a.value))+'」'}　</b>${esc(clue)}</p><p><b>可以追问　</b>${esc(ask)}</p><details><summary>家长核对要点</summary><p>${esc(t.c.why)}</p></details></div>`
}
const storyGuide=(()=>{
 const item=(scene,head,stop,ask,options,answer,explain,title,connect,method)=>({scene,head,stop,ask,options,answer,explain,title,connect,method});
 return {
 17:item('方桌拼一排','第一张桌子也要拼吗？',.823,'动画先拼三张桌子。再添一张，四张桌子一共要拼几次？',['4 次','3 次','2 次'],1,[
 '你数的是桌子的张数。把第一张放好，这时它还没有挨着其他桌子。','第一张不用拼，第二、三、四张各拼一次，一共 3 次。','两次刚好拼成三张。第四张要和第三张连在一起，还需要一次。'],
 '把方桌换成小棒','第一格用了 4 根。以后每多一格，才需要再拿 3 根。','4 ＋ 3 × (n − 1) ＝ 3n ＋ 1'),
 18:item('路边的两棵树','走到树外，哪段路算了两遍？',.647,'树相距 6 米。人在左树外 1 米，到两棵树分别有多远？',['1 米和 5 米','1 米和 6 米','1 米和 7 米'],2,[
 '1 和 5 能拼成 6，说明人站在两棵树中间。现在试着站到树外。','到远处那棵树之前，先要走到近处这棵树。漏了哪段？','到左树走 1 米，到右树要先走这 1 米，再走 6 米。这 1 米在两段路里各出现一次。'],
 '把树放回数轴','两端相距 5 格。站在左端是 0＋5，站在右端是 5＋0。站在中间，走的两段正好拼满。','−4 ≤ x ≤ 1　两个端点都能取'),
 6:item('还差一个座位','车没坐满，还算一辆吗？',.384,'14 人，每辆车能坐 5 人，只有一个空位。怎样算车的辆数？',['(14 ＋ 1) ÷ 5','(14 − 1) ÷ 5','14 ÷ 5 ＋ 1'],0,[
 '人和空位合起来，才是这些车的全部座位。补上座位，车的数量不变。','14 是已经坐在车上的人数。车上多一个空位，要得到座位总数还要减吗？','空出来的是一个座位。直接加在商上，就成了多一辆车。'],
 '把座位换成分组','一组只有 4 个同学，还空两个位置。补满以后组数不变，每组都是 6 人。','总组数 ＝ (m ＋ 2) ÷ 6'),
 24:item('变小的三角形','分点向上，阴影会怎样？',.85,'分点向上挪 1 格，绿色的阴影面积会怎么变？',['变小','变大','不变'],1,[
 '变小的是上面的空白三角形。它少掉的部分现在是什么颜色？','大三角形没有动。空白让出一块，阴影就多了这一块。','外框没有动，但橙色和绿色的分界线动了。看看谁占的地方多了。'],
 '把高度换回原图','大三角形面积是 12×6÷2＝36。右上角空白的底是 6，高是 6−x。把这块扣掉，就剩阴影。原题 x＝2 时，阴影面积是 18＋3×2＝24。','36 − 3(6 − x) ＝ 18 ＋ 3x'),
 26:item('数一数脚印','回到了家，路程也归零吗？',.48,'向东走 3 步，再向西走 3 步。一共走了几步？',['0 步','3 步','6 步'],2,[
 '回到家，位置是 0。试想鞋底在路上实际踩了几次。','来和回走的是同一段路，脚却踩了两趟。','去和回各走 3 步。相反的方向抵消了位置变化，脚步仍然要加起来。'],
 '把脚步换成行车路线','1、4、10 千米走完，停在西边 5 千米处。返回还要再骑 5 千米。','20 千米 × 0.04 升/千米 ＝ 0.8 升'),
 1:item('一盒笔和两支笔','多一个等号，意思变了吗？',.532,'一盒有 x 支，桌上另有 2 支。只表示总支数，怎么写？',['x ＋ 2 ＝ 8','x ＋ 2','2x'],1,[
 '你又告诉了我一个条件，总数恰好是 8。题目只要表示有多少支。','一盒和两支散装笔合在一起是 x＋2。加上等号和右边的数，就开始说明两个量的关系了。','2x 表示两盒，每盒有 x 支。桌上第二份是另两支。'],
 '等号遮住再放回','单独一个数可以表示一个量。等号左右各是一个代数式，整个句子是等式。','m ＋ n ＝ n ＋ m　是等式'),
 10:item('两只钟的秘密','0.3 小时是 30 分钟吗？',.604,'把 0.3 小时换回分钟，分针应该走几小格？',['18 格','30 格','3 格'],0,[
 '整圈有 60 格，十分之一圈是 6 格。0.3 小时占三份，走 18 格。','30 分钟是半圈，等于 0.5 小时。0.3 小时还不到半圈。','0.3 表示把一整圈平分成十份，取其中三份。每份有几格？'],
 '把一分钟一格换成五分钟一格','每个大格 5 分钟，一圈共 12 个大格。25 分钟刚好占 5 个大格。','2 ＋ 5/12 ＝ 29/12 小时'),
 12:item('数字卡配对','多一对，乘积变不变？',.815,'每对的积是 −1。三对变成四对，全部相乘得多少？',['−1','−4','1'],2,[
 '三对相乘才是 −1，再添一对，相当于再乘一次 −1。','把 4 个 −1 加起来才是 −4。看看卡片之间写的是加号还是乘号。','两个 −1 的积是 1。四个能两两配完，积还是 1。'],
 '回到八个负一','原题里一个 0.125 和一个 −8 配成 −1。八对能凑出四个正一。','8 个 −1 相乘 ＝ 1'),
 15:item('小蚂蚁回家','两段距离能互相抵消吗？',.747,'两只蚂蚁离家的距离加起来是 0。可能是什么情况？',['一只离家 1 步，另一只已经到家','两只都到家了','两只各离家 1 步，方向相反'],1,[
 '1 步加 0 步还是 1 步。还有一只没到家。','距离都不能小于 0。只要还有一只没到家，总距离就大于 0。','方向可以相反。离家 1 步的距离总是 1，两个 1 相加会得到 2。'],
 '把到家换成绝对值为零','两项各是 0，所以 x−1＝0，y＋3＝0。把算出的数放回去验一遍。','y − x − 1/2 ＝ −9/2'),
 16:item('冬天的温度计','零下几度更暖和？',.438,'从 −5 ℃ 升到 −2 ℃，在数轴上怎么走？',['向右 3 格','向左 3 格','向右 7 格'],0,[
 '往右依次经过 −4、−3，到达 −2。走了 3 格，数变大。','再向左会越来越冷。朝着 0 应该往哪边走？','气温还没有到 0。先数数从 −5 到 −2 经过了几个间隔。'],
 '比较两个负数','−4 又 2/3 比 −4 又 3/4 更靠近 0，前者在右边。注意绝对值外还有负号。','−4 又 2/3 ＞ −|−4 又 3/4|'),
 21:item('会移动的小小的 2','负号跟着平方了吗？',.614,'把 (−3)² 写成相乘的样子，应该选哪一行？',['−(3 × 3)','(−3) × 3','(−3) × (−3)'],2,[
 '这个写法是 −3²。现在指数写在右括号外面，要把整个括号复制两遍。','平方的两个因数要完全相同。第二个 3 前面还差什么？','把整个 (−3) 连写两次，再用乘号连起来，负数乘负数得正数。'],
 '再看原题的指数位置','括号里写的是 −4²，指数紧跟着 4。先算 4 的平方，再取相反数。','−4² ＝ −16　而　(−4)² ＝ 16'),
 25:item('收盘价停在哪天','哪一天的数据还用不上？',.537,'如果只问周三收盘价，应该先遮住哪一天？',['周一','周四','周三'],1,[
 '周一的价格是计算的起点，遮住它就不知道从多少开始加减。','算到周三收盘，周三的变化已经发生，周四的还没有。','收盘指这一天结束时。当天的变化也要算。'],
 '算到原卷的周四','算到周二是 22 元。后面两天涨了 4.5 元又跌 2.5 元，合起来增加 2 元。','周四收盘　22 ＋ 2 ＝ 24 元'),
 27:item('三个 2 排排站','连除先算哪一边？',.46,'三个 2 从左到右连除，左边先算完得到 1，接着算什么？',['1 ÷ 2','2 ÷ 1','1 × 2'],0,[
 '算过的两个数换成 1，后面的除号和 2 原样留下。','应该是 1 在前。只有先算右边两个 2，才会剩下 2÷1。','先算完一次除法，后面的运算符号没有改变。'],
 '只看原题给的连除规则','四个负三，三个除号。每次拿刚刚的结果除以下一个数。原卷模糊上标仍需核对。','1 ÷ (−3) ÷ (−3) ＝ 1/9')
 };
})();

function storyA(i,t,back=false){
 const dk='#17463f',te='#008375',orange='#ed942d',glow='#ffce6b',ice='#d8f3e8',red='#b45023',light='#fffdf6',sand='#ffe6bc',sh='#eedfc4',ink='#294840',blue='#4976a6';
 const clamp=a=>Math.max(0,Math.min(1,a)),u=(a,b)=>clamp((t-a)/(b-a)),e=(a,b)=>{let v=u(a,b);return v*v*(3-2*v)},mix=(a,b,x)=>a+(b-a)*x;
 const loop=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
 const group=(x,y,b,s=1,angle=0,o=1)=>o<=.0001?'':`<g transform="translate(${x},${y}) rotate(${angle}) scale(${s})" opacity="${o}">${b}</g>`;
 const fade=(a,b)=>a<=0?'':a>=1?b:`<g opacity="${a}">${b}</g>`,rise=(a,b)=>group(0,10*(1-a),b,1,0,a);
 const path=(d,f='none',c=dk,w=3,dash='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash||'none'}"/>`;
 const L=(x,y,a,b,c=dk,w=3,d='')=>path(`M${x} ${y}L${a} ${b}`,'none',c,w,d);
 const R=(x,y,w,h,f,c='none',r=8,sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="${sw}" rx="${r}"/>`;
 const D=(x,y,r,f,c='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
 const T=(x,y,label,size=24,c=dk,weight=650)=>sheetMath.svg(x,y,label,c,size,weight);
 const pill=(x,y,label,width=164,f=ice,c=dk,sz=21)=>R(x-width/2,y-21,width,42,f,'none',14)+T(x,y+sz*.35,label,sz,c);
 const spark=(x,y,s,c=orange)=>group(x,y,path('M0 -13 Q1 -2 11 0 Q1 2 0 13 Q-1 2 -11 0 Q-1 -2 0 -13Z',c,'none'),s);
 const check=(x,y)=>D(x,y,16,te)+path(`M${x-7} ${y}l5 5 10-11`,'none','white',3);
 let out='';
 if(i===17&&!back){
  const a=e(.192,.36),b=e(.385,.535),c=e(.865,.974),n=1+(a>.97)+(b>.97)+(c>.97);
  const table=(x,k,rot)=>group(x,161,
    R(-69,-54,138,137,'#eadcc7','none',13)+R(-70,-60,140,134,'#b87833',dk,9)+R(-70,-68,140,132,k===3?'#f9bb57':'#ffdd93',dk,9)+
    L(-57,-59,57,-59,'#fff1c6',4)+L(-60,-23,60,-23,'#e9ac61',2)+L(-60,22,60,22,'#e9ac61',2)+
    path('M-35-40q15-6 29 0t42 0M-44 39h24m38 7q11-6 25-4','none','#e9b66e',2)+
    [-54,54].map(X=>[-51,49].map(Y=>D(X,Y,3,'#985c2f')).join('')).join('')+D(0,0,26,'#fff3ce',dk)+T(0,10,k+1,30),1,rot);
  out+=pill(380,43,'拼成一排',150)+spark(260,44,.77)+spark(500,44,.77);
  [1,a,b,c].forEach((q,k)=>{
   const x=163+140*k+(k===1?36*(1-a):k===2?74*(1-b):k===3?76*(1-c):0),alpha=k===3?e(.733,.79):1;
   out+=fade(alpha,table(x,k,k===0?0:(k===2?3:-3)*(1-q)));
   if(k>0){
    let X=93+140*k;
    out+=rise(clamp((q-.75)*4),L(X,99,X,219,te,8)+L(X,101,X,218,'#bbf2cf',2,'5 6')+D(X,232,15,te)+T(X,239,k,19,'white'));
   }
  });
  out+=pill(251,303,n===4?'4 张方桌':t>.765?'4 张方桌':n===1?'先摆 1 张':'已连 '+n+' 张',186,ice,dk,24)+T(380,312,'→',30)+pill(512,303,t>.765&&c<.96?'拼几次？':'拼了 '+(n-1)+' 次',200,sand,red,24)
 }
 if(i===17&&back){
  const q=e(.69,.82),p=e(.78,.973);
  out+=pill(380,47,'第一格已经摆好了',254)+spark(218,47,.78)+spark(542,47,.78);
  const match=(x,y,X,Y,col)=>L(x+1,y+4,X+1,Y+4,sh,11)+L(x,y,X,Y,col,10)+D(X,Y,5.5,col===te?'#13594b':'#bc5d26');
  out+=match(80,117,80,183,te);
  for(let k=0;k<8;k++){
   const x=80+k*75,col=k===0?te:orange,b=k?clamp(q*7-k+1):1;
   out+=group(0,(1-b)*-28,match(x+6,111,x+69,111,col)+match(x+6,189,x+69,189,col)+match(x+75,117,x+75,183,col)+T(x+37,160,k?'＋3':'4',k?22:27,k?red:te),1,0,b)
  }
  out+=rise(1-e(.67,.716),T(380,256,t<.608?'只摆 1 格，添过几次？':'只摆 1 格，添过 0 次',26)+rise(e(.603,.635),T(380,303,'4 ＋ 3 × 0 ＝ 4',31,te)));
  out+=rise(e(.769,.821),path('M157 212v12h523v-12','none',orange,3)+T(420,255,'后面 7 格，每格只添 3 根',22,red));
  out+=rise(p,T(380,309,'4 ＋ 3 × (8 − 1) ＝ 25',30,te))
 }
 if(i===18){
  const tree=(x,c)=>group(x,0,
   R(-8,102,16,85,'#b47942',dk,5)+path('M0 141L-22 119M0 121L19 108','none',dk,4)+
   path('M-29 126C-62 126-63 94-45 82C-54 64-33 48-21 51C-12 20 28 22 29 54Q56 52 51 82C72 95 61 127 30 126Q0 143-29 126Z',c,dk,3)+
   path('M-39 91q0-11 12-11M-14 63q4-12 15-12','none','#ddf4b1',5)+D(20,94,6,'#f7db65')+D(-20,110,5,'#ffdb83')+D(9,73,6,'#ffda65'));
  const actor=x=>group(x,178, R(-17,-33,13,24,orange,dk,4)+path('M-8-8L-11 3M7-8L9 3','none',dk,7)+R(-11,-36,23,31,'#ffbb51',dk,7)+D(0,-52,19,'#ffe0b8',dk,2.5)+D(7,-53,2.2,dk)+path('M-20-53Q-18-83 6-72Q16-70 19-60L26-58Q12-53-5-61L-9-53Z',te,dk,2.5)+path('M4-44q5 3 8-1','none',dk,1.7));
  const left=back?155:178,right=back?605:622,unit=back?90:74,x=back?left+270*e(.514,.623)-360*e(.70,.765)+90*e(.853,.93):400-296*e(.456,.61),outside=x<left-.01;
  out+=path('M34 189Q76 166 150 180T310 177T548 182T726 177V194H34Z','#cde9bd','none')+tree(left,'#6cc495')+tree(right,'#97cf6a');
  out+=L(44,190,716,190,dk,3);
  for(let k=-1;k<=(back?6:7);k++){
    const X=left+k*unit;
    out+=L(X,189,X,198,dk,2);
    if(back)out+=T(X,223,String(k-4).replace('-','−'),18,dk)
  }
  out+=actor(x)+D(x,190,6,red)+pill(388,53,back?'−4 到 1，相距 5 格':'两棵树相距 6 米',238,ice,dk,22);
  const y=back?243:222,go=back?1:e(.144,.308),go2=back?e(.168,.37):e(.239,.404);
  out+=L(x,199,x,y+32,'#91a7a0',1.5,'4 5');
  if(Math.abs(x-left)>2)out+=L(x,y,x+(left-x)*go,y,orange,10);
  out+=L(x,y+32,x+(right-x)*go2,y+32,te,10);
  if(outside)out+=fade(back?e(.755,.78)*(1-e(.833,.858)):e(.71,.85),R(x-9,y-13,left-x+18,58,'none',red,9,2)+T(273,back?266:228,'这段走了两遍',20,red));
  if(back&&t>.91)out+=fade(e(.91,.978),L(left,190,right,190,te,6)+D(left,190,9,te)+D(right,190,9,te));
  const result=back?(t<.3?'放在左端，左边有 0 格':t<.516?'0 ＋ 5 ＝ 5':t<.623?'两段正好拼成 5 格':t<.70?'3 ＋ 2 ＝ 5':t<.765?'越过端点，要多走':t<.854?'1 ＋ 6 ＝ 7':t<.93?'回到左端':'整段都行，含两端'):(t<.46?'3 ＋ 3 ＝ 6 米':t<.776?'？ ＋ ？ ＝ ？':'1 ＋ 7 ＝ 8 米');
  out+=pill(380,314,result,340,ice,dk,25)
 }
 if(i===24){
  const p=back?e(.34,.51):e(.647,.776),H=back?6:8,X=(back?2:3)+p,Y=276-X*216/H;
  const b=back?6:8,moving=p>0&&p<1,oldY=276-(back?2:3)*216/H;
  out+=R(59,60,432,216,'#fff',dk,0)+path(`M59 60H275L491 ${Y}V276Z`,'#98d8bf',dk,2.6)+path(`M275 60H491V${Y}Z`,sand,dk,2.6);
  if(p>0){
   out+=path(`M275 60L491 ${Y}V${oldY}Z`,'#27aa83',te,2);
   out+=L(275,60,491,oldY,'#105647',2.4,'5 6');
   out+=rise(back?e(.625,.68):e(.90,.97),R(558,266,21,21,'#27aa83','none',4)+T(662,284,back?'多出的 3':'新增的阴影',21,dk))
  }
  out+=T(167,46,b,21)+T(383,46,b,21)+T(210,114,'阴影',22,te);
  out+=L(491,60,491,Y,orange,7)+L(491,Y,491,276,te,7)+D(491,Y,9,'#fff',te,4);
  const top=(!back&&t<.34)?'？':H-X;
  if(!moving)out+=T(522,(60+Y)/2+8,top,22,red)+T(522,(276+Y)/2+8,X,22,te);
  out+=T(632,79,'整条边长 '+H,21)+pill(635,139,moving?'上段变短':'上段 '+top,151,sand,red,23)+pill(635,210,moving?'下段变长':'下段 '+X,151,ice,te,23);
  const msg=back?(t<.51?'上段 ＝ 6 − 下段':t<.78?'空白少了 6 × 1 ÷ 2 ＝ 3':'空白少 3，阴影就多 3'):(t<.34?'下段是 3，上段有多长？':t<.647?'8 − 3 ＝ 5':t<.9?'分点上移，阴影怎么变？':'上段变短，阴影变大');
  out+=T(367,327,msg,26,dk)
 }
 if(i===26){
  const h=back?5:3,travel=back?(t<.55?5*e(.035,.22)-10*e(.22,.54):-5+5*e(.583,.806)):3*e(.045,.158)-3*e(.16,.34),x0=back?380:143,scale=back?55:147,x=x0+scale*travel;
  const tot=Math.round(back?t<.22?travel:t<.55?10-travel:20+travel:t<.158?travel:6-travel);
  out+=R(x0-42,101,84,60,sand,dk,6)+path(`M${x0-56} 103l56-49 56 49Z`,'#f19161',dk,3)+R(x0-9,125,18,36,te,dk,3)+D(x0,86,8,light,dk)+T(x0,39,back?'出发点 C':'家',21);

  out+=L(61,178,699,178,dk)+path('M687 171L699 178L687 185','none',dk,3);
  const foot=(x,y,col,angle)=>group(x,y,R(-6,-6,15,12,col,'none',6)+R(-12,-6,5,12,col,'none',3),1,angle);
  for(let k=back?-5:0;k<=h;k++)out+=L(x0+k*scale,174,x0+k*scale,185,dk,2)+T(x0+k*scale,209,String(k).replace('-','−'),20);
  out+=pill(back?129:643,54,'东 →',100,ice,te,21);
  for(let k=0;k<Math.max(tot,0);k++){
   let dir=k<h||back&&k>=15,mid=k<h?k+.5:back&&k>=15?-5+k-15+.5:h-(k-h)-.5;
   out+=foot(x0+scale*mid,dir?229:254,dir?te:orange,dir?0:180)
  }
  out+=L(x,164,x,178,red,4)+D(x,160,10,orange,dk,3);
  if(back)out+=pill(619,63,'位置　'+String(Math.round(travel)).replace('-','−'),190,ice,te,23)+pill(380,307,'累计路程　'+tot+' 千米',301,sand,red,24);else out+=pill(209,307,'位置　'+String(Math.round(travel)).replace('-','−'),218,ice,te,24)+pill(532,307,'路程　'+(!back&&t>.33&&t<.61?'？':tot)+(back?' 千米':' 步'),272,sand,red,24);
 }
 if(i===6){
  const n=back?6:5,missing=back?2:1,a=back?e(.51,.645):e(.41,.57);
  const bus=(X,k)=>group(X,0,R(-111,227,222,15,sh,'none',10)+[-67,67].map(x=>D(x,212,24,dk)+D(x,212,11,'#d7e3dd')).join('')+
   R(-107,84,214,123,k===2?glow:'#8dd7b8',dk,18)+R(-99,95,198,78,light,dk,12,2.5)+L(-101,183,101,183,dk,2)+
   R(-105,191,27,9,'#ee7244',dk,4,2)+R(81,191,23,9,light,dk,4,2)+T(0,60,'第 '+(k+1)+(back?' 组':' 辆'),22,dk)+
   loop(n,j=>{let x=(j-(n-1)/2)*(back?32:38),empty=k===2&&j>=n-missing;
    let person=D(x,124,12,'#ffdcaf',dk,2)+path(`M${x-12} 123q1-23 21-9l4 9-11-5-5 4Z`,dk,dk,1)+D(x-4,125,1.3,dk)+D(x+4,125,1.3,dk)+R(x-13,139,26,26,j%2?blue:te,dk,8,2);
    return empty?R(x-14,104,28,60,'#ffedd0',red,8,2)+T(x,144,'＋',24,red)+fade(a*.47,person):person;
   })+T(0,273,k<2?n+' 人':a>.95?(n-missing)+' 人 ＋ '+missing+' 空位':(n-missing)+' 人',21,k<2?dk:red));

  out+=bus(136,0)+bus(380,1)+bus(624,2);
  out+=T(380,327,a<.95?'空位也在最后一'+(back?'组':'辆车')+'里':back?'(16 ＋ 2) ÷ 6 ＝ 3 组':'(14 ＋ 1) ÷ 5 ＝ 3 辆',28)
 }
 return out
}


// Timed to gapvoice/g*.mp3. All primitives are local, seekable and stateless.
function storyB(i,t){
 const ink='#17463f',jade='#008375',leaf='#53ba95',mint='#d9f3e6',cream='#fffdf6',orange='#ed942d',peach='#ffe3b1',rust='#af4d22',dust='#e6dac4',blue='#4673a4',slate='#4d7068',gold='#ffc55c',tea='#914428';
 t=Math.max(0,Math.min(1,Number(t)||0)); i=Number(i);
 const ease=(a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)};
 const lin=(a,b,u)=>a+(b-a)*u, pulse=(a,b)=>Math.sin(ease(a,b)*Math.PI);
 const list=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
 const g=(x,y,s,body,angle=0,o=1)=>o<=0||!s?'':`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})" opacity="${o}">${body}</g>`;
 const fade=(u,body)=>u<=0?'':u>=1?body:`<g opacity="${u}">${body}</g>`;
 const rise=(u,body,dy=12)=>u<=0?'':g(0,dy*(1-u),1,body,0,u);
 const style=(f,c,w)=>`fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
 const box=(x,y,w,h,r,f,c='none',sw=2.4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${style(f,c,sw)}/>`;
 const oval=(x,y,a,b,f,c='none',sw=2.4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${style(f,c,sw)}/>`;
 const dot=(x,y,a,f,c='none',sw=2.4)=>oval(x,y,a,a,f,c,sw);
 const path=(d,f='none',c=ink,sw=2.5,dash='')=>`<path d="${d}" ${style(f,c,sw)} ${dash?'stroke-dasharray="'+dash+'"':''}/>`;
 const line=(x,y,a,b,c=ink,sw=2.5,dash='')=>path(`M${x} ${y}L${a} ${b}`,'none',c,sw,dash);
 const txt=(x,y,v,z=27,c=ink,weight=650,align='middle')=>sheetMath.svg(x,y,v,c,z,weight,align);
 const tag=(x,y,v,w,f=mint,c=ink,z=21)=>box(x-w/2,y-19,w,38,14,f)+txt(x,y+z*.35,v,z,c);
 const star=(x,y,r,c=orange)=>g(x,y,r/10,path('M0 -11Q1 -1 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11Z',c,c,1.4));
 const sky=(x,y,u=1)=>g(x,y,u,path('M-35 8C-52 8 -48 -13 -31 -12C-28 -31 3 -39 13 -15C22 -20 36 -13 34 -4C52 -6 52 8 38 8Z','#fff', 'none'));
 const arrow=(x,y,w,u,c=ink)=>u<.01?'':g(x,y,u,line(0,0,w,0,c,4)+path(`M${w-10} -9L${w} 0L${w-10} 9`,'none',c,4));
 const half=(x,y,s,c=ink)=>g(x,y,s,txt(0,-5,'1',27,c)+line(-12,0,12,0,c,2)+txt(0,25,'2',27,c));
 const palette=[orange,jade,'#ef7960','#6199c2','#b383c1','#94c15d'];
 let out='';
 if(i===1){
  const pen=(x,y,s,rot,c)=>g(x,y,s,
    path('M-10 59L0 87L10 59Z','#ffddab',ink,2.2)+path('M-3 78L0 87L3 78Z',ink,ink,1)+box(-10,-75,20,145,3,c,ink,2.5)+box(-7,-55,4,114,2,'#fff8d7')+box(-10,-84,20,22,5,'#fda08a',ink,2.2)+box(-11,-67,22,15,2,'#d5ede5',ink,2.3)+line(-6,-60,6,-60,ink,1.5),rot);
  const learn=ease(.27,.357),more=ease(.378,.42),total=ease(.434,.5),equ=ease(.566,.658),show=ease(.69,.79),verdict=ease(.842,.949);
  out=oval(362,219,307,20,'#f1e7d0')+path('M65 215H695M100 225H180M537 225H644','none','#d7c7aa',2.5);
  out+=g(218,0,1,
    box(-120,67+50*show,240,143-50*show,15,jade,ink,3)+box(-110,78+42*show,220,103-34*show,8,ink)+
    fade(show,list(6,k=>pen(-87+35*k,136-37*show+5*(k%2),.77,180,palette[k])))+
    box(-120,85+38*show,240,127-38*show,14,'#62c9ac',ink,3)+path(`M-110 ${93+38*show}H110`,'none','#b4f1d7',4)+
    box(-121,54+57*show,242,35-20*show,11,'#0d9785',ink,3)+line(-106,62+57*show,107,62+57*show,'#7fe5be',4)+
    box(-71,116+24*show,142,65-7*show,12,cream,ink,2.2)+star(-90,148+18*show,9,cream)+star(90,148+18*show,9,cream)+
    fade(1-learn,txt(0,158,'一盒笔',25))+fade(learn,txt(0,163+19*show,'x',43,jade,750))
   );
  out+=txt(390,149,'＋',42,jade)+pen(456,130-11*pulse(.133,.197),.96,13,orange)+pen(505,130-11*pulse(.159,.225),.96,13,blue);
  out+=star(559,71,9+3*pulse(.14,.21),gold)+star(82,104,6,leaf);
  out+=rise(learn,txt(222,291,'x',45,jade))+rise(more,txt(264,291,'＋',33)+txt(306,291,'2',40,rust));
  out+=fade(total,path('M180 304Q180 314 192 314H247Q260 314 265 324Q270 314 282 314H325Q336 314 336 304','none',jade,3)+tag(121,295,'代数式',104));
  out+=rise(equ,txt(362,291,'＝',38)+txt(413,291,'8',40,jade)+txt(578,149,'＝',41)+g(659,131,.78,list(8,k=>pen(-57+(k%4)*38,-42+84*Math.floor(k/4),.425,8,palette[k%6]))));
  out+=rise(verdict,arrow(463,275,64,1,orange)+tag(604,274,'等式',115,peach,tea,25));
 }
 if(i===10){
  function dial(x,m,f,c,focus,sub){
   const angle=6*m*f, angleRad=angle*Math.PI/180;
   const hand=(l,a,w,fill)=>g(0,0,1,box(-w/2,-l,w,l+12,w/2,fill),a);
   const arc=(a,b,r)=>path(`M${Math.sin(a)*r} ${-Math.cos(a)*r}A${r} ${r} 0 0 1 ${Math.sin(b)*r} ${-Math.cos(b)*r}`,'none',orange,4,'6 7');
   return g(x,138,1,oval(2,103,97,8,dust)+dot(0,4,103,c,ink,3)+dot(0,-1,103,cream,ink,3)+dot(0,-1,95,'#fff',c,2)+
    fade(.23,path(`M0 0L0 -91 A91 91 0 0 1 ${Math.sin(angleRad)*91} ${-Math.cos(angleRad)*91} Z`,c,'none'))+
    list(60,k=>g(0,0,1,line(0,-90,0,k%5?-86:-80,k%5?'#688780':ink,k%5?1.5:3),6*k))+
    [12,3,6,9].map((v,k)=>txt(65*Math.sin(k*Math.PI/2),7-65*Math.cos(k*Math.PI/2),v,21,ink)).join('')+
    fade(sub,arc(108*Math.PI/180,Math.PI,108))+
    hand(43,.5*m*f,8,ink)+hand(76,angle,6,c)+dot(0,0,8,ink)+dot(0,0,3.3,'#fff')+
    fade(focus,tag(0,-31,m+' 分',84,c,cream,20)),0,.62+.38*f);
  }
  const a=ease(.041,.241),b=ease(.514,.689),cmp=ease(.799,.874);
  out=dial(193,30,a,jade,ease(.421,.471),0)+dial(567,18,b,'#d97232',ease(.677,.75),cmp);
  const calc=(x,n,txtn,c,u1,u2,u3)=>rise(u1,txt(x-92,295,n,31,c))+rise(u2,txt(x-18,295,'× 60',28))+rise(u3,txt(x+41,295,'=',26)+txt(x+102,295,txtn,27,c));
  out+=calc(193,'0.5','30 分',jade,ease(.231,.31),ease(.367,.4),ease(.417,.47));
  out+=calc(567,'0.3','18 分',rust,ease(.509,.595),ease(.62,.66),ease(.68,.748));
  out+=tag(380,117,'半小时',110,mint,jade,23)+rise(cmp,txt(380,187,'≠',49,tea)+tag(380,237,'差 12 分',112,peach,tea,20));
  out+=star(56,78,8,leaf)+star(706,217,10,gold);
 }
 if(i===12){
  const pair=ease(.264,.418),more=ease(.708,.789),ends=ease(.852,.921);
  const xs=k=>lin(153+k*227,110+k*180,more);
  const tile=(u,x,y,neg,angle)=>g(x,y,u,box(-33,-37,66,80,11,dust)+box(-33,-40,66,80,11,neg?peach:mint,ink,2.5)+
       path('M-23 -33H21','none',cream,3)+(neg?txt(-17,7,'−',25,rust)+half(8,-1,1,rust):txt(0,14,'2',44,jade)),angle);
  out+=fade(1-ease(.233,.29),txt(380,64,'把这些数全部相乘',24,slate)+list(5,k=>txt(154+113*k,177,'×',30,ink)));
  out+=list(4,k=>{
   const u=k===3?more:pair, col=xs(k),v=k===3?more:ease(.452+k*.028,.506+k*.028),sum=k===3?ends:ease(.561,.627);
   let s=fade(u,box(col-84,39,168,130,22,k===3?'#fff1d6':'#f3f4e9')+txt(col,113,'×',25));
   if(k===3)s+=tile(more,col-47,104,false,0)+tile(more,col+47,104,true,0);
   else{
    const q=ease(.26+k*.019,.382+k*.023),r=ease(.295+k*.014,.4+k*.018);
    s+=tile(1+.1*pulse(.012+k*.02,.073+k*.02),lin(98+113*k,col-47,q),lin(165,104,q)-44*Math.sin(Math.PI*q),false,lin(-4+3*k,0,q));
    s+=tile(1+.1*pulse(.085+k*.02,.155+k*.02),lin(437+113*k,col+47,r),lin(165,104,r)+62*Math.sin(Math.PI*r),true,lin(4-3*k,0,r));
   }
   s+=rise(v,path(`M${col-52} 157Q${col} 164 ${col} 185Q${col} 164 ${col+52} 157`,'none',slate,2.6)+tag(col,211,'−1',88,k===3?peach:mint,k===3?rust:jade,27));
   if(k>0)s+=fade(sum,txt((col+xs(k-1))/2,220,'×',27,slate));
   return s
  });
  const ans=(c,x,text)=>box(x-114,265,228,59,17,c)+txt(x,305,text,29,cream);
  out+=rise(ease(.58,.651),ans('#086b62',lin(380,211,more),'3 对相乘  →  −1'));
  out+=fade(more,arrow(351,295,59,1,orange));
  out+=rise(ends,ans('#ac5522',553,'4 对相乘  →  ＋1')+star(687,267,9)+star(703,291,6,leaf));
 }


 if(i===15){
  const q=ease(.392,.52),home=ease(.803,.935),m=home*150-150;
  const ant=(x,y,dir,prog)=>g(x,y,1,`<g transform="scale(${dir},1)">`+
   list(3,k=>path(`M${k*10-24} -8L${k*10-33} 4L${k*10-35+3*Math.sin(prog*15+k)} 15`,'none',ink,3))+
   oval(-30,-12,16,13,'#c4733e',ink)+dot(-9,-12,9,orange,ink)+dot(11,-21,18,'#fe9961',ink)+dot(19,-22,2.7,ink)+path('M17 -13q6 2 8-3M6 -38l-4-11M15 -38l5-12','none',ink,2)+dot(1,-50,3,ink)+dot(21,-51,3,ink)+'</g>');
  out=path('M28 199 Q180 169 284 196T488 191T732 193V226H28Z','#c9e8bf','none')+line(52,206,708,206,ink,3)+box(316,100,128,103,7,peach,ink,3)+path('M295 107L382 46L465 107Z','#ec8661',ink,3)+box(352,136,57,65,8,jade,ink,3)+dot(393,169,4,cream)+txt(381,95,'家',21,cream);
  out+=ant(344+m,182,1,home)+ant(416-m,182,-1,home)+line(344+m,229,344,229,orange,7)+line(416-m,229,416,229,jade,7);
  out+=fade(1-home,tag(190,76,'离家 1 步',138,peach,rust)+tag(570,76,q>.5?'负 1 步？':'离家几步？',160,mint,jade));
  out+=txt(380,304,t<.42?'两段距离加起来是 0':t<.79?'走错方向，距离会变成负数吗？':'都到家了　0 ＋ 0 ＝ 0',27)
 }
 if(i===16){
  const f=ease(.263,.403),z=ease(.625,.807);
  out=box(42,32,676,166,21,'#e4f2f6')+sky(245,86,.85)+sky(600,104)+
   path('M43 178L161 102L255 157L362 98L475 166L580 144L719 182V198H43Z','#a8c9ce','none')+path('M125 126L161 102L193 121L174 120L162 136L145 121Z','#fff','none')+
   g(493,108-25*f,1,dot(0,0,27,gold,'#c6752a',3)+list(8,k=>g(0,0,1,line(36,0,46,0,orange,4),45*k)))+
   box(86,53,27,117,13,cream,ink,3)+dot(99,166,20,cream,ink,3)+dot(99,166,13,'#e86347')+box(93,124-42*f,12,49+42*f,6,'#e86347')+
   tag(240,84,f>.94?'中午 −2 ℃':'早上 −5 ℃',171,cream,ink,23)+line(74,246,698,246,ink,3)+path('M687 238L699 246L687 254','none',ink,3)+
   list(8,k=>line(108+78*k,238,108+78*k,252)+txt(108+78*k,276,String(k-6).replace('-','−'),19));
  out+=line(186,242,186+234*z,242,orange,6)+dot(186+234*z,242,10,jade,ink)+rise(ease(.825,.93),txt(380,324,'往右走，数变大　−5 ＜ −2',25));
 }
 if(i===21){
  const r=ease(.403,.55);
  out=box(48,50,664,111,21,mint,ink,2)+box(48,200,664,111,21,'#ffedd2',ink,2);
  out+=txt(141,118,'−3²',44)+line(132,134,158,134,jade,5)+txt(140,83,'',20);
  out+=rise(ease(.12,.23),txt(371,117,'−(3 × 3)',40,jade)+txt(255,118,'＝',28));
  out+=rise(ease(.301,.38),txt(543,119,'＝',29)+txt(625,118,'−9',39,ink));
  out+=txt(143,271,'(−3)²',40)+line(94,286,171,286,orange,5);
  out+=rise(r,txt(380,270,'(−3) × (−3)',36,rust)+txt(255,270,'＝',28));
  out+=rise(ease(.729,.803),txt(543,270,'＝',29)+txt(625,270,'9',40,ink));
  out+=tag(380,36,'平方的是 3',177,cream,ink,22)+tag(380,188,'平方的是 −3',177,cream,ink,22)
 }
 if(i===25){
  const days=['周一','周二','周三','周四'],prices=['10 元','＋2 元','−1 元','＋3 元'];
  out=oval(379,226,303,15,dust)+list(4,k=>{
   let x=130+k*167,v=k===3?ease(.52,.632):0;
   return g(x,131,1,box(-68,-70,136,153,12,cream,ink)+path('M-67 -28V-58Q-67 -69-55 -69H55Q67-69 67-58V-28Z',k==2?orange:jade,'none')+
   txt(0,-40,days[k],23,cream)+[-37,37].map(xx=>box(xx-4,-81,8,23,4,slate,ink,1.5)).join('')+
   rise(ease(.008+k*.092,.117+k*.084),txt(0,42,prices[k],28,k==2?rust:ink))+
   rise(v,box(-69,-24,138,108,9,'#d8e2e0',slate)+txt(0,35,'先遮住',22,slate)))
  });
  out+=rise(ease(.41,.512),path('M63 233v9h468v-9','none',orange,4));
  out+=txt(380,306,t<.62?'算到周三，哪一天暂时用不到？':t<.751?'10 ＋ 2 − 1 ＝ ？':'10 ＋ 2 − 1 ＝ 11 元',30)
 }
 if(i===27){
  const a=ease(.285,.444),b=ease(.5,.646);
  out=tag(380,50,'从左到右，依次相除',280,mint,ink,23)+list(3,k=>box(125+210*k,94,90,83,16,k<2?mint:peach,ink)+txt(170+210*k,150,'2',43)+ (k<2?txt(275+210*k,148,'÷',36):''));
  out+=path('M125 188v13h300v-13','none',jade,4)+rise(a,txt(275,270,'1',45,jade))+rise(ease(.427,.501),txt(380,270,'÷',38)+txt(465,270,'2',45,rust))+rise(b,txt(542,270,'＝',34)+half(602,256,1.4,ink))+star(97,139,9,orange)
 }
 return out
}


const storyDrill = {
  1:{
    title:'给卡片分家',
    stem:'桌上有三张卡片，分别写着 7、3x、x＋1＝5。再放一张。每张都看整个写法。',
    a:{q:'新卡片写着 8−3。现在有几张卡片写的是代数式？',ans:'3',unit:'张',
      tip:'把能表示一个数或一个数量的卡片放在一边。',why:'7、3x、8−3 都表示一个量。x＋1＝5 整体是等式，所以共 3 张。',
      wrong:{'1':'没有字母的数和算式也可以表示一个量。','2':'单独的 7 和算式 8−3 都能表示一个量。再看看 3x。','4':'有一张卡片在说两个量相等。'}},
    b:{q:'新卡片写着 8−3＝5。现在有几张卡片写的是代数式？',ans:'2',unit:'张',
      tip:'读完整张新卡片。它在表示一个量，还是在说明两个量的关系？',why:'8−3＝5 和 x＋1＝5 都是等式。余下 7、3x 是代数式，共 2 张。',
      wrong:{'1':'单独一个数也可以是代数式。','3':'即使算得对，8−3＝5 整体仍然包含一个等号。','4':'注意两张卡片上都有等号。'}} ,
    change:'新卡片只添了“＝5”。左边的算式没变，整张卡片却成了等式。',
    ask:'如果把 8−3＝5 的左边和等号擦掉，只留 5，这张卡片该放在哪一类？'
  },
  6:{
    title:'给彩笔装袋',
    stem:'有 35 支彩笔，每袋装满是 10 支。只数装了彩笔的袋子。',
    a:{q:'彩笔全装进袋里，只有最后一袋差 5 支装满。用了几袋？',ans:'4',unit:'袋',
      tip:'最后一袋虽然没装满，里面有彩笔吗？',why:'补上 5 个空位，一共能装 35＋5＝40 支。40÷10＝4 袋。',
      wrong:{'3':'只数满袋会漏掉已经装了彩笔的最后一袋。','3.5':'半袋彩笔也要用一个袋子。','40':'算出总容量后，还要看每袋有几个位置。'}},
    b:{q:'装过的袋子全满，还有 5 支留在桌上。用了几袋？',ans:'3',unit:'袋',
      tip:'先分清桌上的彩笔和袋里的彩笔。',why:'桌上的 5 支还没装袋。袋里共有 35−5＝30 支，所以用了 30÷10＝3 袋。',
      wrong:{'4':'桌上的 5 支没有占用袋子。','3.5':'袋里装的是全部 35 支吗？','30':'这是已装袋的支数。还要换算成袋数。'}},
    change:'同样是 5 支，甲说袋里有空位，要补足容量。乙说桌上有剩余，要先扣掉没装的。',
    ask:'你能把这两种装法画出来，圈出每道题里的“5”在哪里吗？'
  },
  10:{
    title:'排练用了多久',
    stem:'舞蹈队用两种写法记录排练时长。请都换成分钟。',
    a:{q:'记录为 1 小时 45 分。合多少分钟？',ans:'105',unit:'分钟',
      tip:'把整小时换成分钟，后面写的已经是分钟。',why:'1 小时是 60 分钟，再加 45 分钟。60＋45＝105 分钟。',
      wrong:{'87':'45 后面标着“分”，它本身就是分钟数。','145':'1 小时有 60 分钟。','45':'还要把前面的 1 小时算进去。'}},
    b:{q:'记录为 1.45 小时。合多少分钟？',ans:'87',unit:'分钟',
      tip:'小数点后面的部分也用小时作单位。',why:'0.45 小时是 0.45×60＝27 分钟。加上整小时，60＋27＝87 分钟。',
      wrong:{'105':'0.45 小时还不到半小时，能有 45 分钟吗？','27':'小数部分换好了，前面还有整整 1 小时。','145':'这里一整份是 60 分钟，要用 1.45 乘每份的分钟数。'}},
    change:'甲的 45 是分钟，乙的 0.45 是一小时的百分之四十五。只有单位相同才能直接相加。',
    ask:'不笔算，怎样用“半小时”判断这两次排练哪次超过了 90 分钟？'
  },
  12:{
    title:'翻一张数字牌',
    stem:'桌上摆着 4 张写有 0.2 的牌，再放 4 张整数牌。求 8 张牌上所有数的乘积。',
    a:{q:'整数牌上全是 −10，乘积是多少？',ans:'16',unit:'',
      tip:'让每张 0.2 都和一张整数牌搭档。',why:'每对的积是 0.2×(−10)＝−2。四对相乘，(−2)×(−2)×(−2)×(−2)＝16。',
      wrong:{'-16':'数数负数有几个，能否两个一组配完？','-2':'这是一对的积，还有另外三对。','1':'0.2 的倒数是 5，再检查每一对的积。','8':'四个相同的积还要连乘，不能相加。'}},
    b:{q:'整数牌上有 3 个 −10 和 1 个 10，乘积是多少？',ans:'-16',unit:'',
      tip:'把不同的那张单独放一边，再检查有几对的积是负数。',why:'三对的积各为 −2，另一对的积是 2。前两对相乘得 4，后两对相乘得 −4，总积为 −16。',
      wrong:{'16':'总牌数是偶数，负数的个数也一定是偶数吗？','-8':'三对负数算完后，别漏掉那一对正数。','0':'正负数可以相加抵消，这里做的是连乘。'}},
    change:'只把一张牌从 −10 翻成 10。每对乘积的大小没变，负因数却少了一个，总积的符号就变了。',
    ask:'再把一张 −10 翻成 10，你能不重算就说出结果的符号吗？'
  },
  15:{
    title:'两个棋子离目标多远',
    stem:'数轴上，红棋的目标是 3，蓝棋的目标是 −2。两枚棋子都只能停在整数点。任一枚棋子换了位置就算另一种摆法。',
    a:{q:'两枚棋子到各自目标的距离之和为 0。有几种摆法？',ans:'1',unit:'种',
      tip:'一枚棋子离目标还有一步时，另一枚能把这一步抵消吗？',why:'距离都不小于 0。和为 0 时红棋只能在 3，蓝棋只能在 −2，所以只有 1 种。',
      wrong:{'0':'两枚棋子都到达自己的目标时，算不算一种摆法？','2':'两枚棋子同时放好才算一种摆法。'}},
    b:{q:'两枚棋子到各自目标的距离之和为 1。有几种摆法？',ans:'4',unit:'种',
      tip:'先选哪枚棋子离目标一格，再看这一格可以往哪个方向走。',why:'红棋在 3 时，蓝棋可在 −3 或 −1。蓝棋在 −2 时，红棋可在 2 或 4。共 2＋2＝4 种。',
      wrong:{'1':'那一步既可能是红棋离开目标，也可能是蓝棋离开目标。','2':'离一个目标一格，左边和右边都可以。两种颜色分别试过了吗？','0':'只移动一枚棋子一格，另一枚留在目标上，检查总距离。'}},
    change:'距离和从 0 变成 1。和为 0 时两枚都要到位。和为 1 时，恰有一枚偏离一格，方向还要分左右。',
    ask:'两枚棋子各偏离一格，方向相反，距离和能等于 0 吗？为什么？'
  },
  16:{
    title:'选出更大的数',
    stem:'左边固定写着 −2.5。右边是一张带绝对值号的卡片。每次只写两个数中较大的那个数。',
    a:{q:'右边写着 −|−2.8|，较大的数是多少？',ans:'-2.5',unit:'',
      tip:'先算竖线内的绝对值，再看外面的符号。',why:'右边是 −2.8。两个数都在 0 左边，−2.5 离 0 更近，所以较大。',
      wrong:{'-2.8':'把两个负数都放到数轴上，哪一个更靠右？','2.8':'竖线外还有一个负号。','2.5':'左边没有绝对值号，要保留它的负号。'}},
    b:{q:'右边写着 |−2.8|，较大的数是多少？',ans:'2.8',unit:'',
      tip:'这次谁在 0 的左边，谁在 0 的右边？',why:'右边是 −2.8 到 0 的距离，等于 2.8。正数比负数大，所以选 2.8。',
      wrong:{'-2.5':'这次右边的绝对值号外面没有负号。','-2.8':'绝对值表示距离，距离能小于 0 吗？','2.5':'只有右边的数用竖线括起来了。'}},
    change:'去掉绝对值号外的负号，右边从 −2.8 跳到 2.8。甲比较两个负数，乙直接比较正数和负数。',
    ask:'把右边写成 −|2.8|，结果更像甲还是乙？你是怎么判断的？'
  },
  17:{
    title:'布置照片墙',
    stem:'把 6 张宽 9 厘米的照片从左到右排成一行，边缘平行。从第一张左边量到最后一张右边。',
    a:{q:'相邻两张之间都留 2 厘米空隙。全长多少厘米？',ans:'64',unit:'厘米',
      tip:'先画三张，数数中间有几处空隙。',why:'照片共宽 6×9＝54 厘米。中间只有 6−1＝5 处空隙，全长 54＋5×2＝64 厘米。',
      wrong:{'66':'最后一张照片的右边没有空隙。','54':'还没有把中间的空隙算进去。','44':'相邻照片隔开了，排成的一行会更长还是更短？'}},
    b:{q:'相邻两张都重叠 2 厘米。全长多少厘米？',ans:'44',unit:'厘米',
      tip:'试着盖住下一张照片的左边，看看它实际让整行增加了多少。',why:'6 张照片有 5 处重叠。每处重复量了 2 厘米，应扣一次。54−5×2＝44 厘米。',
      wrong:{'42':'第一张左边没有被盖住。要扣的是相邻照片的接缝数。','64':'重叠部分在照片宽度之和里算了两遍。','54':'重叠的部分只能量一次。'}},
    change:'6 张照片始终只有 5 处接缝。留空要加宽度，重叠要扣掉重复量到的宽度。',
    ask:'若总共只有一张照片，哪一部分必须变成 0？把 6 换成 n 试着讲一讲。'
  },
  18:{
    title:'找快递柜的位置',
    stem:'一条笔直的路向两边延伸。两户人家相距 6 米。快递柜看作路上的一个点，可以放在任一位置。',
    a:{q:'快递柜到两户的距离之和要等于 4 米。有几个位置可选？',ans:'0',unit:'个',
      tip:'沿直路从第一户走到快递柜，再到第二户，最短要走多远？',why:'放在两户之间或端点上，两段路刚好拼成 6 米。放在外面只会更长，所以找不到和为 4 米的位置。',
      wrong:{'2':'往外移动会使总距离变长，能把 6 米缩短到 4 米吗？','1':'即使放在正中间，到两户各走 3 米，合起来是多少？','4':'这里数的是可放置的点，要先判断 4 米能否达到。'}},
    b:{q:'快递柜到两户的距离之和要等于 8 米。有几个位置可选？',ans:'2',unit:'个',
      tip:'比两户间距多出的部分，是哪一小段来回走了两次？两侧都试一试。',why:'多出 8−6＝2 米，所以要越过一户 2÷2＝1 米。两端外侧各有一个位置，距离分别是 1 米和 7 米，共 2 个。',
      wrong:{'1':'1 米是越过端点的距离。另一端外面有没有同样的摆法？','0':'把柜子放到一户的外侧试试，路就比直达更长了。','8':'这里要数位置，距离的和已经给出。'}},
    change:'两户的间距没变。要求的总距离比 6 米短时无解，比 6 米长时两边各有一个位置。',
    ask:'如果把总距离改成恰好 6 米，除了正中间，还能把柜子放在哪里？'
  },
 21:{
   title:'只挪一个小小的 2',stem:'两张计算卡上的数字和符号完全一样。按顺序计算，别把平方的范围看漏了。',
   a:{q:'第一张是 18＋(−5²)÷5，得多少？',ans:'13',unit:'',tip:'指数在右括号里面，先把 5 的平方写成两个 5 相乘。',why:'−5²＝−25，除以 5 得 −5。18 加上 −5，结果为 13。',wrong:{'23':'你的平方把负号也算进去了。看清楚小小的 2 在括号的哪一侧。','-7':'还有除以 5。先做完除法，再和 18 合起来。'}},
   b:{q:'第二张是 18＋(−5)²÷5，得多少？',ans:'23',unit:'',tip:'现在整个括号都要自乘。',why:'(−5)²＝(−5)×(−5)＝25。25÷5＝5，再加 18 得 23。',wrong:{'13':'这次指数在右括号外。写两个带括号的 −5 相乘，看看符号。','43':'25 还要再除以 5 才能与 18 相加。'}},
   change:'指数从括号里挪到括号外，底数从 5 变成 −5。前一张给 18 减了 5，后一张加了 5。',ask:'把两个平方都改成立方，算出的结果还会不同吗？'},
 24:{
   title:'给三角旗涂色',stem:'旗子是底长 10 厘米、高 8 厘米的直角三角形。在高上标一个点，连接这个点和底边另一端。给靠底边的小三角形涂色。',
   a:{q:'标记点到底边的距离为 3 厘米。涂色面积是多少？',ans:'15',unit:'平方厘米',tip:'涂色部分用整条底边。标记点离这条底边有多高？',why:'给出的 3 厘米正好是涂色部分的高。10×3÷2＝15 平方厘米。',wrong:{'25':'这次 3 是从底边向上量的。','30':'这是同底同高的长方形面积，还需要取一半。'}},
   b:{q:'标记点到高的顶端的距离为 3 厘米。涂色面积是多少？',ans:'25',unit:'平方厘米',tip:'把整条高画出来，先标出上面的 3 厘米。',why:'上面长 3 厘米，下面长 8−3＝5 厘米。涂色面积为 10×5÷2＝25 平方厘米。',wrong:{'15':'这次 3 厘米在上面，涂色部分的高是下面那段。','50':'高找对了，三角形要取底乘高的一半。'}},
   change:'标记点从哪头量，决定了能不能直接用 3。涂色部分的高要从底边一直量到标记点。',ask:'把两次的涂色面积加起来，为什么刚好是整面旗子的面积？'},
 25:{
   title:'早上、晚上差在哪儿',stem:'糖果罐周一早上有 40 颗糖。周一到周四，每天下午的糖果数量依次变化 ＋6、−3、＋8、−2。其他时间没有变化。',
   a:{q:'周三早上，罐里有几颗糖？',ans:'43',unit:'颗',tip:'到了周三早上，周三下午发生了吗？',why:'周三早上只经历了周一和周二的变化，40＋6−3＝43 颗。',wrong:{'51':'周三下午加的 8 颗，早上还没有放进去。','49':'从第一天逐项数，停在周三早上。','3':'这是总变化，还要从 40 颗开始算。'}},
   b:{q:'周三晚上，罐里有几颗糖？',ans:'51',unit:'颗',tip:'在早上的数量上加上当天的变化。',why:'周三下午多了 8 颗。43＋8＝51 颗。周四的变化不算。',wrong:{'43':'周三的变化已经发生了。','49':'最后的 −2 是哪一天发生的？'}},
   change:'同样是周三，早上还没增加 8 颗，晚上已经增加了。题目问哪个时刻，就累加到哪个时刻。',ask:'周四早上的糖果数量和哪一次一样？为什么？'},
 26:{
   title:'两条送书路线',stem:'从图书馆沿着笔直的街道出发，先向东走 7 米，再走 4 米，最后沿直路回图书馆。求每次走的总路程。',
   a:{q:'第二段继续向东走 4 米。走完全程共多少米？',ans:'22',unit:'米',tip:'两段同向，第二段结束时离图书馆多远？',why:'两段向东共走 11 米。还要往回走 11 米，路程共 22 米。',wrong:{'11':'只算到了转身时。回去还要走多远？','0':'回到图书馆时位置回到 0，路程可不会清零。'}},
   b:{q:'第二段改向西走 4 米。走完全程共多少米？',ans:'14',unit:'米',tip:'往西走了 4 米，是否已经在往图书馆方向走了？',why:'第二段结束时在图书馆东边 7−4＝3 米，回程还要 3 米。总路程 7＋4＋3＝14 米。',wrong:{'22':'第二段已经在往回走了 4 米。重新算算最后一段。','11':'前两段都算了，还要走多远才回到图书馆？','3':'这是离图书馆的距离。把每段脚印都数进去。'}},
   change:'第二段的长度没变，方向却变了。两次走完前两段都走了 11 米，最后离图书馆的距离分别是 11 米和 3 米。',ask:'如果只问走完前两段时的路程，两次还会有区别吗？'},
 27:{
   title:'括号改变了什么',stem:'只看下面给出的算式。用普通的除法计算，结果可以写成分数。',
   a:{q:'没有括号时，6÷6÷6 等于几？',ans:'1/6',unit:'',tip:'同一级的运算，先从最左边开始。',why:'先算 6÷6＝1，然后用 1 除以 6，得到 1/6。',wrong:{'6':'你先算了右边的两个数。这里没有括号。','1':'算完第一步，还要再除一次。'}},
   b:{q:'添一对括号，6÷(6÷6) 等于几？',ans:'6',unit:'',tip:'先算括号里，它是整个式子的除数。',why:'先算右边的 6÷6＝1，左边的 6 除以 1，得 6。',wrong:{'1/6':'这次应该从括号里面先算。','1':'括号内的结果要作除数，左边还有一个 6。'}},
   change:'同样三个 6、两个除号，括号决定哪两个先算。读新规则时，先弄清楚计算顺序。',ask:'按照这次月考题给的连除规则，应该照哪张卡片的顺序算？'}
};

const scListen={
 1:'能把单独的 5 放进代数式这一类，并说明它表示一个数。再问 5＝5 整体算哪类，听听孩子有没有看等号。',
 6:'能画出甲的第 4 袋里有 5 支笔、空 5 个位置，乙的 5 支在袋外。先说清位置，再说为什么一个加、一个减。',
 10:'能把半小时当作尺子。45 分钟比 30 分钟长，0.45 小时比 0.5 小时短，只有第一种超过 90 分钟。',
 12:'能说出再翻一张就只剩两个负因数，两个负数相乘为正。能数清负因数，比只说“偶数就是正”更准确。',
 15:'能分清方向和距离。往左一格和往右一格都离家一格，距离相加是 2。可以请孩子画出两支箭头。',
 16:'能把 −|2.8| 读成“先取距离，再取相反数”，得到 −2.8，和甲相同。听听孩子能不能指出哪个负号在竖线外。',
 17:'只有一张时没有接缝。能指着每两张之间说出有 n−1 处，留缝加上 2(n−1)，重叠减去 2(n−1)。先让孩子摆三本书也行。',
 18:'能举出一个非中点的位置，进一步说出两户之间的每一点都可以，包括两户所在的点。可以追问靠着一户时，0＋6 算不算。',
 21:'两个式子都得到 −7。先听孩子展开 −5³ 和 (−5)³，前者先算 125 再取相反数，后者是三个 −5 相乘，结果都是 −125。',
 24:'两次都用同一条长为 10 的底，高分别为 3 和 5，合起来是 8。两块涂色在图上有重叠，面积和相等靠的是同底、高相加。',
 25:'周四早上和周三晚上一样，都是 51 颗。能说明周四的变化发生在下午，早上还没有发生。',
 26:'都是 11 米。听孩子分别指出脚走过的两段，再问停在哪里。方向影响位置，已经走过的路程不会减少。',
 27:'按甲的顺序从左往右算。能把前三个数的连除写成 (6÷6)÷6，保留最后一个除号。只按题内规则交流。'
};
function scLens(i,k){if(handTopics[i])return hpMini(i,k);
 const cfg=({
 17:['拖一拖，让照片一张张排好','照片张数',1,6,3,k==='a'?'留缝':'重叠'],
 18:['左右移快递柜，看两段路怎样变','快递柜的位置',-2,8,3,'快递柜'],
 24:['拖动标记点，找涂色三角形的高','题目给出的长度',1,7,2,k==='a'?'从底边量':'从顶端量']
 })[i];
 if(!cfg)return '';
 return `<div class="sc-lens"><div><b>${cfg[0]}</b><span>${cfg[5]}</span></div><div class="sc-demo"></div><input aria-label="${cfg[1]}" type="range" min="${cfg[2]}" max="${cfg[3]}" value="${cfg[4]}"><output aria-live="polite"></output></div>`
}
function scWireLens(host,i,k){if(handTopics[i])return hpWire(host,i,k);
 const lens=host.querySelector('.sc-lens');if(!lens)return;
 const range=lens.querySelector('input'),a=k==='a',ink='#164c44',green='#007e6b',orange='#b65117';
 const line=(x,y,x2,y2,c=ink,w=2)=>`<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const text=(x,y,t,c=ink,s=16)=>sheetMath.svg(x,y,t,c,s);
 const dot=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 range.oninput=()=>{
  const v=+range.value;let body='',output='';
  if(i===17){
   const dx=a?77:49,x0=233-((v-1)*dx+63)/2;
   for(let n=0;n<v;n++){
    const x=x0+n*dx;
    body+=`<rect x="${x}" y="25" width="63" height="68" rx="4" stroke="${ink}" stroke-width="2" fill="#fff"/><rect x="${x+5}" y="30" width="53" height="43" rx="2" fill="#d3efe6"/>`+dot(x+43,40,'#ffbc61',6)+`<path d="M${x+5} 73l16-29 14 17 9-8 14 20Z" fill="#71bb9e"/>`+text(x+31,89,n+1,ink,14);
    if(n>0){
     let mid=x+(a?-7:7);
     body+=`<rect x="${mid-7}" y="25" width="14" height="68" fill="#f9b04e" opacity=".68"/>`+line(mid,95,mid,101,orange)+text(mid,118,'2',orange);
    }
   }
   output=`${v} 张照片，${v-1} 处${a?'空隙':'重叠'}。橙色每处 2 厘米。`
  }else if(i===18){
   const x=n=>233+(n-3)*41,p=x(v),l=Math.abs(v),r=Math.abs(6-v);
   body=line(24,57,442,57);
   for(let j=-2;j<=8;j++)body+=line(x(j),52,x(j),62);
   body+=text(x(0),20,'甲家')+text(x(6),20,'乙家')+dot(x(0),57,orange)+dot(x(6),57,green)+line(p,47,p,108,'#9eafa8',1)+`<rect x="${p-12}" y="26" width="24" height="24" rx="3" fill="#ffcc79" stroke="${ink}" stroke-width="2"/>`+text(p,44,'柜',ink,14);
   body+=line(p,77,x(0),77,orange,6)+line(p,98,x(6),98,green,6)+text(233,124,'两户相距 6 米');
   output=`到甲家 ${l} 米，到乙家 ${r} 米，合起来 ${l+r} 米。`
  }else{
   const h=a?v:8-v,y=113-h*12,mark=a?113:17;
   body=`<path d="M172 17V113H292Z" fill="#ffe8bf" stroke="${ink}" stroke-width="2"/><path d="M172 ${y}V113H292Z" fill="#9cddc6" stroke="${ink}" stroke-width="2"/>`+line(154,y,154,mark,orange,4)+line(148,y,160,y,orange)+line(148,mark,160,mark,orange)+dot(172,y,green)+text(99,(y+mark)/2+5,'量了 '+v,orange)+text(232,131,'底 10')+text(371,58,'整条高 8')+text(371,89,'涂色的高 '+h,green);
   output=`从${a?'底边往上':'顶端往下'}量 ${v} 厘米，涂色的高是 ${h} 厘米。`
  }
  lens.querySelector('.sc-demo').innerHTML=`<svg viewBox="0 0 466 136" aria-hidden="true">${body}</svg>`;
  range.setAttribute('aria-valuetext',output);sheetMath.put(lens.querySelector('output'),output);
 };
 range.oninput()
}

function storyShape(i,t,stage=0){
 if([6,17,18,24,26].includes(i))return storyA(i,t,stage===1);
 if(!stage)return storyB(i,t);
 const e=(a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),v=(u,s)=>`<g opacity="${u}">${s}</g>`,txt=(x,y,a,n=25,c='#17463f')=>T(x,y,a,c,n,650);
 const mix=(k,u)=>`<g transform="translate(32,12) scale(1.45)">${board(i,k,u).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;
 switch(i){
  case 1:return t<.27?mix(0,e(0,.21)):t<.53?mix(2,e(.23,.49)):mix(3,e(.53,.83));
  case 10:return t<scClips.t10[1][2][0]?mix(2,e(.02,.46)):mix(3,e(scClips.t10[1][2][0],.97));
  case 12:{
   if(t<.36)return mix(2,e(.02,.31));
   if(t<.76)return mix(3,e(.36,.655));
   return txt(380,60,'拿走一张，剩下 7 个负一',26)+Array.from({length:8},(_,k)=>{
    const x=48+86*k,loss=k===7?e(.77,.88):0;
    return v(1-loss,`<rect x="${x}" y="${98-55*loss}" width="62" height="76" stroke="#17463f" fill="${k===6?'#ffe3b1':'#daf4e6'}" stroke-width="2.5" rx="10"/>`+txt(x+31,146-55*loss,'−1',26))
   }).join('')+[0,1,2].map(k=>v(e(.82,.91),`<path d="M${57+172*k} 190v12h127v-12" fill="none" stroke="#008375" stroke-width="4"/>`+txt(120+k*172,245,'1',31))).join('')+v(e(.91,.98),txt(380,311,'3 个正一，再乘 1 个负一，积为 −1',26))
  }
  case 15:return t<.32?mix(1,e(0,.29)):mix(2,e(.32,.864));
  case 16:{
   const marks=scClips.t16[1].map(v=>v[0]),k=t<marks[1]?0:t<marks[3]?1:t<marks[4]?2:3;
   return mix(k,k===0?e(0,marks[1]):k===1?e(marks[2]-.11,marks[3]):k===2?e(marks[3],marks[4]):e(marks[4],.99))
  }
  case 21:{
    const x=e(.673,.78);
    return txt(380,59,'看小小的 2，跟在哪儿？',24)+
    txt(105,152,'(−4²)',42)+txt(105,268,'(−4)²',42)+
    `<rect x="${98-38*x}" y="${111+114*x}" width="${26+52*x}" height="51" fill="#f3ad3335" stroke="#df7d23" stroke-width="3" rx="7"/>`+
    v(e(.3,.48),txt(364,151,'＝ −(4 × 4)',35)+txt(615,151,'＝ −16',35,'#ac4826'))+
    v(e(.74,.94),txt(364,269,'＝ (−4) × (−4)',35)+txt(615,269,'＝ 16',35,'#007665'))
  }
  case 25:{
    let a=[.12,.24,.37,.54,.68],values=['20','24','22','26.5','24'],week=['上周五','周一','周二','周三','周四'],delta=['','＋4','−2','＋4.5','−2.5'];
    return txt(380,51,'跟着价格走，周四就停下',26)+a.map((u,k)=>{const x=54+k*134,y=241-(Number(values[k])-20)*15,p=e(u,u+.09);
    return txt(x+55,290,week[k],21)+v(k?e(u-.07,u):1,txt(x+55,96,delta[k],23,delta[k][0]==='−'?'#b45023':'#008375'))+
     v(p,`<rect x="${x}" y="${y-29}" width="110" height="58" fill="${k===4?'#ffe3b1':'#d8f3e8'}" rx="14" stroke="#17463f" stroke-width="2"/>`+txt(x+55,y+8,values[k]+' 元',22))
    }).join('')+v(e(.74,.85),txt(380,335,'＋4.5 再减 2.5，合起来是 ＋2 元',23,'#007665'))
  }
  case 27:{
    const [,,a,b,c]=scClips.t27[1].map(v=>v[0]);
    return t<a?mix(0,e(0,a)):t<b?mix(1,e(a,b)):t<c?mix(2,e(b,c)):mix(3,e(c,.98));
  }
 }
 return ''
}
function storyFrame(i,t,stage=0){return `<svg class="sc-frame" viewBox="0 0 760 360" role="img" aria-label="${stage?storyGuide[i].title:storyGuide[i].scene}">${storyShape(i,Math.min(1,Math.max(0,t)),stage)}</svg>`}
function storyPreview(i){
 const c=storyGuide[i];
 return `<a href="#story/${i}" class="sc-mini"><span>${storyFrame(i,({17:.545,18:.408,6:.23,24:.357,26:.34})[i]??.16)}</span><span><small>动画课堂 ${ico('next')}</small><b>${c.head}</b></span></a>${handTopics[i]?`<a class="hp-entry" href="#story/${i}/3">${ico('hand')}动手验证 · ${handTopics[i].title} ${ico('next')}</a>`:''}`
}

const handTimings={"1":[24.387,[[0,"在文具店，一支笔卖三元。价签上只写一个三，也表示一个数。"],[0.2405,"再买一本本子，价钱还不知道。用一个字母代替它，就能写出总价。"],[0.4988,"要是收银员告诉你，一共八元。添上等号，这句话就说了两边一样多。"],[0.7703,"用手挡住等号和右边的八。剩下的部分，又只表示一个数量了。"]]],"6":[21.274,[[0,"十六个小朋友来坐船，每条船最多坐六个人。先坐满两条船。"],[0.2449,"还有四个小朋友，也得有船坐呀。第三条船上，就空了两个座位。"],[0.5206,"怎么让每条船都能按六个座位来算呢？把那两个空位也数进去。"],[0.7895,"十六加二，数的是座位。十八除以六，才是船的条数。"]]],"10":[23.834,[[0,"跑步机上写着零点四小时。分针要走四十分钟吗？"],[0.1913,"一小时有六十分钟。把这一圈分成十份，每一份就是六分钟。"],[0.464,"零点四小时占了四份。分针走四个六，正好二十四分钟。"],[0.6822,"再让分针走到四十分钟。你看，已经过了半圈，零点四小时还不到半圈呢。"]]],"12":[29.354,[[0,"想象你手里有一支小箭头，开始指向右边。每乘一次负一，就掉一次头。"],[0.273,"转一次，箭头朝左，结果变成了负一。再转一次，又回到正一。"],[0.5212,"原题里，八分之一和负八相乘，正好是负一。八对就要转八次。"],[0.7638,"两次一组，刚好转完四组。箭头回到右边，所以最后的结果是一。"]]],"15":[25.354,[[0,"红棋在目标左边一格，蓝棋在目标右边一格。它们走的方向正好相反。"],[0.2621,"可离目标的距离，都是一格。合起来是两格，怎么会是零呢？"],[0.5,"让红棋先到家。蓝棋还差一步，两段距离加起来就还有一。"],[0.7174,"只有蓝棋也到家，总距离才是零。所以原题里的两项，必须各自等于零。"]]],"16":[23.432,[[0,"潜水员在水面下四米。咱们把水面记作零，他的位置就是负四。"],[0.2488,"问他离水面多远，量出来是四米。绝对值说的就是这段距离。"],[0.4923,"如果竖线外面还有一个负号，四的相反数就是负四。"],[0.7,"再来一位潜水员，位置是负三。谁更靠近水面呢？负三在上面，所以负三更大。"]]],"21":[23.093,[[0,"把平方想成一台复印机。先框出要复印的部分，再把两份乘起来。"],[0.27324,"看上面，先算四的平方。前面还有一个负号，所以是负十六。"],[0.52915,"看下面，平方写在右括号外面，整个负四都要参与平方。"],[0.74783,"负四乘负四，等于正十六。你看，负号在不在框里，结果就不一样。"]]],"25":[26.714,[[0,"星期一早上，书架上有二十本书。周一放回四本，周二借走两本。"],[0.2718,"到了周二晚上，架子上有二十二本。周三又放回五本。"],[0.4694,"周四借走三本，晚上就剩二十四本。问到周四，咱们先停在这儿。"],[0.7401,"周五又借走三本。要是多算了这一天，回答的就变成周五的问题了。"]]],"26":[25.427,[[0,"沿着街道骑车。向东一公里，再往东四公里，现在离出发点五公里。"],[0.2539,"掉头向西骑十公里。前五公里回到原点，接着又往西骑了五公里。"],[0.5093,"停在西边五公里的地方，车轮已经跑了十五公里。回去还得再骑五公里。"],[0.7716,"回到原点，位置是零。里程表可没清零，一共骑了二十公里。"]]],"27":[22.234,[[0,"三杯果汁，平均分给三个人。你能分到几杯呢？"],[0.1818,"每人一杯。现在只拿你分到的这一杯，再平均倒进三个小杯里。"],[0.4325,"每个小杯装了原来一杯的三分之一。这就是三个三从左往右连除。"],[0.7001,"如果先算右边，三除以三变成一。三杯只分给一个人，结果当然就不同了。"]]]};
const handTopics={
1:{
 title:'文具店的价签',labels:['看单价','算总价','添上等号','遮住等号'],steps:[0,1,2,3],max:3,control:'价签变化',
 ask:'加上“＝8”，整张卡片还只是在表示总价吗？',try:'先点「添上等号」，再点「遮住等号」。读一读，哪一张能接在“我花了……”后面？',
 pit:'有字母的不一定是代数式。看到字母就选，会把整句等式也选进去。',why:'3 和 3＋x 都能表示一个量。3＋x＝8 在说“这个量正好等于 8”。判断时看整张卡，单独一个数也算代数式。',
 paper:'原卷问“不属于”。给 m＋n 和 n＋m 各盖一张小纸片，露出来的等号把两个量连成了等式。应选 C。',
 quiz:['图书角原有 a 本书，又买了 5 本。小夏写下 5、a、a＋5、a＋5＝30，又把最后一张改成 30。改完后，四张里有几张是代数式？','4','张',['只有含字母的才算。','每张都表示一个量，单独的数也算。','找不到运算符号的卡片要去掉。'],1,
 ['看看货架上的价签，只标一个数也能说出价格吗？','','单个数和单个字母都可以独立表示一个量。'],'把四张重新写一遍，注意最后一张已经改过了。','改完留下 5、a、a＋5、30。等号已经擦掉了，四张都能表示数量。']
},
6:{
 title:'游船还空几个座位？',labels:['先坐两条','再坐四人','数空位','数总座位'],steps:[0,1,2,3],max:3,control:'上船进度',
 ask:'小船没坐满，为什么反而要加上两个人的位置？',try:'先让四个小朋友坐进去，再把两处空位点亮。观察船有没有多出来。',
 pit:'题里的“少 2 人”说的是最后一组没坐满。把 2 从现有人数里减掉，会连已经坐好的人也减掉。',why:'要除以 6，每组得按 6 个位置来数。给空座放两只书包，就能数满 18 个位置。书包拿走，还是这 3 条船。',
 paper:'把 16 换回 m。m＋2 是所有组的总容量，再除以 6，答案选 A。反过来验，组数乘 6 再减 2 应回到 m。',
 quiz:['点心店每盒能装 8 块饼干。装了几盒，每盒都装满后，桌上还剩 3 块。原来有 35 块，用了几个盒子？','4','盒',['剩在桌上的 3 块不占盒子，先减掉。','只要看到“还剩”就把盒子补满。','先拿 35 除以 8，再减 3 盒。'],0,
 ['','题目只问已经装满的盒子，桌上的饼干还没放进去。','“3”的单位是块，把它直接当成盒数可以吗？'],'先圈出桌上的 3 块，盒子里有几块？','盒子里装了 35−3＝32 块，32÷8＝4 盒。空位要补，留在外面的实物要扣。']
},
10:{
 title:'跑步机上的小数',labels:['看显示屏','分成十份','跑了 0.4 小时','走到 40 分'],steps:[0,6,24,40],max:60,control:'分针走过的分钟数',
 ask:'0.4 小时里的 4，到底是几分钟？',try:'拖动分针下方的滑杆，分别停在 24 分、30 分和 40 分。哪一次刚好走了半圈？',
 pit:'小数点后写的是一小时的几份。直接把小数点当成时和分的分隔符，就会混淆 0.4 小时和 40 分钟。',why:'钟面的一圈有 60 小格。0.4 小时就是把 60 分成 10 份，取 4 份。反过来，把分钟换成小时，就看它占 60 的几分之几。',
 paper:'25 分钟占 25/60 小时。上下同除以 5，得 5/12。别丢掉前面的 2 小时，所以是 2 又 5/12 小时。',
 quiz:['小北练琴 1 小时 12 分，小禾练琴 1.2 小时。两人练琴的时间相差多少分钟？','0','分钟',['小数点后有一个 2，表示 2 分钟。','0.2 小时就是 20 分钟。','0.2 小时是 60 分钟的五分之一。'],2,
 ['2 是十分之几，不是钟面上走过的格数。','20 分钟占一小时的三分之一，和 0.2 一样吗？',''],'整小时相同，先比 12 分钟和 0.2 小时。','0.2×60＝12 分钟。两人都练了 72 分钟，所以相差 0 分钟。']
},
12:{
 title:'会掉头的小箭头',labels:['从正一出发','掉头两次','试试八次','两两配对'],steps:[0,2,8,8],max:9,control:'乘负一的次数',
 ask:'连乘八次，为什么最后回到正一？',try:'从 1 次拖到 2 次，再从 7 次拖到 8 次。每多一个负一，箭头怎样变？',
 pit:'看到一个负号就决定最后的符号，容易漏掉后面还有几个负因数。乘 −1 取相反数，每次都会掉头。',why:'正一乘负一变负一，负一再乘负一又回到正一。两个负号刚好抵成一个正号。注意数的是负因数，其他正因数也要参加乘法。',
 paper:'0.125＝1/8，和 −8 相乘是 −1。原题有 8 对，4 组都能配完。若只去掉一个 −8，就还剩一个 1/8 没配上。',
 quiz:['这回只拿走一个 0.125，留下七个 0.125 和八个 −8，全部相乘是多少？','8','',['配出七对，剩下的数肯定是 0.125。','七对各是 −1，还要再乘一个 −8。','七对的积算完就结束。'],1,
 ['哪种卡片有八张？配了七对以后，多出来的是哪种卡片？','','两种卡片的张数不一样，检查有什么没配上。'],'七对乘完只算了十四个数。第十五个数是什么？','七个 −1 的积是 −1。还剩一个 −8，(−1)×(−8)＝8。验一验，8 再乘回拿走的 0.125，刚好回到原题的 1。']
},
15:{
 title:'两个棋子各自回家',labels:['左右各一步','合起来看','红棋到家','蓝棋到家'],steps:[0,1,2,3],max:3,control:'棋子回家进度',
 ask:'方向相反，两段距离能抵消吗？',try:'先把红棋移到目标点，留蓝棋在外面。再把蓝棋也移回去，观察距离和什么时候为零。',
 pit:'“向左”和“向右”能写成相反数，但“还有多远”永远不会小于零。一项只要大于 0，另一项就没法抵消它。',why:'绝对值表示到零的距离。要让两个距离的和是零，每一个都要等于零。拆开求后，再把两个数放回去试。',
 paper:'x−1＝0 得 x＝1，y＋3＝0 得 y＝−3。求的是 y−x−1/2，从 −3 往左走 1，再往左走半格，得到 −9/2。',
 quiz:['两台小车的目标分别在 −2 和 4。位置为 a、b 时，|a＋2|＋|b−4|＝0。求 a−b。','-6','',['两个距离分别为零，a＝−2，b＝4。','距离和为零，所以 a、b 都是 0。','左边一格与右边一格能抵消。'],0,
 ['','在 0 处的小车真的已经到达自己的目标了吗？','把两段一格的距离用手指分别量出来。'],'将求出的 a、b 代回两条竖线里面。两项都变成 0 了吗？','两车各自到达目标，−2＋2 和 4−4 都为 0。a−b＝−2−4＝−6，减法要按题目给的顺序。']
},
16:{
 title:'潜水员离水面多远',labels:['看位置','量距离','添负号','比高度'],steps:[0,1,2,3],max:3,control:'潜水记录',
 ask:'竖线里的负号和外面的负号，有什么不同？',try:'在「量距离」和「添负号」之间来回切换。哪一步得到 4？哪一步回到 −4？',
 pit:'绝对值算完是 4，竖线外的负号还没用。它表示把刚算出的结果取相反数。',why:'先算里面，再看外面。比较两个负数时，在水下更靠近水面的那个位置更高，在数轴上也更靠右。',
 paper:'−|−4 又 3/4|＝−4 又 3/4。把 2/3 和 3/4 换成 8/12 和 9/12，−4又2/3 离 0 更近，填 ＞。',
 quiz:['水面记作 0 米。甲的位置是 −|−3.5| 米，乙是 −3.2 米，两人相距多少米？','0.3','米',['量距离就把甲的位置改成正 3.5 米。','分别到水面的距离要相加。','两人都在水下，较深的一段减去较浅的一段。'],2,
 ['甲的竖线外还有一个负号。','两人都在水面的同一边，画出重合的那一段。',''],'画出 −3.5 到 −3.2 中间的线段，数数有几个 0.1。','甲在 −3.5 米，乙在 −3.2 米。两人都在水下，3.5−3.2＝0.3 米。']
},
21:{
 title:'平方复印机',labels:['看原式','复印 4','复印负四','比一比'],steps:[0,1,2,3],max:3,control:'复印进度',
 ask:'同样一个小小的 2，为什么挪一下就变号了？',try:'点「复印 4」，看框里的数。再点「复印负四」，这次每一张上面都带负号吗？',
 pit:'看到一对括号，很容易把括号中的负号也平方。先找指数紧跟着谁，看看它在右括号里面还是外面。',why:'(−4²) 先复制 4，负号最后才用。写成 (−4)²，才把整个 −4 复制两遍。把平方展开相乘，就知道负号有几个。',
 paper:'原题前一小括号是 −1/6，乘 (−4²) 得 8/3。后半段 7/3÷(−7/2)＝−2/3。合起来是 2。别把平方看成复制整个括号。',
 quiz:['记分牌先显示 (−3)² 分，再加上 (−3²) 分。最后显示多少分？','0','分',['有括号，两次都把 −3 平方。','第一项是两个 −3 相乘，第二项是 3 平方后取相反数。','有负号，两项都算负数。'],1,
 ['第一项和第二项的小 2 在括号的同一侧吗？','','把第一项拆开，看有几个负因数。'],'分别在纸上把两次平方写成乘法。','第一项 (−3)×(−3)＝9，第二项 −(3×3)＝−9。9＋(−9)＝0。']
},
25:{
 title:'书架上的借还记录',labels:['周一到周二','周三放回','周四停下','再看周五'],steps:[2,3,4,5],max:5,control:'已过去的天数',
 ask:'每个数字都算进去了，为什么还会算错？',try:'把日期停在周四，记住书的数量。再往后推一天，哪一笔是刚刚才发生的？',
 pit:'表格写了五天，问题可能只问到第四天。先圈出题目问的时刻，后面的记录可以用纸遮住。',why:'先找到起点。加号是放回，减号是借走。收盘价就像每天关门时架子上的书，包含当天的变化。',
 paper:'原卷用 20＋4−2＋4.5−2.5 得周四 24 元。周五再减 3 得 21 元。下方还可以逐步核对买入和卖出的手续费。',
 quiz:['小卖部周一开门时有 30 瓶水。每天中午数量依次变化 ＋7、−5、＋4、−6。到周四开门时有几瓶？','36','瓶',['周四刚开门，周四中午的变化还没发生。','表上四个数都要算。','把变化加起来就得到库存。'],0,
 ['','周四开门和周四中午，哪个先发生？','变化量还要加到原来的库存上。'],'把时间停在周三关门时，原有的 30 瓶也要算。','周四中午的 −6 还没发生。30＋7−5＋4＝36 瓶。']
},
26:{
 title:'骑车与里程表',labels:['向东骑','掉头向西','停在 A 点','返回公司'],steps:[5,10,15,20],max:20,control:'累计路程（千米）',
 ask:'回到原点，里程表也会归零吗？',try:'把里程表拖到 0、10、20 千米。三次都在原点，车轮走过的路一样长吗？',
 pit:'带符号的数能告诉你位置。算路程时，每一段走过的路都要加，向西骑也消耗汽油。',why:'分成两行记。上面记位置，向东加、向西减。下面记车轮滚过多少千米，只要还在骑，数字就会增加。',
 paper:'D 在 1，B 在 5，A 在 −5。回程还要 5 千米，合计 20 千米。需要 20×0.04＝0.8 升，1 升够用。',
 quiz:['小车从起点向东开 6 米，又向西开 9 米，最后直线回到起点。每米耗电 2 格。全程耗电多少格？','36','格',['回到起点，用电就是 0。','先走了 15 米，直接乘 2。','向西走过了起点，最后还要补上回来的 3 米。'],2,
 ['位置相同，车轮一定没转过吗？','走完 9 米后，车停在起点上吗？',''],'先画出 6 和 −3 两个停车点，数清最后一段。','向西 9 米后在 −3，回去还走 3 米。总路程 6＋9＋3＝18 米，所以耗电 36 格。']
},
27:{
 title:'果汁怎么分',labels:['三杯果汁','分给三人','再分三份','先算右边'],steps:[0,1,2,3],max:3,control:'果汁分配步骤',
 ask:'三个 3 连除，为什么要先弄清楚分的是哪一份？',try:'先把你得到的一杯分成三份。再点「先算右边」，这次是拿三杯分给几个人？',
 pit:'如果把右边的两个 3 先约掉，相当于悄悄给后面添了括号。还要注意三个数之间只有两个除号。',why:'没有括号，连除从左往右。每一步分的都是刚得到的那一份。先算右边时，改的是分给几个人，所以结果会变。',
 paper:'只用题内给的规则。四个 −3 连除，先得 1，再得 −1/3，最后得 1/9。照片里部分上标不清，这里只练能核对的规则。',
 quiz:['4 升果汁平均分给 4 桌。每桌把自己的果汁再平均分给 4 人。每人分几升？','1/4','升',['先算 4÷4，得到人数 1，再用总量除以 1。','先求每桌的果汁，再把每桌的量除以 4。','桌数和人数相加，总量除以 8。'],1,
 ['每桌有 4 个人。一桌的份量算出来了吗？','','每桌都有 4 人，四桌一共有几人？'],'给每桌一个水壶。壶里有多少升？再把这壶分给 4 个人。','4÷4＝1，每桌有 1 升。1÷4＝1/4，每人分 1/4 升。可以用 16 人乘每份来核对。']
}
};

function handPose(i,f){
 const d=handTopics[i],c=handTimings[i][1];let j=Math.max(0,c.findLastIndex(a=>a[0]<=f));
 const ratio=Math.min(1,Math.max(0,(f-c[j][0])/((c[j+1]?.[0]||1)-c[j][0])));
 const ease=(a,b)=>{let v=Math.min(1,Math.max(0,(ratio-a)/(b-a)));return v*v*(3-2*v)};
 let v0=d.steps[j-1]||0,v=v0+(d.steps[j]-v0)*ease(j?0:.14,j?.35:.9);
 if(i===12)v=[0,ease(0,.24)+ease(.58,.86),2+6*ease(.46,.99),8][j];
 if(i===26)v=[ease(.05,.49)+4*ease(.51,.85),5+5*ease(.08,.57)+5*ease(.62,.99),15,15+5*ease(0,.25)][j];
 if(i===25)v=[ease(.36,.63)+ease(.65,.93),2+ease(.55,.89),3+ease(0,.35),4+ease(0,.31)][j];
 if(i===10)v=[0,6*ease(.41,.88),6+18*ease(.01,.59),24+16*ease(0,.4)][j];
 return [v,j]
}
function handArt(i,v,j,small=false){
 const dk='#143f3b',te='#007b6c',lt='#d6f2e6',sun='#f7b04e',pe='#ffebc9',rust='#a8441b',blue='#3771a1',milk='#fffef8',coral='#e77953';
 const N=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join(''),X=(x,y,s,z=25,c=dk,w=650)=>sheetMath.svg(x,y,s,c,z,w),
 R=(x,y,w,h,b,c='none',r=10,l=2.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${b}" stroke="${c}" stroke-width="${l}" rx="${r}"/>`,
 D=(x,y,r,b,c='none',l=2.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="${c}" stroke-width="${l}"/>`,
 P=(p,b='none',c=dk,l=3)=>`<path d="${p}" stroke="${c}" fill="${b}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`,
 L=(x,y,a,b,c=dk,l=3)=>P('M'+x+' '+y+'L'+a+' '+b,'none',c,l),
 G=(x,y,s,r=0,a=1,sz=1)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${sz})" opacity="${a}">${s}</g>`,
 pill=(x,y,t,w=165,b=lt,c=dk,z=22)=>R(x-w/2,y-23,w,46,b,'none',14)+X(x,y+z*.35,t,z,c),
 clamp=n=>Math.min(1,Math.max(0,n)),q=Math.round(v),a=clamp(v),b=clamp(v-1),c=clamp(v-2),m=n=>String(n).replace('-','−'),
 arrow=(x,y,len,color)=>P(`M${x} ${y}h${len}m-11 -9l11 9-11 9`,'none',color,4);
 let o='';
 if(i===1){
  const pen=G(130,115,R(-13,-69,26,121,sun,dk,3)+R(-13,-72,26,20,coral,dk,4)+P('M-13 52L0 80L13 52Z','#ffddad')+P('M-4 70l4 10 4-10Z',dk),19);
  o=R(48,190,662,14,'#e6d4af')+pen+pill(121,235,'3 元',105,pe,rust)+G(0,27*(1-a),R(231,56,116,131,'#8cd5b9',dk,7)+R(244,52,113,130,'#aff0d4',dk,7)+N(5,h=>L(235,68+24*h,252,68+24*h,dk,5))+R(265,85,76,41,milk)+X(303,114,'本子',21)+pill(296,235,'x 元',112),0,a);
  o+=G(0,0,R(446,45,241,130,milk,dk,14)+X(564,81,b-c>.47?'今天付了':'价钱',22)+X(563,141,b-c>.47?'8 元':a>.5?'(3＋x) 元':'3 元',34,te));
  o+=R(108,277,550,62,lt)+X(202,318,'3',34)+G(0,0,X(263,318,'＋ x',34),0,a)+G(0,0,X(355,318,'＝ 8',34,rust),0,b)+G(0,0,R(306,283,103,51,'#f8d494',rust,5)+X(358,315,'遮住',20,rust),0,c)+X(539,317,b-c>.48?'整句是等式':'表示一个量',24,te)
 }
 if(i===6){
  o=R(18,87,724,154,'#d9f3fa','none',48)+N(3,k=>{
   const boat=P('M-95-65H73L105 0 73 65H-95Q-108 0-95-65Z',k===2?'#ffc069':'#88d7be')+P('M-83-54H65L89 0 65 54H-83Z',milk,dk,2);
   return G(148+235*k,164,boat+N(6,n=>{
    const x=-57+n%3*51,y=n<3?-25:25,empty=k===2&&n>=4,t=k===2?clamp(a*5-n):1;
    return D(x,y,20,empty&&b>.45?pe:'#e4ede8',empty&&b>.45?rust:'#b0bfb8',2)+
     (empty?G(x,y,X(0,7,'空',18,rust),0,b):G(x,y-42*(1-t),D(0,0,18,'#ffdbac',dk,2)+P('M-17-4Q-12-28 9-15Q17-12 17-3L8-10Q0-2-17-4Z',dk,dk,2)+D(-6,0,2,dk)+D(6,0,2,dk)+P('M-4 8q4 3 8 0','none',dk,1.5),0,t))
   }))+pill(147+235*k,45,k<2?'6 人':b>.5?'4 人＋2 空位':a>.5?'4 人':'等上船',181,k===2?pe:lt,k===2?rust:dk);
  });
  o+=X(380,306,['先坐下 12 人，还有 4 人在岸上','坐了 16 人，用了几条船？','人和空位一起数　16 ＋ 2 ＝ 18','每条船有 6 个位置　18 ÷ 6 ＝ 3'][q],28)
 }
 if(i===10){
  const rad=v*Math.PI/30,h=127,p=(r,k)=>[Math.sin(k)*r,-Math.cos(k)*r],full=v>=59.999;
  o=G(212,176,D(0,3,148,'#e0dcc7')+D(0,0,142,milk,dk,4)+(full?D(0,0,h,lt):P(`M0 0V-127A127 127 0 ${v>30?1:0} 1 ${p(127,rad).join(' ')}Z`,lt,'none'))+
   N(60,k=>L(...p(130,k*Math.PI/30),...p(k%6===0?114:125,k*Math.PI/30),k%6===0?te:dk,k%6?1.4:4))+
   N(10,k=>G(0,0,L(0,-13,0,-112,'#92b6ac',1.4),36*k)+G(...p(93,k*Math.PI/5),X(0,7,k*6,19)))+
   G(0,0,P('M0 12V-116m-6 9 6-9 6 9','none',rust,6),v*6)+D(0,0,9,sun,dk));
  o+=R(410,36,295,124,dk)+X(557,77,'跑步机计时',21,lt)+X(557,134,'0.4 小时',40,milk)+pill(555,208,'走了 '+q+' 分钟',217,pe,rust,23)+X(555,274,q===0?'一圈有 60 分钟':q===6?'一份 ＝ 60 ÷ 10':q===24?'4 × 6 ＝ 24':q===40?'40 分钟 ＞ 半小时':q===30?'刚好半小时':q+' ÷ 60 小时',25)+X(555,314,q===0?'0.4 圈有多长？':q===24?'正好走了 0.4 圈':q<30?'还没到半圈':q===30?'0.5 小时':'已经过了半圈',21,te)
 }
 if(i===12){
  const n=Math.min(9,Math.max(0,q)),direction=n%2;
  o=pill(380,39,j===2?'0.125 × (−8) ＝ −1':j===3&&q===8?'8 次，刚好分成 4 组':'乘一次 −1，箭头就掉一次头',390)+L(115,162,645,162,'#83aba1',3)+D(380,162,7,dk)+
    G(380,162,P('M0 -10H147V-28L190 0L147 28V10H0Z',direction?sun:'#51c2a3',dk,3),v*180,1,1-.66*Math.abs(Math.sin(v*Math.PI)))+
    D(380,162,10,milk,dk,4)+X(83,171,'−1',28,rust)+X(677,171,'＋1',28,te)+
    N(9,k=>D(124+64*k,260,20,k<n?(k%2?lt:pe):'#f1f0e7')+X(124+64*k,267,k+1,19,k<n?dk:'#96a19e')+(k%2&&k<n&&(j!==2||q<8)?P(`M${35+64*k} 279v8h113v-8`,'none',te,3):''))+
    X(380,332,n?'掉头 '+n+' 次，'+(direction?'还剩一次，结果是 −1':'正好两两配完，结果是 1'):'从 1 开始，先不转',24)
 }

 if(i===15){
  const piece=(x,y,co,label)=>G(x,y,D(0,3,31,dk)+D(0,0,30,co,dk,2)+D(0,0,24,co,'#ffffffaa',2)+X(0,8,label,22,'white'));
  const red=252+122*b,blu=496-122*c;
  o=R(50,43,660,212,'#e6efdf',dk,21)+N(5,k=>L(130+122*k,48,130+122*k,250,'#afc9b6',1.5))+L(50,149,710,149,'#afc9b6',1.5)+
  R(332,46,84,206,'#ffe5ad','none',2)+X(374,32,'目标',22,rust)+D(374,96,32,milk,dk)+D(374,202,32,milk,dk)+
  L(red,96,374,96,coral,8)+L(blu,202,374,202,blue,8)+piece(red,96,coral,'红')+piece(blu,202,blue,'蓝')+
  pill(604,96,b>.95?'到家了':'还差 1 格',150,milk,rust)+pill(152,202,c>.95?'到家了':'还差 1 格',150,milk,blue)+
  X(380,315,['方向相反，距离也相反吗？','1 ＋ 1 ＝ 2 格','0 ＋ 1 ＝ 1 格','0 ＋ 0 ＝ 0 格'][q],28)
 }
 if(i===16){
  const diver=(x,y,col)=>G(x,y,R(-33,-2,48,24,col,dk,9)+R(-31,-15,37,13,sun,dk,6)+P('M-30 7l-30-8-18-10 1 16 38 8-28 8-9 11 43-4 19-9',col,dk,2)+D(19,0,20,'#f7cb9a',dk,3)+R(9,-10,32,14,'#b0e9ed',dk,6)+D(23,-3,2.3,dk)+D(39,16,6,milk,dk,2)+P('M40 15Q59 23 44-17','none',dk,4)+D(48,-30,4,milk,te,1)+D(56,-40,2,milk,te,1));
  o=R(47,48,380,271,'#c7e9ee','none',15)+P('M47 205Q131 173 218 199T427 178V306Q427 319 410 319H62Q47 319 47 306Z','#a5d9df','none')+L(115,48,427,48,te,4)+X(230,33,'水面',21,te)+L(120,48,120,298)+
   N(6,k=>L(114,48+k*50,127,48+k*50)+X(84,55+k*50,m(-k),20))+
   diver(245,248,sun)+G(0,26*(1-c),diver(325,198,te),0,c)+G(0,0,L(151,48,151,248,rust,4)+L(145,48,157,48,rust)+L(145,248,157,248,rust)+pill(199,149,'4 米',79,pe,rust,20),0,a)
   +pill(585,70,['水下的位置','离水面多远','取相反数','两人比高度'][q],218)+X(585,159,['−4','|−4| ＝ 4','−|−4| ＝ −4','−3 ＞ −4'][q],34)+
   X(585,234,['水面以下记作负','距离不能是负数','外面的负号还在','更高的位置更大'][q],23,te)+X(585,278,['位置能带负号','量的是这条线段','回到零的下方','负三更靠近零'][q],21)
 }
 if(i===21){
  const copy=(x,y,val,col)=>G(x,y,R(-45,-35,90,72,milk,dk,10)+R(-42,-31,84,63,col,'none',8)+X(0,12,val,34));
  const row=(y,neg,t)=>G(0,y,
    R(39,-61,682,122,neg?'#fff0d6':'#e6f4ea','none',19)+
    R(neg?68:110,-32,neg?98:27,64,neg?'#ffdb93':'#a2e2c1',neg?rust:te,5)+(neg?X(117,11,'(−4)',36)+X(174,-7,'2',22):X(88,11,'(−',34)+X(124,11,'4',36)+X(145,-7,'2',21)+X(163,11,')',35))+
    arrow(207,0,51,neg?rust:te)+G(-130*(1-t),0,
    X(292,10,neg?'':'− (',31,rust)+X(565,10,neg?'':')',31,rust)+copy(367,0,neg?'−4':'4',neg?pe:lt)+X(435,10,'×',28)+copy(506,0,neg?'−4':'4',neg?pe:lt),0,t)+
    G(0,0,X(628,12,neg?'＝ 16':'＝ −16',30,neg?te:rust),0,clamp((t-.55)*2.25)));
  o=pill(380,40,['哪一部分要写两遍？','只复印 4，负号留在外面','把整个负四复印两次','上面一个负号，下面两个负号'][q],412)+row(138,false,a)+row(276,true,b)
 }
 if(i===25){
  let dates=['开门','周一','周二','周三','周四','周五'],counts=[20,24,22,27,24,21],delta=['原有','＋4','−2','＋5','−3','−3'],count=counts[q];
  const cols=[te,sun,coral,blue,'#65b090'];
  o=X(134,51,dates[q]+' · '+count+' 本',24)+N(6,k=>pill(283+k*80,40,dates[k],69,k===q?te:k<q?lt:'#e6e9e8',k===q?milk:dk,18)+X(283+80*k,98,k<=q?delta[k]:'…',19,k===q?rust:dk))+
    R(78,115,610,140,'#f6e5c9',dk,8)+R(91,124,584,123,'#fff9ee','none',2)+
    N(count,k=>{const x=99+21*k,H=79+((k*17)%34);return R(x,246-H,19,H,cols[k%5],dk,2,1.6)+L(x+4,235-H+21,x+14,235-H+21,milk,3)+R(x+4,214,11,21,milk,'none',2)})+R(64,248,636,14,'#ce9660',dk,4)+
    X(380,319,['周一早上有 20 本','20 ＋ 4 ＝ 24','24 − 2 ＝ 22','22 ＋ 5 ＝ 27','27 − 3 ＝ 24，到这里停','24 − 3 ＝ 21，已经到了周五'][q],26)
 }
 if(i===26){
  const pos=q<=5?q:q<=15?10-q:q-20,x=380+55*(v<=5?v:v<=15?10-v:v-20);
  const wheel=dx=>G(dx,0,D(0,0,20,milk,dk,3)+L(0,-17,0,17,te,2)+L(-17,0,17,0,te,2),v*100);
  const bike=wheel(-31)+wheel(31)+P('M-31 0L-12-27H18L0 0H-31M0 0L-18-37H-28M31 0L13-45H26','none',te,5)+R(-48,-37,31,24,sun,dk,4)+R(-17,-24,32,22,te,dk,5)+P('M-17-39L-1-27L-6-4','none',dk,7)+D(-6,-62,14,'#ffce96',dk)+D(0,-63,1.9,dk)+P('M-19-67Q-7-93 10-67Z',sun)+P('M-18-39L-5-51 15-40','none',rust,8);
  o=pill(210,37,'位置　'+(Math.abs(pos)<.5?'原点':pos>0?'东 '+Math.round(pos)+' 千米':'西 '+Math.round(-pos)+' 千米'),265)+pill(550,37,'里程表　'+q+' 千米',265,pe,rust)+
   L(55,167,705,167)+P('M693 159l12 8-12 8')+X(731,175,'东',18)+N(11,k=>L(105+k*55,161,105+k*55,174)+X(105+k*55,197,m(k-5),19))+
   G(x,145,`<g transform="scale(${v>5&&v<=15?-1:1},1)">${bike}</g>`,0,1,.85)+
   [[0,1,'C'],[1,1,'D'],[5,5,'B'],[-5,15,'A']].map(([l,u,d])=>v>=u||l===0?X(380+l*55,223,d,18,te):'').join('')+
   [[0,5,1,te],[5,10,-1,coral],[15,5,1,te]].map(([u,n,s,col],k)=>{
    const x0=[380,655,105][k];return v>u?L(x0,243+22*k,x0+s*55*Math.min(n,v-u),243+22*k,col,9):''
   }).join('')+X(380,336,q===20?'1 ＋ 4 ＋ 10 ＋ 5 ＝ 20 千米':q===15?'离原点 5 千米，已经骑了 15 千米':q===10?'第一次回到原点，已骑了 10 千米':'每一段都算在里程里',24)
 }
 if(i===27){
  const cup=(x,y,h,scale=1)=>G(x,y,R(-31,-50,62,102,'white',dk,9)+R(-27,47-h,54,h,sun,'none',4)+L(-31,-50,31,-50,dk,4)+N(2,k=>L(-30,16-31*k,-20,16-31*k,dk,2)),0,1,scale);
  o=pill(380,40,['把 3 杯平均分给 3 人','先看你分到多少','只分你手里的这一杯','如果先算右边'][q],345)+
    N(3,k=>G(0,0,cup(132+k*87,157,90),0,k===1?1:1-b+c))+X(219,242,b-c>.5?'只拿自己这 1 杯':'一共 3 杯',20,te)+arrow(357,157,58,te)+
    G(0,0,N(3,k=>cup(484+k*88,155,90-60*b,.94)+X(484+k*88,232,b>.5?'1/3 杯':['我','小林','小雨'][k],20,k?dk:te)),0,a*(1-c))+G(0,0,X(567,169,'每人分几杯？',25,te),0,1-a)+
    G(0,0,N(3,k=>cup(484+k*88,155,90,.94))+X(572,237,'全给 1 个人',20,rust),0,c)+
    X(380,312,['3 ÷ 3 ÷ 3，先算哪两个？','3 ÷ 3 ＝ 1 杯','(3 ÷ 3) ÷ 3 ＝ 1/3 杯','3 ÷ (3 ÷ 3) ＝ 3 杯'][q],30)
 }
 return o
}

function handPanel(i){
 const d=handTopics[i],body=$('scBody'),[duration,lines]=handTimings[i];
 sheetMath.set(body,`<div class="sc-split hp-main"><section class="sc-screen">
  <div class="sc-media"><div class="sc-cap"><b><i></i>生活实验　/　${d.title}</b><span>可跟着听，也可自己拖动</span></div>
  <div id="hpArt"></div><div class="sc-text" id="hpWords" aria-live="polite"></div></div>
  <div class="sc-controls"><div class="sc-control-row">
   <button class="btn primary" id="hpPlay"></button><button class="btn flat" id="hpReset">${ico('scRedo')}从头听</button>
   <time id="hpTime"></time><div class="sc-spacer"></div>${ratePick()}</div>
   <div class="hp-slider"><label for="hpSlide">${d.control}</label><input type="range" value="0" min="0" max="${d.max}" step="1" id="hpSlide"><output id="hpValue" for="hpSlide"></output></div>
  </div></section><aside class="sc-ask hp-side">
  <div class="sc-eyebrow">${ico('hand')} 轮到你了</div><h2>${d.ask}</h2><p>${d.try}</p>
  <div class="hp-steps">${d.labels.map((t,k)=>`<button data-hp="${k}"><i>${k+1}</i>${t}</button>`).join('')}</div>
  <div class="hp-tip"><b>容易错在哪里</b><p>${d.pit}</p>${hpNotes[i]?`<button type="button" id="hpJump">${i===25?'选做 · 算两次手续费':i===21?'一步步算完整道题':'拿一张，还是拿一对？'} ↓</button>`:''}</div>
  <div class="sc-bottom">${go(scTo(i,1),'回原题验证 '+ico('arrow'),'primary')}${go(scTo(i,2),'试试新题','flat')}</div>
  </aside></div><div class="hp-method"><div><b>${ico('hint')} 为什么这样做</b><p>${d.why}</p></div><div><b>回看第 ${i} 题</b><p>${d.paper}</p>${go('lesson/'+i,'听完整解题步骤 '+ico('next'),'flat')}</div></div>${hpUnfold(i)}`);
 hpWireExtra(i);if($('hpJump'))$('hpJump').onclick=()=>{$('hpAdvance').focus({preventScroll:true});$('hpSlate').parentElement.scrollIntoView({block:'center',behavior:'smooth'})};
 const player=new Audio(voices['h'+i]),button=$('hpPlay'),slider=$('hpSlide'),steps=[...body.querySelectorAll('[data-hp]')];
 const clock=t=>'0:'+String(Math.floor(t)).padStart(2,'0');
 let frame=0,last=0,mode='ready',closed=false,index=-1,move=false;
 function show(v,j,manual=false){
  v=Math.max(0,Math.min(d.max,v));last=v;
  let q=Math.round(v),label=({10:q+' 分',12:q+' 次',25:['开门','周一','周二','周三','周四','周五'][q],26:q+' 千米'})[i]||d.labels[j];
  $('hpArt').innerHTML=`<svg viewBox="0 0 760 360" role="img" aria-label="${d.title}　${label}" class="sc-frame">${handArt(i,v,j)}</svg>`;
  if(index!==j||manual!==move){
   steps.forEach((s,k)=>s.setAttribute('aria-pressed',String(k===j)));
   sheetMath.put($('hpWords'),manual?handManual(i,q,j):lines[j][1],true);index=j;move=manual
  }else if(manual)sheetMath.put($('hpWords'),handManual(i,q,j),true);
  sheetMath.put($('hpValue'),label);slider.value=q;slider.setAttribute('aria-valuetext',label);
  $('hpTime').textContent=manual?'自己试':clock(player.currentTime)+' / '+clock(duration)
 }
 function sync(){
  const on=mode==='play';
  button.innerHTML=ico(on?'pause':'play')+(on?'暂停':mode==='manual'?'从这步听起':mode==='paused'?'继续听':mode==='end'?'再听一遍':'听老师演示');
  button.setAttribute('aria-pressed',String(on))
 }
 function tick(){
  if(closed||mode!=='play')return;
  const f=Math.min(1,player.currentTime/(player.duration||duration)),[v,j]=handPose(i,f);
  show(v,j);frame=requestAnimationFrame(tick)
 }
 function pause(next){player.pause();cancelAnimationFrame(frame);mode=next;sync()}
 function play(start){
  cancelAnimationFrame(frame);if(start!=null)player.currentTime=start*(player.duration||duration);
  mode='play';player.playbackRate=deskSpeed;sync();tick();
  player.play().catch(e=>{if(closed||e.name==='AbortError')return;pause('ready');$('hpWords').textContent='声音暂时无法播放，请点右边四步看演示。'})
 }
 function choose(v,j,animate){
  pause('manual');let from=last,t0=performance.now();
  if(!animate||matchMedia('(prefers-reduced-motion:reduce)').matches){show(v,j,true);return}
  const step=now=>{if(closed)return;const f=Math.max(0,Math.min(1,(now-t0)/Math.min(1350,340+Math.abs(v-from)*58)));
   show(from+(v-from)*f*f*(3-2*f),j,true);if(f<1)frame=requestAnimationFrame(step)};
  frame=requestAnimationFrame(step)
 }
 player.onended=()=>{if(!closed){pause('end');show(d.max===9?8:d.steps[3],3)}};
 steps.forEach((s,j)=>s.onclick=()=>choose(d.steps[j],j,true));
 slider.oninput=()=>{let n=+slider.value,j=i===10?(n===0?0:n<=6?1:n<=24?2:3):i===12?(n===0?0:n<=2?1:n<8?2:3):d.steps.findIndex(x=>x>=n);choose(n,Math.max(0,j),false)};
 button.onclick=()=>mode==='play'?pause('paused'):play(mode==='manual'?lines[index][0]:mode==='end'?0:null);
 $('hpReset').onclick=()=>play(0);body.querySelector('.dc-rate').onchange=e=>{deskSpeed=player.playbackRate=+e.target.value};
 scStopper=()=>{closed=true;cancelAnimationFrame(frame);player.onended=null;player.pause()};
 show(0,0);sync()
}
function handManual(i,v,j){
 if(i===10)return v===0?'分针还在起点。试着把一小时平分成十份。':v===24?'走了四个 6 分钟。这才是 0.4 小时。':v===40?'40 分钟已经过了半小时，0.4 小时还没到半小时。':v===60?'刚好一整圈。60 分钟就是 1 小时。':v+' 分钟占一小时的 '+v+'/60。分子数走了几格，分母数整圈有几格。';
 if(i===12)return !v?'从 1 开始，乘一次 −1 就取一次相反数。':v%2?'掉头 '+v+' 次，两两配完还剩 1 次，所以是 −1。':'掉头 '+v+' 次，刚好能分成 '+v/2+' 组，所以回到了 1。';
 if(i===25)return ['从原来的 20 本算起。','周一放回了 4 本。','周二借走了 2 本。','周三放回了 5 本。','周四借走 3 本。问周四就要停在这里。','又算进了周五的变化。请回到问题要你停下的那一天。'][v];
 if(i===26)return '现在'+(v===0||v===10||v===20?'正好在出发点':v<10?'在出发点东边':'在出发点西边')+'，已经骑了 '+v+' 千米，耗油 '+Number((v*.04).toFixed(2))+' 升。';
 return handTimings[i][1][j][1]
}
function hpClass(i,t){
 const q=handTopics[i].quiz;
 return [exactNumber(t.v,q[1]),t.k===q[4]]
}
function hpVerdict(i,t){
 if(!t)return '';
 const [num,why]=hpClass(i,t);
 return num&&why?'结果和理由都对':num?'算对了，再看理由':why?'思路对了，再验算':'回到图上找原因'
}
function handCheck(i){
 const d=handTopics[i],r=scData(i),row=r.checks||[],last=row.at(-1),q=d.quiz;
 const [question,ans,unit,reasons,answer,hints,tip,solve]=q,ok=last&&hpClass(i,last).every(Boolean);
 const v=r.testDraft?.v??last?.v??'',k=r.testDraft?.k??last?.k;
 const body=$('scBody');
 sheetMath.set(body,`<div class="sc-split hp-check"><section class="sc-card"><div class="sc-eyebrow">${ico('book')} 新情境 · 自己想办法</div>
 <h2>${question}</h2>
 <form id="hpQuiz"><label class="sc-input"><input name="answer" maxlength="32" value="${esc(v)}" aria-label="新题答案" required placeholder="分数用 / 输入，整数后可加空格" autocomplete="off"><span>${unit}</span></label>
 <fieldset><legend>你的理由是什么？</legend>${reasons.map((s,n)=>`<label><input type="radio" required name="reason" value="${n}" ${k===n?'checked':''}>${s}</label>`).join('')}</fieldset>
 <button type="submit" class="btn primary">${last?'再核对一次':'核对结果和理由'} ${ico('arrow')}</button></form></section>
 <aside class="sc-ask" id="hpFeedback" role="status">
 ${last?`<div class="sc-eyebrow">${row.length===1?'第一次作答':'第 '+row.length+' 次作答'}</div><h2>${hpVerdict(i,last)}</h2>
 <p>你填了 ${esc(sheetMath.answer(last.v))} ${unit}。${hpClass(i,last)[1]?'你选的理由成立。':hints[last.k]}</p>
 ${!hpClass(i,last)[0]?`<div class="hp-tip">${tip}</div>`:''}
 ${ok?`<div class="hp-proof">${solve}</div><p>换一个数字，原来的理由还成立吗？试着出一道题考考家长。</p>`:
 `<details id="hpProof"><summary>看一步步验算</summary><p>${solve}</p></details>`}`:
 `<div class="sc-eyebrow">${ico('hint')} 先做，再解释</div><h2>换了情境，哪条道理还管用？</h2><p>在纸上画一画，先填结果，再选一条能解释这个结果的理由。两项会分开核对。</p>`}
 <div class="sc-bottom">${ok?go('report','看看学习记录','primary'):go(scTo(i,3),'回去动手试','flat')}${go(scTo(i,2),'对照前两题','flat')}</div>
 ${row.length>1?`<small>首次记录　${hpVerdict(i,row[0])}</small>`:''}
 </aside></div>`);
 const form=$('hpQuiz'),field=form.elements.answer;
 form.oninput=()=>{field.setCustomValidity('');const t=scEnsure(i);t.testDraft={v:field.value,k:form.elements.reason.value===''?null:+form.elements.reason.value};save()};
 form.onsubmit=e=>{e.preventDefault();const x=field.value.trim();if(!exactNumber(x,x)){field.setCustomValidity(sheetMath.inputNumber(x).error);field.reportValidity();return}
 const z=scEnsure(i);(z.checks??=[]).push({v:x,k:+form.elements.reason.value,date:day()});delete z.testDraft;save();handCheck(i);$('hpFeedback').scrollIntoView({block:'nearest'})};
}
function handFamily(i,r){
 const first=r.checks?.[0];if(!first)return '';
 const d=handTopics[i],q=d.quiz,l=r.checks.at(-1),[num,why]=hpClass(i,first);
 return `<div class="hp-family"><b>新题首答　${hpVerdict(i,first)}</b><p>${q[0]}</p><p>填了 ${esc(sheetMath.answer(first.v))} ${q[2]}　${num?'✓':'✕'}　选择「${q[3][first.k]}」${why?'✓':'✕'}</p>
 <p>${!why?q[5][first.k]:!num?q[6]:d.why}</p>${l===first?'':`<p>最近一次　${hpVerdict(i,l)}　共作答 ${r.checks.length} 次</p>`}${go(scTo(i,4),'回到新题','flat')}</div>`
}

function hpMini(i,k){
 const a=k==='a',cfg={
  1:['逐张翻看，哪张在说两边相等？',4,1,'看卡片'],6:['把 35 支笔放进袋子',a?35:30,20,a?'全装入袋':'装满就停'],10:['拨动分针，比一比半小时',60,30,a?'45 分钟':'0.45 小时'],
  12:['一对一对翻开，看看有几个负号',4,2,a?'全是 −10':'末张是 10'],15:['试试让其中一枚棋子走一步',4,0,a?'目标和 0':'目标和 1'],16:['先算竖线里面，再看外面',2,0,a?'外有负号':'外无负号'],
  21:['拖动复制框，看两张牌上的符号',2,0,a?'平方在里面':'平方在外面'],25:['把时间停在题目问的那个时刻',8,2,a?'周三早上':'周三晚上'],26:['走一遍，最后距起点多远？',2,0,a?'继续向东':'改向西'],27:['先框哪两个，再算哪一步？',2,0,a?'从左到右':'括号优先']
 }[i];
 if(!cfg)return '';
 return `<div class="sc-lens hp-mini"><div><b>${cfg[0]}</b><span>${cfg[3]}</span></div><div class="sc-demo"></div><input type="range" aria-label="${cfg[0]}" min="${i===1?1:0}" max="${cfg[1]}" value="${cfg[2]}"><output aria-live="polite"></output></div>`
}
function hpWire(host,i,k){
 const box=host.querySelector('.hp-mini');if(!box)return;
 const bar=box.querySelector('input'),a=k==='a',ink='#17463f',gr='#087763',warm='#a64a19',mint='#daf2e6',peach='#ffe2af';
 const t=(x,y,v,c=ink,z=20)=>sheetMath.svg(x,y,v,c,z),
 r=(x,y,w,h,col,st=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke="${st}" stroke-width="1.8" fill="${col}"/>`,
 l=(x,y,u,v,c=ink,w=2)=>`<path d="M${x} ${y} L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
 dot=(x,y,rad,col,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${col}" stroke="${stroke}" stroke-width="2"/>`,
 n=(count,fn)=>Array.from({length:count},(_,x)=>fn(x)).join(''),m=v=>String(v).replace('-','−');
 bar.oninput=()=>{
  let v=+bar.value,o='',desc='';
  if(i===1){
   const values=['7','3x','x＋1＝5',a?'8−3':'8−3＝5'];
   o=values.map((s,j)=>r(11+j*114,22,101,80,j+1===v?peach:mint,j+1===v?warm:ink)+t(61+114*j,69,s,ink,20)).join('');
   desc=['单独一个数，能表示数量。','3 乘 x，表示一个量。','有等号，整张卡表示两边相等。',a?'8 减 3，表示一个数。':'虽然 8−3 的确等于 5，整张卡是等式。'][v-1]
  }
  if(i===6){
   o=n(4,h=>{let x=12+h*113,ct=Math.min(10,Math.max(0,v-h*10));return r(x,16,99,73,ct?mint:'#f2f2eb',ct?ink:'#c4cfc8')+n(10,p=>r(x+10+p%5*17,26+29*Math.floor(p/5),10,21,p<ct?gr:'white',p<ct?gr:'#a3b2ac'))+t(x+50,117,ct===0?'未用':ct+' 支',ct?gr:warm,17)});
   desc=`入袋 ${v} 支，桌上 ${35-v} 支。${v%10?'最后一袋还空 '+(10-v%10)+' 个位置。':'已用的袋子里没有空位。'}`
  }
  if(i===10){
   const xy=(n,d)=>[108+Math.sin(n*Math.PI/30)*d,67-Math.cos(n*Math.PI/30)*d];
   o=dot(108,67,59,'white',ink)+n(60,x=>l(...xy(x,54),...xy(x,x%5?51:45),ink,1.4))+l(108,67,...xy(v,44),gr,5)+dot(108,67,5,warm)+t(305,48,'整小时先放一边')+t(305,82,v+' 分钟',gr,24)+t(305,114,'占一圈的 '+v+'/60',warm,17);
   desc=`分针走了 ${+(v/60).toFixed(2)}${v%3?' 小时左右':' 小时'}。${a?'试试 45 分钟。':'让分针走到 0.45 圈。'}`
  }
  if(i===12){
   o=n(4,j=>r(12+114*j,15,102,72,j<v?mint:'#eeeee7')+t(63+114*j,41,'0.2',gr)+t(63+114*j,71,j<v?(!a&&j===3?'× 10':'× (−10)'):'？',ink,18)+t(63+114*j,117,j<v?(!a&&j===3?'2':'−2'):'',warm));
   desc='翻开 '+v+' 对，其中 '+Math.min(a?4:3,v)+' 对的积是负数。把每一对的积乘起来。'
  }
  if(i===15){
   const red=[0,-1,1,0,0][v],blue=[0,0,0,-1,1][v];
   o=[red,blue].map((u,j)=>{let y=38+61*j,col=j?'#3472a0':'#bc542c';return t(57,y+6,j?'蓝棋':'红棋',col)+l(126,y,422,y)+n(3,h=>dot(163+108*h,y,8,h===1?peach:'white',ink)+t(163+108*h,y+30,m((j?-2:3)+h-1),ink,17))+dot(271+108*u,y,13,col)}).join('');
   desc='两枚棋子离目标分别有 '+Math.abs(red)+' 格、'+Math.abs(blue)+' 格。数数符合要求的摆法。'
  }
  if(i===16){
   const x=z=>224+62*z,y=68;
   o=l(26,y,438,y)+n(7,k=>l(x(k-3),y-5,x(k-3),y+5)+t(x(k-3),y+30,m(k-3),ink,16))+dot(x(-2.5),y,7,gr)+t(x(-2.5),43,'−2.5',gr,18);
   if(v>0){let b=a&&v===2?-2.8:2.8;o+=dot(x(b),y,7,warm)+t(x(b),121,m(b),warm,18)}
   desc=v===0?'先在数轴上找到 −2.5。':v===1?'|−2.8|＝2.8。竖线外还有负号吗？':a?'竖线前的负号把 2.8 变成 −2.8。选靠右的点。':'外面没有负号，点留在 2.8。选靠右的点。'
  }
  if(i===21){
   o=t(233,33,a?'18 ＋ (−5²) ÷ 5':'18 ＋ (−5)² ÷ 5',ink,25)+t(97,98,a?'− (':'',warm,26)+t(355,98,a?')':'',warm,26)+[0,1].map(j=>r(128+j*130,58,82,55,j<v?mint:'#eceee8')+t(169+j*130,95,j<v?(a?'5':'−5'):'？',gr,25)).join('')+t(234,95,'×',ink,23);
   desc=v===0?'指数紧跟的是 5，还是右括号？':v===1?'复制同一个底数，第二张要一样。':'两张相乘后，先处理留在外面的符号，再除以 5。'
  }
  if(i===25){
   const d=[6,-3,8,-2],h=Math.ceil(v/2),sum=d.slice(0,h).reduce((x,y)=>x+y,40);
   o=n(4,k=>r(12+113*k,13,101,79,Math.floor(v/2)===k?peach:mint)+t(62+113*k,42,'周'+'一二三四'[k],ink,18)+t(62+113*k,77,k<h?(d[k]>0?'＋':'')+m(d[k]):'待发生',gr,17))+t(232,122,'起点 40 颗　此刻 '+sum+' 颗',gr,20);
   desc=v===8?'周五早上，回到题目要问的时刻。':'周'+'一二三四'[Math.floor(v/2)]+(v%2?'晚上，今天的变化已发生。':'早上，今天的变化还没发生。')
  }
  if(i===26){
   const pos=[0,7,a?11:3][v],x=n=>40+34*n;
   o=l(25,56,445,56)+n(12,h=>l(x(h),50,x(h),61)+t(x(h),81,h,ink,14))+dot(x(pos),55,7,gr)+t(Math.max(53,x(pos)),32,pos+' 米',gr,17)+(v?l(x(0),97,x(7),97,gr,6):'')+(v===2?l(x(7),116,x(pos),116,warm,6):'');
   desc=v===2?'两段共走了 11 米，还要从 '+pos+' 米处返回 0。':v===1?'走完第一段，往哪边走第二段？':'图书馆在 0，向右是东。'
  }
  if(i===27){
   o=(v<2?r(a?62:202,20,202,57,v?peach:mint):'')+n(5,k=>t(93+70*k,61,k%2?'÷':'6',ink,28))+(a?'':t(207,60,'(',ink,27)+t(392,60,')',ink,27))+(v?t(233,116,a?'1　÷　6':'6　÷　1',gr,25):'');
   desc=v===0?'先算框里的两个数。':v===1?'先算的两个 6 变成了 1。':a?'剩下的 6 是除数，1 要分成 6 份。':'括号里的结果作除数，6 只分成 1 份。'
  }
  box.querySelector('.sc-demo').innerHTML=`<svg viewBox="0 0 466 136" aria-hidden="true">${o}</svg>`;sheetMath.put(box.querySelector('output'),desc);bar.setAttribute('aria-valuetext',desc);
 };bar.oninput()
}

const hpNotes={
 12:['只差一张卡，结果为什么不同？',['原题有八对','每对都是 −1，八对乘起来是 1'],['拿走一整对','剩七个 −1，积是 −1'],['只拿走 −8','还多一个 1/8，积是 −1/8']],
 21:['原题的加号，把算式分成两段',['左边先通分','−11/12 ＋ 3/4 ＝ −1/6'],['保留负号','(−1/6) × (−16) ＝ 8/3'],['右边改乘倒数','7/3 ÷ (−7/2) ＝ −2/3']],
 25:['第 2 问 · 两次手续费分开算（选做）',['先看差价','(21 − 20) × 1000 ＝ 1000 元'],['买入手续费','20 000 × 1‰ ＝ 20 元'],['卖出手续费','21 000 × 1‰ ＝ 21 元']]
};
function hpBoard(i,step=3){
 const [title,...rows]=hpNotes[i];
 return `<text x="380" y="55" fill="#12403b" text-anchor="middle" font-weight="650" font-size="28">${title}</text>`+rows.map(([a,b],j)=>`<g transform="translate(38,${88+83*j})"><rect width="684" height="67" rx="11" fill="${step>=j?(j===2?'#ffe9c6':'#d8f3e9'):'#eaece8'}"/><text x="96" y="42" text-anchor="middle" fill="#15473f" font-weight="600" font-size="21">${a}</text>${sheetMath.svg(427,43,j<=step?b:'？',j===2?'#a04117':'#16604f',25,600,'middle',false,481)}</g>`).join('')
}
function hpUnfold(i){
 if(!hpNotes[i])return '';
 return `<section class="hp-extra"><div id="hpSlate"></div><div><h3>${{12:'手指盖住一个数，再试一次',21:'先算左边，再算右边',25:'每次都收千分之一'}[i]}</h3>
 <p id="hpNoteLine" aria-live="polite"></p><button class="btn primary" id="hpAdvance"></button></div></section>`
}
function hpWireExtra(i){
 if(!hpNotes[i])return;
 const lines={
  12:['把 0.125 写成 1/8。给每个 1/8 找一个 −8，刚好配成八对。','拿走整对，就少乘了一次 −1，所以最后的符号变了。','若只拿掉一张 −8，余下的 1/8 没有搭档，要单独乘进去。'],
  21:['3/4 写成 9/12，和 −11/12 相加得 −2/12。约分成 −1/6。','小小的 2 在括号里，只把 4 平方，带上负号就是 −16。两个负数相乘得到 8/3。','2 又 1/3 除以 (−3又1/2)，改成乘 −2/7。最后 8/3＋(−2/3)＝6/3＝2。'],
  25:['周五是 21 元。每股多了 1 元，1000 股就多了 1000 元。还没扣手续费。','买入时每 1000 元收 1 元。20 000 元里有 20 个 1000，所以要付 20 元。','卖出时收 21 元。买、卖都要付钱，净赚 1000−20−21＝959 元。']
 }[i];
 let k=0;const paint=()=>{
 $('hpSlate').innerHTML=`<svg viewBox="0 0 760 360" aria-label="${hpNotes[i][0]}">${hpBoard(i,k)}</svg>`;
 sheetMath.put($('hpNoteLine'),lines[k]);$('hpAdvance').textContent=k===2?'再走一遍':'接着看 · '+hpNotes[i][k+2][0]
 };
 $('hpAdvance').onclick=()=>{k=(k+1)%3;paint()};paint()
}

const scClips={"g1":[18.411,[[0,"想象桌上有一盒笔，旁边还有两支。"],[0.248,"用字母表示盒里的支数，再加二，就能表示总支数。"],[0.535,"要是接着写上等于八，你就说出了两边相等的关系。"],[0.823,"整句话，就是等式了。"]]],"g6":[17.797,[[0,"换个例子，十四个小朋友坐车，每辆坐五人，"],[0.228,"只有最后一辆空了一个座位。"],[0.407,"咱们试着补上这个空位。"],[0.611,"十五个座位，刚好三辆车。"],[0.774,"你看，补的是一个人，车的辆数没变。"]]],"g10":[18.298,[[0,"咱们把半小时换回分钟，试试看。"],[0.228,"半小时是零点五小时，乘六十，刚好三十分钟。"],[0.492,"要是写成零点三小时，乘六十，就只有十八分钟了。"],[0.775,"换回去一验，马上就能发现差别。"]]],"g12":[19.595,[[0,"试试把三个二和三个负二分之一放在一起相乘。"],[0.253,"每个二，都找一个负二分之一做搭档。"],[0.458,"一对的积是负一，三对相乘就是负一。"],[0.68,"要是再添一对呢？"],[0.837,"结果就变成正一了。"]]],"g15":[18.182,[[0,"想象两只小蚂蚁，到家门口的距离加起来是零。"],[0.26,"如果第一只离家还有一步，"],[0.403,"第二只就得离家负一步，才凑得成零。"],[0.628,"距离能是负的吗？"],[0.77,"所以呀，两只都已经到家了。"]]],"g16":[18.78,[[0,"想想冬天的气温。"],[0.16,"早上零下五度，到了中午，气温升到零下两度。"],[0.44,"温度升高了，对吧？"],[0.604,"在数轴上，也是从负五向右走到负二。"],[0.829,"所以，负二比负五大。"]]],"g17":[21.455,[[0,"换成三张方桌拼成一排。"],[0.154,"第一张先摆好，接上第二张，拼了一次。"],[0.363,"再接上第三张，又拼了一次。"],[0.528,"你看，三张桌子只拼了两次。"],[0.714,"试试四张呢？"],[0.862,"只需要再多拼一次。"]]],"g18":[21.583,[[0,"把两棵树想成两个端点，它们相隔六米。"],[0.185,"你站在中间，到两棵树的距离加起来就是六米。"],[0.446,"要是站在左边那棵树外一米呢？"],[0.665,"一边一米，另一边七米。"],[0.834,"多出的那一米，算了两次。"]]],"g21":[21.079,[[0,"先把三的平方写成三乘三。"],[0.164,"如果负号放在整个乘积前面，结果就是负九。"],[0.4,"再试试把负三用括号括起来，整体平方。"],[0.617,"两个负三相乘，结果可是正九。"],[0.805,"你能指出是谁在做平方吗？"]]],"g24":[21.172,[[0,"换个长方形试试。"],[0.128,"右边的总长是八，下面一段长三。"],[0.319,"右上角的空白三角形，用的是上面那段，所以高是五。"],[0.613,"要是把分点往上移一格，空白就变小了。"],[0.846,"阴影呢？"],[0.89,"当然就变大了。"]]],"g25":[20.63,[[0,"假设周一收盘是十元。"],[0.185,"周二涨两元，周三跌一元，周四又涨三元。"],[0.411,"要是只问周三收盘多少，咱们就先遮住周四。"],[0.646,"十加二，再减一，正好十一元。"],[0.83,"算到哪一天，要看清楚哦。"]]],"g26":[17.614,[[0,"试试从家门口向东走三步，再向西走三步。"],[0.245,"你回到了家门口，位置又是零。"],[0.432,"可是，鞋子可实实在在走了六步。"],[0.647,"算耗油量的时候，也要把去的路和回来的路都算进去。"]]],"g27":[17.199,[[0,"咱们按这道题的规定，试试三个二连除。"],[0.267,"先算二除以二，等于一。"],[0.461,"再用一除以二，结果是二分之一。"],[0.677,"别急着把后两个二先算掉，"],[0.816,"连除要从左往右，一步一步来。"]]],"t17":[16.634,[[0,"方桌拼了几次，就像小棒多添了几格。"],[0.2132,"咱们先只摆一格。"],[0.3382,"四根已经用上了，这时候又添过几次呢？"],[0.6133,"一次也没有。"],[0.7051,"摆八格，只添七次。"],[0.8088,"所以总格数要先减一，再去乘三。"]]],"t18":[19.994,[[0,"想想那两棵树。"],[0.1058,"回到原题，把小球放在负四，"],[0.2984,"它到左边是零，到右边是五。"],[0.4637,"和还是五。挪到两点之间，两段路正好拼满。"],[0.6801,"越过端点才要折返，所以两个端点都要算进去。"]]],"t6":[13.912,[[0,"座位空着，组还在。"],[0.1183,"试试十六个同学，六人一组。"],[0.3231,"前两组坐满，第三组只有四人。"],[0.5162,"把两个空位也加进去，十八个位置刚好分成三组。"],[0.7962,"记住，补的是人，组数没有变。"]]],"t24":[16.793,[[0,"右边整条边长六。"],[0.0983,"下边那段长二，上边就还剩四。"],[0.2868,"往上推一格，下边多了一格，"],[0.4699,"空白三角形的高却少了一格。"],[0.6272,"底是六，空白就少了三。"],[0.7755,"你看，阴影多出来的三，就是从这里来的。"]]],"t21":[14.224,[[0,"把指数旁边的数圈起来。"],[0.1821,"原题的二写在四的右上角，括号还没关上。"],[0.4719,"先算四乘四，再添上前面的负号。"],[0.6712,"只有把二移到右括号外面，才是两个负四相乘。"]]],"t12":[16.712,[[0,"一对的积是负一。"],[0.1329,"要是每对都拿一张卡片来表示，"],[0.3247,"桌上就有八张负一卡片。"],[0.5024,"两张相乘，结果是一，正好凑成四组。"],[0.7582,"要是拿走一张呢？"],[0.877,"就会剩下一个负号。"]]],"t15":[14.954,[[0,"两只小蚂蚁都到家，两段距离才会同时变成零。"],[0.3033,"再看原题。"],[0.4077,"谁减一等于零？"],[0.5147,"是一。"],[0.5689,"谁加三等于零？"],[0.6843,"是负三。把负三放回去，负三加三正好是零。"]]],"t16":[25.16,[[0,"看右边，先遮住最外面的负号。"],[0.20052,"竖线里的数到零的距离，是四又四分之三。"],[0.39348,"添回负号，得到负四又四分之三。"],[0.59062,"从负四向左，绿色走八格，橙色走九格。"],[0.74483,"绿色的点更靠右。所以，负四又三分之二更大。"]]],"t10":[18.678,[[0,"看时钟，一圈有十二个大格，每格五分钟。"],[0.25351,"二十五分钟走了五个大格，正好是十二分之五小时。"],[0.52602,"加上原来的两小时，合起来是二又十二分之五小时。"],[0.79077,"写成假分数，就是十二分之二十九小时。"]]],"t25":[17.274,[[0,"试着拿张纸，只露出周一到周四。"],[0.207,"二十元先涨四元，又跌两元，到了二十二元。"],[0.5035,"接着涨四元五角，再跌两元五角，合起来又多了两元。"],[0.8289,"算到周四，就停在二十四元。"]]],"t26":[15.754,[[0,"在纸上分两行记。"],[0.1137,"上面写现在在哪儿，下面写一共骑了多远。"],[0.3692,"骑到西边五千米的地方，下面已经记了十五千米。"],[0.6667,"回家还要骑五千米。"],[0.7905,"上面回到零，下面却加到了二十。"]]],"t1":[26.151,[[0,"把选项读给我听。"],[0.118,"单独的三，告诉我一个数。"],[0.2906,"等号左边和右边，也各能表示一个数。"],[0.5134,"可一旦读出等于，你就在说明两边的关系了。"],[0.8059,"题目要找的，就是这样的整句话。"]]],"t27":[16.234,[[0,"先把四个负三排成一行，它们之间只有三个空隙。"],[0.3031,"每个空隙放一个除号。"],[0.4171,"先算最左边，得到一。"],[0.5712,"接着除以负三，得到负三分之一。"],[0.764,"最后再除一次，结果就是正九分之一。"]]]};
const scIds=[17,6,1,24,18,16,15,26,12,21,10,25,27];
const scFour=[17,18,24,26,6];
const scData=i=>state.reel?.[i]||{pick:[],a:{tries:[]},b:{tries:[]}};
const scEnsure=i=>(state.reel??={})[i]??={pick:[],a:{tries:[]},b:{tries:[]}};
function scScore(i){
 const r=scData(i),first=r.pick[0],pair=[r.a,r.b],started=!!(r.checks?.length||first||pair.some(x=>x.tries.length)),own=x=>x.tries[0]?.ok&&!x.tries[0].help,finished=x=>!!x.tries.at(-1)?.ok;
 const pause=first&&first.k!==storyGuide[i].answer,stuck=pair.findIndex(x=>x.tries.length&&!finished(x));
 const both=pair.every(finished),clean=pair.every(own);
 const msg=stuck>=0?(stuck===1&&own(pair[0])?'甲独立答对，乙需要再想想':(stuck?'乙':'甲')+'题待订正'):both?(clean?'两题都独立答对':own(pair[0])?(!pair[1].tries[0].ok?'甲独立答对，乙已订正':'乙题用过提示'):'已订正或用过提示'):pair.some(finished)?'还有一题没做完':pause?'预测后需验证':started?'试试改变条件':'尚未开始';
 return {i,first,r,started,stuck,both,clean,pause,msg}
}
function validateReel(data,valid,nat,obj,date){
 if(data==null)return;
 valid(obj(data));
 for(const [k,r] of Object.entries(data)){
  valid(String(+k)===k&&scIds.includes(+k)&&obj(r)&&Array.isArray(r.pick));
  for(const a of r.pick)valid(obj(a)&&nat(a.k)&&a.k<3&&date(a.date));
  for(const n of ['a','b']){
   const p=r[n],q=storyDrill[k][n];
   valid(obj(p)&&Array.isArray(p.tries)&&(!p.draft||typeof p.draft==='string'&&p.draft.length<=32));
   for(const f of ['hint','see','again'])valid(p[f]==null||typeof p[f]==='boolean');
   for(const a of p.tries)valid(obj(a)&&typeof a.value==='string'&&a.value.length<=32&&a.ok===exactNumber(a.value,q.ans)&&typeof a.help==='boolean'&&date(a.date))
  }
  if(r.testDraft!=null){const d=r.testDraft;valid(handTopics[k]&&obj(d)&&typeof d.v==='string'&&d.v.length<=32&&(d.k==null||nat(d.k)&&d.k<3))}
  if(r.checks!=null){valid(!!handTopics[k]&&Array.isArray(r.checks));for(const u of r.checks)valid(obj(u)&&typeof u.v==='string'&&u.v.length<=32&&exactNumber(u.v,u.v)&&nat(u.k)&&u.k<3&&date(u.date))}
  valid(r.say==null||nat(r.say)&&r.say<4)
 }
}
const scTo=(id,k=0)=>'story/'+id+'/'+k;
const scBtn=(a,l,cls='btn flat',attr='')=>`<button type="button" class="${cls}" data-sc="${a}" ${attr}>${l}</button>`;
const scNames=['看生活例子','想通原题','换条件练','动手验证','独立挑战'];
function scGuide(i,k){
 const c=storyGuide[i],ex=storyDrill[i],row=scScore(i),n=scIds.indexOf(i),order=handTopics[i]?[0,3,1,2,4]:[0,1,2],cur=[c.head,c.title,ex.title,handTopics[i]?.title,'换个情境，讲讲理由'][k];
 const tab=s=>go(scTo(i,s),`<i>${order.indexOf(s)+1}</i>${scNames[s]}`,(s===k?'sc-on':'')+' sc-tab');
 const pv=idx=>idx<0||idx>=scIds.length?'':`<a href="#${scTo(scIds[idx])}" class="sc-step" title="第 ${scIds[idx]} 题" aria-label="${idx<n?'上一题':'下一题'}">${ico(idx<n?'prev':'next')}</a>`;
 app.innerHTML=`<section class="sc-page" id="scPage">
 <div class="sc-top"><div class="sc-title"><a class="sc-return" href="#paper/${i}">${ico('prev')}原卷第 ${i} 题</a>
 <h1>${cur}</h1>${i===27?tag('自选拓展',true):''}</div><div class="sc-pick">${pv(n-1)}<select id="scCh" aria-label="切换动画课堂">${scIds.map(d=>`<option value="${d}" ${d===i?'selected':''}>${d} · ${storyGuide[d].scene}${scScore(d).both?'　✓':''}</option>`).join('')}</select>${pv(n+1)}</div></div>
 <div class="sc-strip">${order.map(tab).join('')}<a href="#gaps" class="sc-supp">查缺补漏 ${ico('next')}</a></div>
 <div id="scBody"></div></section>`;
 $('scCh').onchange=e=>location.hash=scTo(+e.target.value);
 if(k===3){pauseForHelp(i);handPanel(i)}else if(k===4)handCheck(i);else if(k===2)scChallenge(i);else{if(k===1)pauseForHelp(i);scLesson(i,k)}
}
let scStopper=null;
function stopScene(){if(scStopper)scStopper();scStopper=null}
window.addEventListener('pagehide',stopScene);
const scBefore={
  1:'每个选项都读一遍。哪个在说两边相等？',
  6:'给最后一组补上两个空位，组数会变吗？',
  10:'钟面一圈是 60 分钟。25 分钟占这一圈的几分之几？',
  12:'把一个 0.125 和一个 −8 配成一对，能配几对？',
  15:'两段距离加起来是 0，每一段可能大于 0 吗？',
  16:'绝对值外还有一个负号。两个数都在 0 的哪一边？',
  17:'第一个正方形摆好了，还要再摆几个？',
  18:'点刚好在端点时，两段距离加起来还是 5 吗？',
  21:'指数 2 紧跟着谁？前面的负号也一起平方吗？',
  24:'沿着右边从上往下看，空白三角形的高有多长？',
  25:'要算到周四收盘，表格里哪一天的变化可以先遮住？',
  26:'经过 A 点后还要回公司，最后一段有多远？',
  27:'四个相同的数排成一行，中间能放几个除号？'
};
function storyMistake(i){
 const parts=recFor(i).parts,order=focusIndices(i);
 const ids=[...order,...rqs(i).map((_,j)=>j).filter(j=>!order.includes(j))];
 const misses=ids.flatMap(j=>{
  const tries=parts[j]?.tries,miss=tries?.findLast(t=>!t.ok);
  return miss?[{j,miss,solved:!!tries.at(-1).ok}]:[]
 });
 return misses.find(v=>!v.solved)||misses[0]
}
function scLesson(i,k){
 const c=storyGuide[i],q=scData(i),id=(k?'t':'g')+i,[duration,cues]=scClips[id],stage=k?'原题点拨':'生活动画',jump=!k&&handTopics[i]?3:k+1,next=go(scTo(i,jump),scNames[jump]+' '+ico('arrow'),'primary'),last=q.pick.at(-1),clock=x=>'0:'+String(Math.floor(x+1e-6)).padStart(2,'0');
 let playRequest=0,playFailed=false,unveiled=false,audio=null,raf=0,gone=false,atGate=false,passed=!!last,rate=deskSpeed,ratio=0,lastTime=-1,subtitle=-1,quiet=false;
 
 $('scBody').innerHTML=`<div class="sc-split">
 <section class="sc-screen" id="scScreen">
 <div class="sc-media"><div class="sc-cap"><b><i></i>${stage}　/　${k?nameOf(i):c.scene}</b><span>${k?'回到卷面':'听到问题会停一下'}</span></div>
 <div id="scImage">${storyFrame(i,0,k)}</div><div class="sc-text" id="scText">${cues[0][1]}</div></div>
 <div class="sc-controls">
 <div class="sc-scrub"><input id="scSeek" aria-label="调整动画进度" type="range" min="0" max="1000" value="0" step="1">${k?'':`<span style="left:${c.stop*100}%" title="问题暂停点"></span>`}</div>
 <div class="sc-control-row">${scBtn('play',ico('play')+'播放动画','btn primary','id="scPlay"')}${scBtn('restart',ico('scRedo')+'重播','btn flat')}<time id="scTime">0:00 / ${clock(duration)}</time><div class="sc-spacer"></div>
 ${scBtn('back',ico('prev')+'前一句','btn flat','aria-label="回听前一句"')}${ratePick()}${scBtn('enlarge',ico('wide'),'sc-expand','title="放大画面" aria-label="放大画面"')}</div></div>
 </section><aside class="sc-ask" id="scAsk"></aside></div>
 <div class="sc-below"><details><summary>${ico('book')} 看讲稿，点一句回听</summary><div>${cues.map(([start,line],idx)=>scBtn('line-'+idx,'<time>'+clock(start*duration)+'</time><zx-line>'+sheetMath.html(line,true)+'</zx-line>','sc-row')).join('')}</div></details>
 <div class="sc-links">${deskLabs.includes(i)?go('paper/'+i+'/lab',ico('hand')+'动手试试','flat'):''}${go('gap/'+i,'找错因','flat')}${go('lesson/'+i,'听完整解题步骤','flat')}</div></div>`;
 const page=$('scPage'),main=$('scImage'),seek=$('scSeek'),control=$('scPlay'),caption=$('scText'),side=$('scAsk');
 function right(){
  const rec=scData(i),answer=rec.pick.at(-1)?.k,has=answer!==undefined,correct=answer===c.answer;
  if(k){
   const prev=storyMistake(i),oops=prev?.miss,pick=rec.pick.at(-1);
   if(!unveiled){
    sheetMath.set(side,`<div class="sc-eyebrow">${ico('hint')} 带着问题看动画</div><h2>${scBefore[i]}</h2><div class="sc-orig">${i===27?'练习规则　四个相同的非零数从左向右依次相除。这里只验证规则，不猜测照片上模糊的上标。':i===25?'上周五每股 20 元。周一至周五的涨跌依次为 ＋4、−2、＋4.5、−2.5、−3 元。求周四收盘价。':originalPrint(i)}</div><div class="sc-bottom">${scBtn('open','揭开原题方法 '+ico('next'),'btn primary')}${go(scTo(i,2),'先试新题','flat')}</div>`);
    return
   }
   sheetMath.set(side,`<div class="sc-eyebrow">${ico('hint')} 从例子到原题</div>
   <h2>${c.title}</h2><p>${c.connect}</p>
   <div class="sc-math">${c.method}</div>
   ${oops?`<div class="sc-note"><b>${prev.solved?'已经订正':'再看这一步'} · ${esc(rqs(i)[prev.j].label)}</b><p>当时填了 ${esc(sheetMath.answer(oops.value))}。${esc(deskHint(i,oops,rqs(i)[prev.j],prev.j))}</p></div>`:pick&&pick.k!==c.answer?`<div class="sc-note"><b>刚才猜了「${esc(c.options[pick.k])}」</b><p>${esc(c.explain[pick.k])}</p></div>`:`<div class="sc-note"><b>讲给家长听</b><p>${gapBank[i].ask}</p></div>`}
   <div class="sc-bottom">${next}${prev?go('paper/'+i+'/part-'+prev.j,prev.solved?'回看订正':'订正这一步','flat'):go('paper/'+i,'重做原题','flat')}</div>`);
   return
  }
  sheetMath.set(side,`<div class="sc-eyebrow">${ico('hint')} ${atGate?'停一停，轮到你想了':has?'先猜，再验证':'先猜一猜'}</div><h2>${c.ask}</h2>
  <div class="sc-options">${c.options.map((o,n)=>scBtn('pick-'+n,`<b>${'ABC'[n]}</b><span>${o}</span>${answer===n&&correct?ico('check'):''}`,'sc-choice '+(answer===n?correct?'sc-right':'sc-wrong':''),`aria-pressed="${answer===n}"`)).join('')}</div>
  <div class="sc-feedback ${has?correct?'sc-yes':'sc-no':''}" role="status">${has?`<b>${correct?(rec.pick[0].k===c.answer?'想对了':'这次想通了'):'再看一个地方'}</b><p>${c.explain[answer]}</p>`:atGate?'挑一个答案，或者继续看动画验证。':'先选一个答案，再看动画验证。'}</div>
  <div class="sc-bottom">${has&&!correct?scBtn('watch','再看关键一步 '+ico('play'),'btn primary'):has&&!ratio?scBtn('play',ico('play')+'看动画验证','btn primary'):atGate?scBtn('skip','继续看动画 '+ico('play'),'btn primary'):next}${has&&!correct||has&&!ratio?go(scTo(i,jump),scNames[jump],'flat'):atGate?go(scTo(i,jump),scNames[jump],'flat'):!has?scBtn('skip','先看动画','btn flat'):''}</div>`);
 }
 function paint(f,force=false){
  ratio=Math.max(0,Math.min(1,f));const time=ratio*duration;
  if(force||Math.abs(time-lastTime)>.032){lastTime=time;main.innerHTML=storyFrame(i,ratio,k)}
  let j=Math.max(0,cues.findLastIndex(x=>x[0]<=ratio));
  if(j!==subtitle||force){
   subtitle=j;sheetMath.put(caption,cues[j][1],true);
   for(let [idx,b] of page.querySelectorAll('.sc-row').entries())b.classList.toggle('speaking',idx===j)
  }
  seek.value=Math.round(1000*ratio);seek.style.setProperty('--now',100*ratio+'%');$('scTime').textContent=clock(time)+' / '+clock(duration);
  const spokenTime=Math.floor(time)+' 秒，共 '+Math.floor(duration)+' 秒';
  if(seek.getAttribute('aria-valuetext')!==spokenTime)seek.setAttribute('aria-valuetext',spokenTime)
 }
 function sync(){
  if(gone)return;
  const running=audio&&!audio.paused&&!audio.ended;
  control.innerHTML=ico(running?'pause':'play')+(running?'暂停':audio?.ended?'再看一遍':atGate?'继续验证':ratio>.002?'继续播放':'播放动画');
  control.setAttribute('aria-pressed',String(!!running));
 }
 function pause(){playRequest++;if(audio)audio.pause();cancelAnimationFrame(raf);sync()}
 function tick(){
  if(gone||!audio||audio.paused)return;
  const f=audio.currentTime/(audio.duration||duration);
  if(!k&&f>=c.stop&&!passed){
   passed=true;atGate=true;pause();paint(c.stop,true);right();sync();
   if(page.classList.contains('sc-cinema'))wide(false);side.classList.add('sc-gate');return
  }
  paint(f);raf=requestAnimationFrame(tick)
 }
 function wide(v){
  page.classList.toggle('sc-cinema',v);document.body.classList.toggle('sc-open',v);
  const b=page.querySelector('.sc-expand');
  b.title=v?'退出放大':'放大画面';b.setAttribute('aria-label',b.title);b.innerHTML=ico(v?'close':'wide');
  [side,document.querySelector('header'),page.querySelector('.sc-top'),page.querySelector('.sc-strip'),page.querySelector('.sc-below'),document.querySelector('footer')].forEach(el=>{if(el)el.inert=v});
  if(v)b.focus()
 }
 function getAudio(){
  if(!audio){
   audio=new Audio(voices[id]);audio.playbackRate=rate;
   audio.onplay=()=>{if(!gone){cancelAnimationFrame(raf);sync();tick()}};
   audio.onended=()=>{if(!gone){unveiled=true;paint(1,true);sync();right();if(page.classList.contains('sc-cinema'))wide(false)}}
  }
  return audio
 }
 function play(from){
  if(gone)return;
  const a=getAudio();
  if(from!=null||a.ended){let f=from??0;a.currentTime=(a.duration||duration)*f;paint(f,true);passed=!!scData(i).pick.length||f>=c.stop||quiet}
  if(atGate){passed=true;atGate=false}
  side.classList.remove('sc-gate');a.playbackRate=rate;
  const request=++playRequest;
  a.play().then(()=>{
   if(gone||a.paused||request!==playRequest)return;
   if(playFailed){playFailed=false;paint(ratio,true)}
   sync();right()
  },error=>{
   if(gone||request!==playRequest||error.name==='AbortError')return;
   playFailed=true;caption.textContent='未能播放声音。可以拖动进度条看图，并展开下方讲稿。';sync()
  })
 }
 function toggle(){if(audio&&!audio.paused)pause();else play()}
 function handle(a){
  if(a==='open'){unveiled=true;right()}if(a==='play')toggle();
  if(a==='restart'){unveiled=false;right();play(0)}
  if(a==='skip'){quiet=true;passed=true;if(audio?.paused!==false)play()}
  if(a==='watch'){passed=true;play(Math.max(0,c.stop-.202))}
  if(a==='back')play(cues[Math.max(0,subtitle-1)][0]);
  if(a==='enlarge')wide(!page.classList.contains('sc-cinema'));
  if(a.startsWith('line-'))play(cues[+a.slice(5)][0]);
  if(a.startsWith('pick-')){
   let n=+a.at(-1),r=scEnsure(i);
   if(r.pick.at(-1)?.k===n)return;
   if(audio&&!audio.paused)pause();
   r.pick.push({k:n,date:day()});save();passed=true;const cont=atGate&&n===c.answer;atGate=false;
   side.classList.remove('sc-gate');right();sync();
   if(cont)play()
  }
 }
 page.onclick=e=>{const b=e.target.closest('[data-sc]');if(b)handle(b.dataset.sc)};
 page.querySelector('.dc-rate').onchange=e=>{rate=deskSpeed=+e.target.value;if(audio)audio.playbackRate=rate};
 seek.oninput=()=>{const a=getAudio(),f=+seek.value/1000;passed=!!scData(i).pick.length||f>=c.stop;atGate=false;a.currentTime=f*(a.duration||duration);paint(f,true);sync()};
 const onkey=e=>{if(e.key==='Escape'&&page.classList.contains('sc-cinema'))wide(false);else if(e.code==='Space'&&!e.target.closest('input,select,button,a,summary,textarea')){e.preventDefault();toggle()}};
 document.addEventListener('keydown',onkey);
 scStopper=()=>{gone=true;cancelAnimationFrame(raf);if(audio){audio.onplay=audio.onended=null;audio.pause()}wide(false);document.removeEventListener('keydown',onkey)};
 paint(0,true);right();sync()
}

paths.scRedo='M3 11a9 9 0 1 1 2.6 7M3 4v7h7';
function scCompare(i){
 const r=scScore(i),a=r.r.a.tries[0],b=r.r.b.tries[0],d=storyDrill[i];
 if(!a||!b)return '';
 if(r.stuck>=0&&r.both===false&&a.ok&&b.ok)return '首答正确，重做时遇到困难。请孩子边画边讲，看看是哪一步改变了。';
 if(r.clean)return '这两题都是自己第一次答对的。试着把改动的条件说给家长听。';
 if(a.ok&&!a.help&&!b.ok&&exactNumber(a.value,b.value))return '甲题第一次答对，乙题填了和甲相同的数。看看两题中决定做法的那几个字。';
 if(a.ok&&!a.help&&!b.ok)return '甲题独立做对，乙题第一次没对。重点说说变动的条件怎样影响结果。';
 if(!a.ok&&!b.ok)return '两题第一次都没答对。可以先画出共同条件，再用两种颜色标出不同之处。';
 if(!a.ok&&b.ok&&!b.help)return '换了条件的乙题独立做对了。回头用乙题的方法验一验甲题。';
 return '有一步看过提示或订正过。过两天再试一道新题，看看能不能自己做出来。'
}
function scChallenge(i){
 const d=storyDrill[i],el=$('scBody');
 sheetMath.set(el,`<div class="sc-shared"><div><span>同一个情境</span><h2>${d.stem}</h2></div><b>分别作答，找出变动的条件</b></div>
 <div class="sc-pair"><section id="sa" class="sc-card"></section><section id="sb" class="sc-card"></section></div>
 <div id="scReview"></div>`);
 function card(k){
  const r=scData(i)[k],c=d[k],tr=r.tries,a=tr[0],last=r.again?undefined:tr.at(-1),done=last?.ok,host=$('s'+k);
  const why=last&&!done?Object.entries(c.wrong).find(([v])=>exactNumber(v,last.value))?.[1]||c.tip:'';
  sheetMath.set(host,`<div class="sc-cardtop"><strong>${k==='a'?'甲':'乙'}</strong><span>${done?a.ok&&!a.help?'首答正确':a.ok?'提示后答对':'订正正确':last?'看看哪里不同':tr.length?'重新想一遍':'先自己试试'}</span></div>
   <h2>${c.q}</h2>
   ${done?`<div class="sc-solved"><b>${ico('check')}${esc(sheetMath.answer(last.value))} ${c.unit}</b><p>${c.why}</p></div>
   <div class="sc-cardctrl">${a.ok?'':`<small>保留首答　${esc(sheetMath.answer(a.value))}</small>`}${scBtn('again','再做一次')}</div>`:
   `<form><label class="sc-input"><input type="text" required name="value" maxlength="32" value="${esc(r.draft||'')}" aria-label="${k==='a'?'甲':'乙'}题答案" placeholder="分数用 / 输入，整数后可加空格" autocomplete="off"><span>${c.unit}</span></label>
    ${last||r.hint?`<div class="sc-support" role="status">${last?'刚才填了 '+esc(sheetMath.answer(last.value))+'。'+esc(why):c.tip}${scLens(i,k)}${r.see?'<p>验算　'+c.why+'</p>':''}</div>`:''}
   <div class="sc-cardctrl"><button class="btn primary" type="submit">${last?'再核对一次':'核对答案'} ${ico('arrow')}</button>${last?!r.see?scBtn('see','看验算'):'' :r.hint?'':scBtn('hint',ico('hint')+'给我提示')}${r.see||r.hint?'<small>已用辅助</small>':''}</div></form>`}`);
  scWireLens(host,i,k);
  const form=host.querySelector('form');
  if(form){
   const field=form.elements.namedItem('value');
   field.oninput=()=>{field.setCustomValidity('');scEnsure(i)[k].draft=field.value;save()};
   form.onsubmit=e=>{
    e.preventDefault();const x=field.value.trim();
    if(!exactNumber(x,x)){field.setCustomValidity(sheetMath.inputNumber(x).error);field.reportValidity();return}
    const p=scEnsure(i)[k],ok=exactNumber(x,c.ans);
    p.tries.push({value:x,ok,help:!!(p.tries.length||p.hint||p.see),date:day()});p.draft='';p.again=false;
    save();card(k);summary();
    if(scScore(i).both)$('scReview').scrollIntoView({block:'nearest'})
   }
  }
  host.onclick=e=>{
   const a=e.target.closest('[data-sc]')?.dataset.sc;
   if(!['again','hint','see'].includes(a))return;
   let row=scEnsure(i)[k];row[a]=true;if(a==='again'){row.see=false;row.hint=false;row.draft=''}
   save();card(k);summary();host.querySelector('input')?.focus({preventScroll:true})
  }
 }
 function summary(){
  const r=scScore(i),rec=scData(i),show=r.both&&!rec.a.again&&!rec.b.again;
  const loop=`<div class="sc-cardctrl">${go(scTo(i,1),'再看一次原理','flat')}${go('gap/'+i,'查缺补漏','flat')}</div>`;
  sheetMath.set($('scReview'),show?`<section class="sc-done"><div class="sc-conclusion"><h3>${ico('hint')} 只改了什么？</h3><p>${d.change}</p><p class="sc-record">${scCompare(i)}</p></div>
   <div class="sc-tell"><h3>讲给家长听</h3><p>${d.ask}</p><label>这次说清楚了吗？<select id="scTell">${['还没讲','独立讲清','提醒后讲清','需要再看'].map((s,n)=>`<option value="${n}" ${rec.say===n?'selected':''}>${s}</option>`).join('')}</select></label></div></section>
   <div class="sc-last">${loop}<div class="sc-cardctrl">${go('report','查看记录','flat')}${handTopics[i]?go(scTo(i,4),'独立挑战 '+ico('arrow'),'primary'):go('train/'+i,'再试一道新题 '+ico('arrow'),'primary')}</div></div>`:
   `<div class="sc-last"><span>两题做对后，一起比较方法。每道题都保留首次提交。</span>${loop}</div>`);
  if(show)$('scTell').onchange=e=>{scEnsure(i).say=+e.target.value;save()};
 }
 card('a');card('b');summary()
}
function scFamily(){
 const results=scIds.map(scScore).filter(s=>s.started),stats=results.filter(s=>s.i!==27);
 if(!results.length)return '';
 const stuck=stats.filter(s=>s.stuck>=0),pairs=stats.filter(s=>s.both);
 return `<section class="dc-digest gt-report sc-parent"><div class="spread"><h2>动画课堂 · 换条件练习</h2>${go(scTo(stuck[0]?.i||results[0].i,2),'回课堂 '+ico('next'),'flat')}</div>
 <p class="sub">完成 ${pairs.length} / 12 组，其中两题都独立首答正确 ${pairs.filter(s=>s.clean).length} 组。动画里的预测只用来讨论，不计入练习。第 27 题自选。</p>
 ${results.sort((a,b)=>Number(b.stuck>=0)-Number(a.stuck>=0)).map(s=>{
  const {i,r}=s,c=storyGuide[i],d=storyDrill[i],pred=s.first;
  return `<details><summary><b>第 ${i} 题　${d.title}${i===27?'（自选）':''}</b><span>${r.checks?.length?'新题 · '+hpVerdict(i,r.checks.at(-1)):s.msg}</span></summary>
  ${pred?`<p>${c.ask}　最初选择「${esc(c.options[pred.k])}」。${esc(c.explain[pred.k])}</p>`:''}
  <p><b>换题条件　</b>${d.stem}</p>
  ${['a','b'].map((k,j)=>{const z=r[k],a=z.tries[0],last=z.tries.at(-1);
   const cue=a&&!a.ok?(Object.entries(d[k].wrong).find(([v])=>exactNumber(v,a.value))?.[1]||d[k].tip):null;
   return `<p><b>${j?'乙':'甲'}　</b>${d[k].q}　${a?'首答 '+esc(sheetMath.answer(a.value))+(a.ok?' ✓':' ✕')+(a.help?'（已用辅助）':'')+(a!==last?'，最近 '+esc(sheetMath.answer(last.value))+(last.ok?' ✓':' ✕'):''):'未提交'}${cue?'<span class="sc-reportcue">可以追问　'+esc(cue)+'</span>':''}</p>`}).join('')}
  <div class="gt-parent-prompt"><b>${scCompare(i)||'这组还没做完，先听听孩子怎么想。'}</b><p>${d.change}</p><p>可以问孩子　${d.ask}</p>${r.say?'<p>口述记录　'+['','独立讲清','提醒后讲清','需要再看'][r.say]+'</p>':''}</div><p class="sc-coach"><b>听孩子怎么讲　</b>${esc(scListen[i])}</p>${handFamily(i,r)}${go(scTo(i,2),'查看两道题','flat')}${go(scTo(i,1),'重听原理','flat')}</details>`
 }).join('')}</section>`
}
function scStart(i){return `<a class="sc-led" href="#story/${i}/0">${ico('play')}动画课堂</a>`}


paths.screen='M3 4h18v13H3ZM8 21h8m-4-4v4M10 8l5 2.5-5 2.5Z';
const films=[
 ['01','认识数量与单位','第 1、6、10 题','2 分 45 秒','从价签、游船和钟表出发，学会找准数量和单位。',[[1,'文具店的价签',0],[6,'游船上的空位',62.9],[10,'跑步机上的小数',110.45]]],
 ['02','读懂负号与乘方','第 12、15、16、21 题','3 分 48 秒','跟着箭头、棋子和潜水员，比较方向、距离和大小。',[[12,'会掉头的箭头',0],[15,'两个棋子各自回家',61.45],[16,'潜水员离水面多远',114.15],[21,'平方复印机',175.1]]],
 ['03','从表格和路线读题','第 25、26、27 题','2 分 49 秒','找准时间，区分位置和路程。最后一题可以选做。',[[25,'书架上的借还记录',0],[26,'骑车与里程表',64.35],[27,'果汁怎么分（选做）',117.9]]],
 ['04','从图形找规律','第 17、18、24 题','2 分 31 秒','数一数桌缝，走一走数轴，看看阴影面积怎么变。',[[17,'拼方桌与摆小棒',0],[18,'两棵树之间的距离',47.95],[24,'会变的阴影',99.35]]]
];
function filmLibrary(key){
 const ix=films.findIndex(v=>v[0]===key),n=ix<0?0:ix,[num,title,pages,timer,sub,lessons]=films[n];
 const cover=[handArt(6,2,2),handArt(16,3,3),handArt(26,15,2),storyShape(17,.97,0)][n];
 const poster='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 529" font-family="Microsoft YaHei, sans-serif"><rect width="940" height="529" fill="#fffdf6"/><g transform="translate(90 84)">${cover}</g></svg>`);
 const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 app.innerHTML=`<div class="movie-head"><h1>${title}</h1><p>${sub}</p>${go('story/'+lessons[0][0],'去动画课堂 '+ico('next'),'flat')}</div>
 <div class="movie-layout"><section><video id="filmPlayer" aria-label="${title}" controls playsinline preload="metadata" poster="${poster}" src="video/lesson-${num}.mp4?v=eq2"></video>
 <p id="filmStatus" role="status"></p></section>
 <aside><section class="movie-chapters sheet" aria-label="按题播放"><div class="spread"><h2>按题播放</h2><span>${timer}</span></div>
 ${lessons.map(([q,t,at])=>`<div class="film-row"><button type="button" data-film-at="${at}" aria-label="从 ${stamp(at)} 播放第 ${q} 题，${t}"><time>${stamp(at)}</time><span>第 ${q} 题　${t}</span></button><a href="#${scTo(q,handTopics[q]?3:2)}" aria-label="动手练第 ${q} 题">动手练 ${ico('next')}</a></div>`).join('')}</section>
 <div class="film-list"><h2>全部视频</h2>${films.map(([id,name,t,d],j)=>`<a href="#films/${id}" ${j===n?'aria-current="page"':''}><span>${id}</span><div><b>${name}</b><small>${t}　·　${d}</small></div>${ico(j===n?'play':'next')}</a>`).join('')}</div></aside></div>`;
 const player=$('filmPlayer');
 const fail=()=>{$('filmStatus').innerHTML=`如播放遇到问题，可<a href="video/lesson-${num}.mp4?v=eq2">直接打开这段视频</a>。`};
 player.onerror=fail;
 const buttons=[...app.querySelectorAll('[data-film-at]')];
 function watch(){
  const current=buttons.filter(b=>Number(b.dataset.filmAt)<=player.currentTime+.015).at(-1);
  for(const b of buttons){
   if(b===current)b.setAttribute('aria-current','time');else b.removeAttribute('aria-current')
  }
 }
 player.ontimeupdate=player.onseeked=watch;watch();
 for(const b of buttons)b.onclick=()=>{
  player.currentTime=+b.dataset.filmAt;watch();
  player.play().catch(e=>{if(player.isConnected&&e.name!=='AbortError')fail()})
 };
}

// Collect the next action from saved work without changing first attempts or scheduling proof.
function studyPath(){
 const papers=practiceExam.history(),plan=practiceExam.revisionPlan(papers),today=day(),pending=[];
 const put=(i,date,source,title,ask,cta,to,extra={})=>{
  if(i!==27)pending.push({i,date,source,title,ask,cta,to,...extra})
 };
 for(const w of plan.items){
  if(!['wrong','help'].includes(w.kind))continue;
  for(const source of w.sources||[{code:w.code,j:w.j,date:w.last}]){
   const p=papers.find(q=>q.code===source.code);if(!p)continue;
  for(const t of practiceExam.reviewTasks(p)){
   const j=practiceExam.partNo(p,t);
   if(j!==source.j||(source.t!=null&&source.t!==t)||p.rows[j][0]!==w.i||!['new','miss'].includes(practiceExam.taskStatus(p,t)))continue;
   const step=practiceExam.focusSteps[practiceExam.taskKey(p,t)],help=practiceExam.taskHelp(p,t);
   put(w.i,source.date,'纸卷第 '+practiceExam.taskLabel(p,t)+' 题 · '+(help?'提示后答对':'待订正'),
     step?.[0]||nameOf(w.i),step?.[2]||oral[w.i],'换题自测','',{code:p.code,task:t,help})
   }
  }
 }
 for(const i of nums){
  if(i===27)continue;
  const parts=state[paperKey]?.data?.[i]?.parts||{};
  for(const [n,p] of Object.entries(parts)){
   const a=p.tries?.at(-1),r=rqs(i)[+n];
   if(!a||a.ok||!r||r.optional)continue;
   put(i,a.date,'原题重做 · '+r.label.replace(' · 圈记',''),nameOf(i),oral[i]||guide[i].trap,'再做这一问','paper/'+i+'/part-'+n)
  }
  if(!core.includes(i))continue;
  for(const s of gapSummary(i).steps)if(s.err)
   put(i,s.last.date,'查缺补漏 · 第 '+(s.j+1)+' 步',s.c.skill,s.j?followQuestions[i][s.j-1]:gapBank[i].ask,'订正这一步','gap/'+i+'/'+s.j);
  const row=scScore(i),lastCheck=row.r.checks?.at(-1);
  if(lastCheck&&handTopics[i]&&!hpClass(i,lastCheck).every(Boolean))
   put(i,lastCheck.date,'独立挑战 · '+hpVerdict(i,lastCheck),handTopics[i].title,handTopics[i].quiz[6],'再想想理由',scTo(i,4));
  for(const k of ['a','b']){
   const a=row.r[k].tries.at(-1);
   if(a&&!a.ok)put(i,a.date,'动画课堂 · '+(k==='a'?'甲题':'乙题'),storyDrill[i].title,storyDrill[i][k].tip,'重做换条件题',scTo(i,2))
  }
  const st=status(i),log=listFor(i),train=log.at(-1);
  const batches=state.mixes||[],j=batches.findLastIndex(batch=>batch.some(r=>r.id===i));
  const quiz=batches[j]?.find(r=>r.id===i);
  if(quiz?.marks&&!quiz.ok&&!quiz.corrected&&(!train||quiz.time>train.time))
   put(i,quiz.date,'三题小测 · 第 '+(j+1)+' 次',nameOf(i),gapRetell(i,quiz.seed,false),'回到这道题','review/'+i+'/mix-'+j);
  if(train?.marks&&!train.ok&&!train.corrected&&!st.again&&st.due>today)
   put(i,train.date,'专项练习 · 首答有误',nameOf(i),gapRetell(i,train.seed,false),'重新订正','review/'+i+'/train-'+(log.length-1));
  if(st.again)put(i,related(i)[0].date,'学校记录 · 同类题又错了',nameOf(i),oral[i],'换题再试','train/'+i);
  else if(st.active)put(i,st.date||today,'专项练习 · 未提交',nameOf(i),'先自己写出下一步，再对照提示检查。','继续作答','train/'+i,{help:true})
 }
 for(const [id,record] of Object.entries(state.basics||{})){
  const i=parseInt(id,10);if(!basicsBank[id]||!nums.includes(i))continue;
  for(const [k,attempts] of Object.entries(record)){
   const a=attempts.at(-1);if(!a||a.ok)continue;
   put(i,a.date,'补基础 · '+basicLabels[k],basicsBank[id][0],basicsBank[id][1],'回到这一步','paper/'+i+'/base-'+a.part+'-'+k)
  }
 }
 pending.sort((x,y)=>Number(!!x.help)-Number(!!y.help)||y.date.localeCompare(x.date));
 const pool=priority(),next=pool[0],soon=core.map(status).filter(s=>s.due>today).sort((a,b)=>a.due.localeCompare(b.due))[0];
 const todo=pending.slice();
 if(!next?.again&&!next?.active&&!listFor(next?.i).length&&plan.ready.length){
  const w=plan.ready[0];
  todo.push({i:w.i,title:w.focus?practiceExam.focusSteps[w.focus][0]:nameOf(w.i),source:'纸卷复测 · 已到期',ask:'换一道新题，先不看提示。做完请家长按实际作答日期批改。',cta:'选择复测题',paper:true})
 }
 for(const s of pool){
  const i=s.i,retry=s.again||s.active||listFor(i).length;
  if(todo.some(a=>a.i===i))continue;
  todo.push({i,title:nameOf(i),source:retry?s.txt:'12 月月考 · '+dotLabel(i),ask:oral[i],cta:retry?'独立试一试':'看动画讲解',to:retry?'train/'+i:scTo(i),initial:!retry})
 }
 const week=weekNow();
 const mixed=!!todo[0]?.initial&&week>=3&&week<=4&&!pool.some(s=>s.phase>0||s.again)&&
   !state.attempts.some(a=>a.date===today&&!a.extra&&a.id!==27)&&
   !(state.mixes||[]).some(batch=>batch.some(a=>a.date===today));
 return {pending,todo,papers,plan,soon,pool,mixed}
}
function studyButton(a,label=a.cta,style='primary'){
 const content=esc(label)+' '+ico('arrow');
 if(a.to)return go(a.to,content,style);
 return `<button type="button" class="btn ${style}" ${a.paper?'data-plan-open':`data-review-code="${a.code}" data-review-task="${a.task}"`}>${content}</button>`
}
const paperShelf=(code='',label='我的试卷')=>`<button type="button" class="btn shelf-link" data-papers-open="${code}">${ico('book')}${label}</button>`;
function paperLine(papers){
 const toCheck=papers.find(practiceExam.paperDateToCheck);
 if(toCheck)return `<div class="paper-line"><div><h3>数学家庭卷</h3><p class="small">卷号 ${toCheck.code} · 作答日期待核对，原批改已保留。</p></div><div class="row wrap">${practiceExam.launch()}${paperShelf(toCheck.code,'核对日期')}</div></div>`;
 const draft=papers.slice().reverse().find(p=>p.partDraft),toDo=papers.filter(p=>p.missed===null).length;
 return `<div class="paper-line"><div><h3>数学家庭卷</h3><p class="small">${draft?'卷号 '+draft.code+' · '+practiceExam.paperResult(draft):papers.length?'已保存 '+papers.length+' 套，'+(toDo?toDo+' 套待批改':'均已批改'):'按月考圈题或近期错题出卷，学生卷和答案可分开打印。'}</p></div><div class="row wrap">${practiceExam.launch()}${paperShelf(draft?.code,draft?'继续批改':'我的试卷')}</div></div>`
}
function recommendation(path){
 if(path.mixed)return `<div><h2>换个问法，做一次三题小测</h2><p>先独立完成，再看讲解。今天的小测做过一次就够了。</p></div>${go('mix','开始三题练习 '+ico('next'))}`;
 const a=path.todo[0],soon=path.soon;
 const en=englishDesk.needs()[0];
 if(!a&&en){
  const q=englishDesk.forKey(en.key);
  return `<div><h2>接下来 · 英语 Unit ${q.n} · ${englishDesk.names[q.mode]}</h2><p>目前没有到期的数学专项。${en.wrong?'先订正':'英语复习'} · ${esc(q.title)}</p></div>${go(englishDesk.retryRoute(en.key),'开始英语复习')}`
 }
 return a?`<div><h2>${a.initial?'一起看':'先看'}数学第 ${a.i} 题 · ${esc(a.title)}</h2><p>${esc(a.source)}　${esc(a.ask)}</p></div>${studyButton(a,a.cta,'')}`:
 `<div><h2>今天的数学专项练习已完成</h2><p>${soon?'下次在 '+md(soon.due)+' 复习第 '+soon.i+' 题。':'可以回看重做记录，看看还有哪一步需要讲给家长听。'}</p></div>${go('overview','回看月考')}`
}
// Parent views separate school results from practice on this device.
function reportHeader(section){
 const active=section==='english'||section==='school'?section:'';
 const tabs=[['','学习概览'],['english','英语复习'],['school','各科成绩']];
 return lead('家长报告',active==='school'?'按科目回看考试。点记录可核对备注和日期。':active?'看孩子第一次怎样作答，过几天还能不能独立完成。':'先看孩子卡在哪一步，再听孩子把理由讲出来。',
   `<div class="fr-actions"><div role="group" aria-label="报告栏目">${tabs.map(([k,t])=>`<a href="#report${k?'/'+k:''}" ${active===k?'aria-current="page"':''}>${t}</a>`).join('')}</div>${go('log/new',ico('plus')+'记录新表现')}</div>`)
}
function schoolView(){
 const records=state.extra.slice().sort((a,b)=>b.date.localeCompare(a.date)||b.stamp-a.stamp);
 const subjects=[...new Set(records.map(r=>r.subject))];
 const filters=(list,h)=>list.map(x=>`<option value="${esc(x)}" ${x===h?'selected':''}>${esc(x)}</option>`).join('');
 const preferred=records.find(r=>r.kind==='考试'&&r.date<=day())?.subject||subjects[0];
 app.innerHTML=reportHeader('school')+`<div class="sheet fr-panel">
  <div class="spread"><h2>校内考试</h2>${subjects.length?`<label>科目　<select id="frSubject">${filters(subjects,preferred)}</select></label>`:''}</div>
  <div id="frScores" aria-live="polite"></div></div>
  <div class="sheet fr-panel"><div class="spread"><h2>同科目学习记录</h2>${go('log','全部档案 '+ico('next'),'flat')}</div><div id="frNotes"></div></div>`;
 function show(){
  const subject=$('frSubject')?.value,items=records.filter(r=>r.subject===subject),exams=items.filter(r=>r.kind==='考试'&&r.date<=day());
  const scored=r=>r.score!==''&&r.score!=null&&+r.total>0&&+r.score>=0&&+r.score<=+r.total;
  const graded=exams.filter(scored),other=items.filter(r=>!scored(r)||r.kind!=='考试'||r.date>day());
  const title=r=>`<a href="#log/edit/${esc(r.id)}" title="核对这条记录">${esc(r.title)}</a>`;
  const bars=graded.map(r=>{
   const percent=+r.score/+r.total*100;
   return `<div class="fr-score"><time>${esc(r.date)}</time><div>${title(r)}${r.note?`<small>${esc(r.note)}</small>`:''}</div><span class="fr-ratio">${esc(r.score)} / ${esc(r.total)}</span><meter min="0" max="100" value="${percent}" aria-label="得分率 ${+percent.toFixed(1)}%"></meter><strong>${+percent.toFixed(1)}%</strong></div>`
  });
  $('frScores').innerHTML=bars.length?`<p class="small">${esc(subject)} · 共 ${bars.length} 次有得分和满分的考试，最新一次在最上面。得分率为得分占满分的百分比，试卷难度可能不同。</p>${bars.slice(0,6).join('')}${bars.length>6?`<details><summary>更早的 ${bars.length-6} 次考试</summary>${bars.slice(6).join('')}</details>`:''}`:
   `<p>${subject?'这门科目暂无得分和满分完整的考试。':'从第一份学校试卷开始。'}在学习档案里选「考试」，填入得分和满分，就可以按日期查看。原卷只有圈记时不估分。</p>${go('log/new','记一次考试','primary')}`;
  const notes=other.map(r=>`<div class="fr-note"><time>${esc(r.date)}</time><span>${esc(r.kind)}${r.date>day()?' · 待到期':''}</span><div>${title(r)}${r.note?`<small>${esc(r.note)}</small>`:''}</div>${r.score!=null&&r.score!==''?`<b>${esc(r.score)} 分</b>`:''}</div>`);
  $('frNotes').innerHTML=notes.length?notes.slice(0,6).join('')+(notes.length>6?`<details><summary>还有 ${notes.length-6} 条记录</summary>${notes.slice(6).join('')}</details>`:''):'<p class="small">这里会保留作业、日常观察和未填完整分数的考试。</p>'
 }
 if($('frSubject'))$('frSubject').onchange=show;
 show()
}
function englishProgressView(){
 const desk=englishDesk,db=state.english||{},now=day(),from=addDays(now,-6);
 const days=Array.from({length:7},(_,i)=>({date:addDays(from,i),items:0,own:0}));
 const groups=new Map();
 for(const k of desk.all){
  const logs=db.log?.[k]||[],mode=k.split('-')[1];
  const seen=new Set();
  for(const a of logs){
   if(a.date<from||a.date>now||seen.has(a.date))continue;
   const slot=days.find(d=>d.date===a.date);if(!slot)continue;
   seen.add(a.date);slot.items++;
   if(a.ok&&!a.help)slot.own++;
   if(!groups.has(mode))groups.set(mode,{mode,items:0,own:0,keys:[]});
   const g=groups.get(mode);g.items++;
   if(a.ok&&!a.help)g.own++;else g.keys.push(k)
  }
 }
 const weak=[...groups.values()].filter(g=>g.keys.length).sort((a,b)=>b.keys.length-a.keys.length);
 const urgent=desk.needs(),pick=urgent.find(s=>s.wrong)||urgent[0];
 const coaching={
  read:'先让孩子指出短文中支持答案的那一句，再请孩子换自己的话说一遍。',
  word:'先听写，再对照例句。把最容易漏掉的字母圈出来，合上后再写一次。',
  phrase:'把搭配作为一整块说出来，再换一个时间或地点造句。',
  order:'让孩子先找出谁做了什么，再把时间和地点放回句子。',
  fill:'先读完整句，圈出主语和表示时间的词，说说为什么这样填。',
  cloze:'前后各读一句。看看上下文给了哪些线索，填好后把整段再读一遍。'
 };
 const total=days.reduce((a,d)=>a+d.items,0),own=days.reduce((a,d)=>a+d.own,0);
 const tip=pick?desk.forKey(pick.key):null,most=weak[0];
 const caption=tip?'Unit '+tip.n+' · '+desk.names[tip.mode]+' · '+tip.title:'';
 const action=tip?go(desk.retryRoute(pick.key),pick.wrong?'先订正这一项':'做一次到期复习','primary'):desk.entry();
 const bar=Math.max(1,...days.map(d=>d.items));
 const sheets=Object.entries(db.sheets||{}).flatMap(([code,r])=>Object.entries(r.grades).map(([date,marks])=>({date,marks,code}))).sort((a,b)=>b.date.localeCompare(a.date));
 app.innerHTML=reportHeader('english')+`<section class="sheet fr-week">
 <div><h2>近 7 天 · 当天首次作答</h2><p class="small">每项每天只看第一次。共 ${total} 次，独立答对 ${own} 次。</p>
 <div class="fr-days">${days.map(d=>`<div><b>${d.items?d.own+' / '+d.items:'—'}</b><div class="fr-track"><span style="height:${d.items/bar*100}%"><i style="height:${d.items?d.own/d.items*100:0}%"></i></span></div><small>${d.date===now?'今天':md(d.date)}</small></div>`).join('')}</div>
 <p class="fr-key"><span>独立答对</span><span>提示后答对或做错</span>　— 未练</p></div>
 <div><h2>${pick?'这次陪孩子练什么':'下一次陪练'}</h2>
 ${most?`<p>近 7 天的「${desk.names[most.mode]}」需要多练。${most.items} 次首答中，有 ${most.keys.length} 次用过提示或做错。</p>`:''}
 <p><b>${caption?esc(caption):total?'今天没有待订正或到期的练习。':'先听一段学过的课文主题短文。'}</b></p>
 <p>${coaching[tip?.mode||most?.mode||'read']}</p>${action}</div></section>
 <section class="sheet fr-panel"><div class="spread"><h2>英语纸卷 · 最近批改</h2>${go('english/1/sheets','全部英语纸卷 '+ico('next'),'flat')}</div>
 ${sheets.slice(0,3).map(({code,date,marks})=>`<a href="#english/${code[0]}/sheet-${code}/${date}" class="fr-result"><time>${date}</time><b>Unit ${code[0]} · ${code}</b><span>${desk.gradeTotals(marks)}</span>${ico('next')}</a>`).join('')||'<p class="small">按卷号录入批改后，可在这里查看需要再练的纸卷题目。线上练习单独统计。</p>'}</section>${desk.family()}`
}
function parentView(section){
 if(section==='english'){englishProgressView();return}
 if(section==='school'){schoolView();return}
 report();familyView();
 app.querySelector('.lead').outerHTML=reportHeader('')
}


function finishMathHome(soon){
 const due=englishDesk.needs(),item=due[0],q=item&&englishDesk.forKey(item.key);
 const next=soon?md(soon.due)+'，复习第 '+soon.i+' 题':'今天没有到期的数学专项';
 const feature=app.querySelector('.feature');
 feature.innerHTML=`<div class="featurecopy"><div class="cap">${item?'接下来 · 六上英语':'数学专项 · 今日已完成'}</div>
  <h2>${q?'Unit '+q.n+' · '+englishDesk.names[q.mode]:'今天的数学专项练完了'}</h2>
  <p>${q?(item.wrong?'先订正':'间隔复习')+' · '+esc(q.title)+'。先试一遍，再看提示。':'给家长讲一道刚做过的题，试试用自己的话说清理由。'}</p>
  <div class="row wrap">${q?go(englishDesk.retryRoute(item.key),'开始英语复习','primary'):go('report','回看学习记录','primary')}${go('plan','看数学安排','flat')}</div></div>
  <div class="fr-finish"><b>数学专项</b><strong>${core.filter(i=>status(i).done).length} / ${core.length}</strong><p>隔周独立通过的题型</p><p>${next}</p></div>`;
 app.querySelector('.nextpanel').innerHTML=`<h2>英语复习</h2><p class="small">${due.length?'先订正 '+due.filter(s=>s.wrong).length+' 项，到期再练 '+due.filter(s=>!s.wrong).length+' 项':'没有到期项目，可以跟读一篇短文。'}</p>${due.slice(0,3).map(s=>{
  const detail=englishDesk.forKey(s.key);
  return `<a class="qrow" href="#${englishDesk.retryRoute(s.key)}"><span class="qno">U${detail.n}</span><span><b>${esc(detail.title)}</b><small>${englishDesk.names[detail.mode]} · ${s.label}</small></span>${ico('next')}</a>`
 }).join('')||englishDesk.entry()}`
}


function familyView(){
 const path=studyPath(),{pending,todo,papers}=path;
 const show=app.querySelector('.call');show.innerHTML=recommendation(path);
 const allBasics=Object.keys(basicsBank),completed=allBasics.filter(id=>[0,1,2].every(k=>basicPass(id,k))).length;
 const steps=[
  ['overview','原题重做',core.filter(i=>redoDone(i)).length,core.length,'重点步骤已答对'],
  ['overview/basics','补基础',completed,allBasics.length,'三步都答对'],
  ['gaps','查缺补漏',core.filter(i=>gapSummary(i).done===4).length,core.length,'四步都答对'],
  ['plan','专项复测',core.filter(i=>status(i).done).length,core.length,'隔周独立通过']
 ];
 const focus=pending.length?pending.slice(0,4):todo.slice(1,4);
 const rows=focus.map(a=>`<div class="study-row"><a href="#paper/${a.i}">第 ${a.i} 题</a><div><b>${esc(a.title)}</b><small>${esc(a.source)}${a.date?' · '+md(a.date):''}</small></div>${studyButton(a,a.cta,'flat')}</div>`).join('');
 const extra=pending.slice(4);
 const digest=`<section class="study-summary sheet"><div><h2>${pending.length?'待跟进的 '+pending.length+' 步':'下一次陪练'}</h2>
 <p class="small">${pending.length?'先改错，再试一题。订正后保留首答记录。':'先让孩子讲出第一步，再一起找原因。下面按复习安排推荐。'}</p>
 ${rows||(todo.length?'<p>今天先做上面这一步。</p>':'<p>目前没有到期的数学专项。</p>')}
 ${extra.length?`<details><summary>再看 ${extra.length} 步</summary>${extra.map(a=>`<div class="study-row"><a href="#paper/${a.i}">第 ${a.i} 题</a><div><b>${esc(a.title)}</b><small>${esc(a.source)}</small></div>${studyButton(a,a.cta,'flat')}</div>`).join('')}</details>`:''}</div>
 <div><h2>线上练习进度</h2><p class="small">各项单独记录，订正答对也计入前三项。</p>${steps.map(([url,title,n,total,label])=>`<a href="#${url}" class="study-meter"><b>${title}</b><small>${label}</small><strong>${n} <span>/ ${total}</span></strong>${ico('next')}</a>`).join('')}</div></section>
 <section class="study-papers sheet">${paperLine(papers)}${practiceExam.reportLine()}<div class="xp-report">${practiceExam.paperPlanLink()}<span>按纸卷实际作答日安排复测，与线上练习分开记录。</span></div></section>`;
 show.insertAdjacentHTML('afterend',digest+englishDesk.family());
 const list=app.querySelector('.checks');
 const blocks=[['原题重做',redoSummary()],['动画课堂',scFamily()],['补基础',basicReport()],['查缺补漏',gapReport()]].filter(p=>p[1]);
 list.insertAdjacentHTML('afterend',blocks.map(([name,html])=>`<div data-evidence="${name}">${html}</div>`).join(''));
 list.previousElementSibling.setAttribute('data-evidence','专项与小测');
 app.querySelector('.en-family').insertAdjacentHTML('afterend',`<div class="study-jumps" role="group" aria-label="查看练习明细"><b>练习明细</b>${['专项与小测',...blocks.map(b=>b[0])].map(name=>`<button type="button" data-show-evidence="${name}">${name}</button>`).join('')}</div>`);
 app.querySelector('.study-jumps').onclick=e=>{
  const target=e.target.dataset.showEvidence;if(!target)return;
  const el=app.querySelector('[data-evidence="'+target+'"]');el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})
 };
}


// A mix rotates contexts for each topic, staying with an unfinished step when applicable.
function mixQuestion(i,idx,steps=[]){
 const prior=(state.mixes||[]).flat().filter(a=>a.id===i);
 const first=prior.length?(prior.at(-1).seed+1)%3:(i===21?0:1);
 const preferred={quantity:[1],equality:[0,2],left:[1],seats:[0,2],minutes:[1],hours:[0,2],reduce:[0,2],outer:[0,2],compare:[0,2,1],added:[0,2],shared:[0,2],rule:[0],gaps:[1],length:[1],ends:[0,2],dots:[2],outside:[1],areaRule:[0],plug:[2],fuel:[0,2]};
 const modes=[0,1,2].map(n=>(n+first)%3);
 const order=modes.filter(m=>steps.every(key=>!preferred[key]||preferred[key].includes(m)));
 const seen=new Set([...prior.slice(-6),...listFor(i).slice(-3)].map(a=>cardFor(i,a.seed).q));
 const seedBase=3*(7+idx);
 for(const m of (order.length?order:modes)){
  for(let shift=0;shift<12;shift++){
   const seed=seedBase+3*shift+m,c=cardFor(i,seed);
   if(!seen.has(c.q))return {i,seed,c}
  }
 }
 const seed=seedBase+(order[0]??first);
 return {i,seed,c:cardFor(i,seed)}
}
// Use the same givens as the question. Leave the unknown length and possible points unmarked.
function problemDiagram(i,seed){
 const mode=seed%3;
 if(i===24){
  const {w,h,d,x}=gapGivens(i,seed),scale=Math.min(282/w,120/h),right=190+w*scale/2,left=380-right,
   top=44,bottom=top+scale*h,E=right-d*scale,F=bottom-x*scale,cut=mode===1,fc=mode===0?'x':x;
  const T=(p,q,t,anchor='middle')=>`<text x="${p}" y="${q}" text-anchor="${anchor}" fill="#143b3e">${t}</text>`;
  return `<div class="study-figure"><svg viewBox="0 0 390 191" role="img" aria-label="${cut?'直角三角形纸片沿 EF 剪开':'长方形中四边形 AEFC 为阴影部分'}，EB 长 ${d}，FC 长 ${fc}"><g stroke="#174b48" stroke-width="1.9" stroke-linejoin="round" fill="none">
  <path d="M${left} ${top} H${E} L${right} ${F} V${bottom} Z" fill="#c3e6db"/>
  <path d="M${E} ${top} H${right} V${F} L${E} ${top}" ${cut?'fill="#fbebda"':''}/>
  ${cut?'':`<path d="M${left} ${top}V${bottom}H${right}"/>`}
  <path d="M${right-10} ${top}v10h10" stroke-width="1.2"/>
  <path d="M${E} ${top} L${right} ${F}" stroke="#a34a24" stroke-dasharray="${cut?'5 3':'none'}"/>
  <path d="M${left} 12v9m0 -4H${right}m0 -5v9M${right+30} ${top}h10m-5 0V${bottom}m-5 0h10" stroke="#587a73" stroke-width="1.2"/></g>
  <g font-size="16" font-family="Georgia,serif" font-style="italic">${T(left-10,top-3,'A')+T(E,top-4,'E')+T(right+10,top-3,'B')+T(right+12,F+5,'F')+T(right+9,bottom+15,'C')+(cut?'':T(left-9,bottom+15,'D'))}</g>
  <g font-size="16" font-family="Georgia,serif"><rect x="170" y="4" width="40" height="22" fill="#f5f9f5"/>${T(190,22,w)+T(right+48,(top+bottom)/2+5,h)+T((E+right)/2,39,d)}<g font-style="${mode?'normal':'italic'}">${T(right+12,(F+bottom)/2+6,fc)}</g></g></svg></div>`
 }
 if(i===18){
  const {a,b}=gapGivens(i,seed),span=Math.max(-a,b)+5,dx=333/span,p=n=>360+dx*n;
  return `<div class="study-figure study-axis"><svg viewBox="0 0 720 107" role="img" aria-label="数轴标出 ${mode===1?'书店':'A'} 在 ${a}，${mode===1?'公园':'B'} 在 ${b}，每格一单位"><path d="M8 49H706m-10 -6 10 6-10 6" stroke="#174b48" fill="none" stroke-width="2.8"/>
  <g text-anchor="middle" font-size="22" fill="#143b3e">
  ${Array.from({length:2*span+1},(_,j)=>`<path d="M${p(j-span)} 40v9" stroke="#174b48" stroke-width="2"/>`).join('')}
  <text x="360" y="79">0</text>${[a,b].map((n,j)=>`<circle cx="${p(n)}" cy="49" r="6" fill="#00685b"/><text x="${p(n)}" y="27">${mode===1?['书店','公园'][j]:'AB'[j]}</text><text x="${p(n)}" y="79">${String(n).replace('-','−')}</text>`).join('')}</g></svg></div>`
 }
 return ''
}
function exercisePrompt(i,seed,c){
 const diagram=problemDiagram(i,seed);
 return diagram?`<div class="with-figure fig-${i}"><h2>${esc(c.q)}</h2>${diagram}</div>`:`<h2>${esc(c.q)}</h2>`
}


// Return to a specific online submission. A correction never replaces the original answer.
function savedPractice(i,where){
 const m=/^(mix|train)-(\d+)$/.exec(where||''),mixed=m?.[1]==='mix',j=Number(m?.[2]);
 const rec=m&&(mixed?state.mixes?.[j]?.find(x=>x.id===i):listFor(i)[j]);
 if(!rec||!Array.isArray(rec.marks)||!rec.values?.length){
  app.innerHTML=lead('找不到这次作答','请在当前浏览器的家长报告中选择练习记录。',go('report','查看报告'));return
 }
 const c=cardFor(i,rec.seed),done=rec.ok||rec.corrected;
 app.innerHTML=lead((mixed?'三题小测':'专项练习')+' · '+nameOf(i),md(rec.date)+'　对应月考第 '+i+' 题　·　保留首答，订正不计入独立复测。',go('report','回家长报告'))+`<div class="cols"><section class="exercise sheet pad">
 ${tag(rec.ok?rec.ind===false?'借助提示做对':'首答正确':rec.corrected?'已订正':'还可以再试',!done)}
 ${exercisePrompt(i,rec.seed,c)}<div id="answer" aria-live="polite"></div></section>
 <aside class="aside"><h2>讲给家长听</h2><p>${esc(gapRetell(i,rec.seed,false))}</p><div class="row wrap">${go('story/'+i,ico('play')+'看动画','flat')}${go('paper/'+i,'回看月考原题','flat')}</div></aside></div>`;
 if(done)sheetMath.set($('answer'),detailsOf(c,rec)+`<div class="row wrap topspace">${go('learn','回今日学习','primary')}${go('gaps','查缺补漏','flat')}</div>`);
 else reflect(c,rec,false,true)
}
function mixHistory(i){
 const items=(state.mixes||[]).flatMap((batch,j)=>batch.filter(r=>r.id===i&&Array.isArray(r.marks)).map(r=>({r,j})));
 return items.length?`<h3 class="topspace">三题小测</h3>${items.reverse().map(({r,j})=>`<div class="results"><div><b>${esc(r.date)}　第 ${j+1} 次 · ${r.ok?'首答正确':r.corrected?'已订正':'首答有误'}</b><p>${esc(cardFor(i,r.seed).q)}</p>${go('review/'+i+'/mix-'+j,r.ok||r.corrected?'看作答和步骤':'再做一次','flat')}</div></div>`).join('')}`:''
}

let pageNo=0;
function render(){
 readOtherStudyTab();englishDesk.stop();paperReader.close();
 if(['#exam','#exam/sample','#exam/short','#exam/second','#exam/guided','#exam/transfer','#exam/plan','#exam/shelf'].includes(location.hash)){
  const sample=location.hash.split('/')[1];
  history.replaceState(null,'','#paper');render();practiceExam.open(sample);return
 }
 stopBasicFilm();stopScene();stopGapVoice();if(onDesk()&&deskFull)expandDesk(false);stop();const [r,f,id]=(location.hash.slice(1)||'paper').split('/');pick=-1;inGate=false;step=0;pageNo=marked.includes(+f)?+f: r==='story'&&marked.includes(state.dec26?.cursor)?state.dec26.cursor:17;
 routeNow=routes.some(v=>v[0]===r)?r:r==='scope'?'plan':['overview','gap','gaps','story'].includes(r)?'paper':'learn';
 document.querySelector('nav').innerHTML=routes.map(([dest,k,title])=>`<a href="#${dest}" ${dest===routeNow?'aria-current="page"':''}>${ico(k)}${title}</a>`).join('');
 window.scrollTo(0,0);storageLabel();
 document.body.classList.toggle('in-english',r==='english');
 if(r==='english'){document.body.classList.remove('in-paper');englishDesk.page(f,id);document.title='知新 · 六上英语 · '+app.querySelector('h1').textContent;return}
 const desk=r==='paper'&&(!f||nums.includes(+f));
 document.body.classList.toggle('in-paper',desk||r==='gap'||r==='gaps'||r==='story');
 if(r==='films')filmLibrary(f);else if(r==='story')scGuide(pageNo,(handTopics[pageNo]?[0,1,2,3,4]:[0,1,2]).includes(+id)?+id:0);else if(desk){paperDesk(f);if(id==='lab'&&deskLabs.includes(pageNo))tapDesk('tab-lab');
  const part=/^part-(\d+)$/.exec(id||'');
  if(part&&rqs(pageNo)[+part[1]]){subPart=+part[1];drawAnswer()}
  const basic=/^base-(\d+)-([012])$/.exec(id||'');
  if(basic&&rqs(pageNo)[+basic[1]]){subPart=+basic[1];drawAnswer();openBasics(+basic[2])}
  const film=/^film-([0-9]+)$/.exec(id||'');
  if(film&&rqs(pageNo)[+film[1]]){subPart=+film[1];drawAnswer();openBasics();playBasicFilm(!!navigator.userActivation?.isActive)}
 }else if(r==='gap')gapPractice(pageNo,+id);else if(r==='gaps')drawGapHub();
 else if(r==='paper'||r==='overview'){paper(f);app.insertAdjacentHTML('beforeend',basicReport()+gapReport()+redoSummary());
  if(f==='basics'){
   const index=app.querySelector('.bs-index');index.open=true;
   app.querySelector('.bs-report').scrollIntoView({block:'start'})
  }
 }else if(r==='plan')planning();else if(r==='log')archive(f,id);else if(r==='scope')scopeView();else if(r==='report'){parentView(f)}else if(r==='lesson'){lesson(pageNo);app.insertAdjacentHTML('beforeend',scStart(pageNo))}else if(r==='review')savedPractice(pageNo,id);else if(r==='train')showTraining(pageNo);else if(r==='fee')showTraining(25,true);else if(r==='mix')mixed();else home();
 if(r!=='log'&&!(r==='report'&&['school','english'].includes(f))){const family=app.querySelector('.en-family');if(family){const slot=document.createComment('language');family.replaceWith(slot);sheetMath.typeset(app);slot.replaceWith(family)}else sheetMath.typeset(app)}
 document.title='知新 · '+(app.querySelector('h1')?.textContent||'上海预初学习站')
}
app.addEventListener('change',e=>{let n=Number(e.target.dataset.reason);if([26,27].includes(n)){state.reasons[n]=Number(e.target.value);save();$('reco'+n).textContent=reasonTip(n)}});
app.addEventListener('submit',e=>{
 const form=e.target;if(['verify','customidea'].includes(form.id))e.preventDefault();
 if(form.id==='verify'){verify(form);return}
 if(form.id==='customidea'){let text=form.thought.value.trim();if(text)choose(5,text);else form.thought.focus();return}
});
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b)return;const a=b.dataset.act;
 if(a.startsWith('show')){const el=$('sol'+a.slice(4));el.hidden=!el.hidden;b.setAttribute('aria-expanded',String(!el.hidden));b.innerHTML=el.hidden?'看解题步骤 '+ico('next'):'收起步骤';return}
 if(a==='noexam'){state.exam='';planning(save()?'已恢复默认安排。':'暂时无法保存，请导出备份。');return}
 let micro=micros[pageNo];
 if(teachAction(a))return;
 if(a==='play')micro?smallPlay(pageNo):speak();
 else if(a==='sound'){muted=!muted;if(preAudio)preAudio.muted=muted;if(player)player.muted=muted;activeBtn();if($('play').dataset.fee)$('play').innerHTML=ico('play')+'自选 · 手续费'}
 else if(a==='before'||a==='after'||a.startsWith('jump')){
  let k=a.startsWith('jump')?+a.slice(-1):step+(a==='before'?-1:1);
  micro?smallStep(pageNo,k):jump(k)
 }
 else if(a==='left'||a==='right')move(pt+(a==='left'?-1:1))
});
// A focused Next button can still be activated with a pointer. Inspect the
// activation itself instead of inferring it from the focus ring.
let studyKeyActivation=null;
window.addEventListener('click',e=>{
 studyKeyActivation=e.detail===0?e.target.closest?.('a[href^="#"],#enExercise [data-en="next"]'):null
},true);
window.addEventListener('hashchange',()=>{
 const trigger=document.activeElement;
 const keyboard=trigger&&trigger===studyKeyActivation;
 studyKeyActivation=null;
 const task=()=>app.querySelector('.en-tabs a[aria-current]')?.getAttribute('href')?.match(/^#english\/(\d+\/[a-z]+)-\d+$/)?.[1];
 const previous=keyboard&&trigger.matches('#enExercise [data-en="next"]')?task():null;
 render();
 // A lesson, dialog or form may have placed focus during render.
 const target=document.activeElement;
 if(document.querySelector('dialog[open]')||(target&&target!==trigger&&target!==document.body&&target!==document.documentElement))return;
 const sameTask=previous&&previous===task();
 const next=sameTask?app.querySelector('#enTry input:not(:disabled),#enTry .en-bits button:not(:disabled),#enTry button[type=submit]:not(:disabled)'):null;
 if(next){next.focus({preventScroll:true});return}
 // Enter on a paper link skips the 27-entry navigator. Number and arrow shortcuts still apply.
 if(keyboard&&trigger.tagName==='A'&&location.hash.startsWith('#paper/')){
  const heading=app.querySelector('#dcCenter .dc-tit h2');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});return}
 }
 (app.querySelector('.en-records h2')||app).focus({preventScroll:true})
});window.addEventListener('pagehide',()=>stop());
render();
