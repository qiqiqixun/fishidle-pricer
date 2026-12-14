// ==UserScript==
// @name         FishIdle 定价器
// @namespace    fishidle.pricer
// @version      1.9.0
// @description  在 FishIdle 游戏页叠加定价浮层（含成长进度页：还差多少次、多久升级）：目标日收益 → 每件该卖多少钱；行情榜可吸附在游戏右侧栏，脱离后可自由拉伸并显示买价/卖价/成交/指导/日净收益；支持按专业独立加速、材料逐个自产或外购。
// @author       you
// @match        https://fishidle.com/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==UserScript==

(function () {
  'use strict';
  const FQ_VER = '1.15.40';
  if (window.top !== window.self) return; // 只在顶层页面挂载，避免 iframe 里重复画一套
  // 已有旧实例（版本升级 / 重复注入）先清掉再挂新的，避免多套侧栏叠在一起把页面拖卡
  const __old = document.querySelectorAll('#fq-root');
  if (__old.length) {
    console.log('[FishIdle 定价器] 清掉 ' + __old.length + ' 个旧实例');
    __old.forEach(n => n.remove());
  }
  window.__fqPricerLoaded = true;
  console.log('%c[FishIdle 定价器] v' + FQ_VER + ' 启动中…', 'color:#4dd6b0;font-weight:700');

  const DATA = {"meta":{"items":851,"recipes":617,"nodes":28,"versions":{"items":"92cc4252eb444e0a","recipes":"ce8e1be2a1298e72"}},"nodes":[{"skill":"采矿","area":"铜矿石","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"铜矿石","min":2,"max":4}]},{"skill":"采矿","area":"铁矿石","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"铁矿石","min":2,"max":4}]},{"skill":"采矿","area":"锡矿石","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"锡矿石","min":2,"max":4}]},{"skill":"采矿","area":"银矿石","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"银矿石","min":2,"max":4}]},{"skill":"采矿","area":"金矿石","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"金矿石","min":2,"max":4}]},{"skill":"采矿","area":"秘银矿石","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"秘银矿石","min":2,"max":4}]},{"skill":"采矿","area":"星陨矿石","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"星陨矿石","min":2,"max":4}]},{"skill":"伐木","area":"普通原木","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"普通原木","min":1,"max":2}]},{"skill":"伐木","area":"桦木","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"桦木","min":1,"max":2}]},{"skill":"伐木","area":"枫木","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"枫木","min":1,"max":2}]},{"skill":"伐木","area":"柚木","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"柚木","min":1,"max":2}]},{"skill":"伐木","area":"紫杉木","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"紫杉木","min":1,"max":2}]},{"skill":"伐木","area":"魔法木","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"魔法木","min":1,"max":2}]},{"skill":"伐木","area":"古树原木","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"古树原木","min":1,"max":2}]},{"skill":"采集","area":"村庄农田","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"棉花","min":1.0,"max":2.0},{"name":"小麦","min":1.0,"max":2.0},{"name":"鸡蛋","min":1.0,"max":2.0},{"name":"野草","min":1.0,"max":2.0}]},{"skill":"采集","area":"河边草甸","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"亚麻","min":1.0,"max":2.0},{"name":"薄荷","min":1.0,"max":2.0},{"name":"蒲公英","min":1.0,"max":2.0},{"name":"浆果","min":1.0,"max":2.0}]},{"skill":"采集","area":"丛林边缘","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"蚕茧","min":1.0,"max":2.0},{"name":"野果","min":1.0,"max":2.0},{"name":"蘑菇","min":1.0,"max":2.0},{"name":"树脂","min":1.0,"max":2.0}]},{"skill":"采集","area":"深林","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"蜘蛛丝","min":1.0,"max":2.0},{"name":"灵芝","min":1.0,"max":2.0},{"name":"蜂蜜","min":1.0,"max":2.0},{"name":"松果","min":1.0,"max":2.0}]},{"skill":"采集","area":"高原草甸","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"月光亚麻","min":1.0,"max":2.0},{"name":"高山草药","min":1.0,"max":2.0},{"name":"羽毛","min":1.0,"max":2.0},{"name":"风晶石","min":1.0,"max":2.0}]},{"skill":"采集","area":"秘境花园","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"星光蚕茧","min":1.0,"max":2.0},{"name":"月光花","min":1.0,"max":2.0},{"name":"精灵草","min":1.0,"max":2.0},{"name":"幻彩蝶翅","min":1.0,"max":2.0}]},{"skill":"采集","area":"上古遗迹","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"古神丝","min":1.0,"max":2.0},{"name":"古树果实","min":1.0,"max":2.0},{"name":"混沌孢子","min":1.0,"max":2.0},{"name":"龙鳞苔","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"小溪","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"小鲫鱼","min":1.0,"max":2.0},{"name":"溪虾","min":1.0,"max":2.0},{"name":"河蚌","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"池塘","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"鲤鱼","min":1.0,"max":2.0},{"name":"草鱼","min":1.0,"max":2.0},{"name":"泥鳅","min":1.0,"max":2.0},{"name":"螺蛳","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"大湖","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"鲈鱼","min":1.0,"max":2.0},{"name":"银鱼","min":1.0,"max":2.0},{"name":"湖虾","min":1.0,"max":2.0},{"name":"田螺","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"大河","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"鳜鱼","min":1.0,"max":2.0},{"name":"鲶鱼","min":1.0,"max":2.0},{"name":"黄鳝","min":1.0,"max":2.0},{"name":"河蟹","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"河口","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"鲟鱼","min":1.0,"max":2.0},{"name":"海鲈","min":1.0,"max":2.0},{"name":"文蛤","min":1.0,"max":2.0},{"name":"跳跳鱼","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"近海","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"金枪鱼","min":1.0,"max":2.0},{"name":"龙虾","min":1.0,"max":2.0},{"name":"扇贝","min":1.0,"max":2.0},{"name":"墨鱼","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"深海","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"蓝鳍金枪鱼","min":1.0,"max":2.0},{"name":"珍珠贝","min":1.0,"max":2.0},{"name":"海龙","min":1.0,"max":2.0},{"name":"深海章鱼","min":1.0,"max":2.0}]}],"gather":{"铜矿石":{"sec":2.0,"skill":"采矿","area":"铜矿石","tier":"T1","ymin":2,"ymax":4},"铁矿石":{"sec":3.0,"skill":"采矿","area":"铁矿石","tier":"T2","ymin":2,"ymax":4},"锡矿石":{"sec":4.6,"skill":"采矿","area":"锡矿石","tier":"T3","ymin":2,"ymax":4},"银矿石":{"sec":7.1,"skill":"采矿","area":"银矿石","tier":"T4","ymin":2,"ymax":4},"金矿石":{"sec":10.8,"skill":"采矿","area":"金矿石","tier":"T5","ymin":2,"ymax":4},"秘银矿石":{"sec":16.4,"skill":"采矿","area":"秘银矿石","tier":"T6","ymin":2,"ymax":4},"星陨矿石":{"sec":25.0,"skill":"采矿","area":"星陨矿石","tier":"T7","ymin":2,"ymax":4},"普通原木":{"sec":2.0,"skill":"伐木","area":"普通原木","tier":"T1","ymin":1,"ymax":2},"桦木":{"sec":3.0,"skill":"伐木","area":"桦木","tier":"T2","ymin":1,"ymax":2},"枫木":{"sec":4.6,"skill":"伐木","area":"枫木","tier":"T3","ymin":1,"ymax":2},"柚木":{"sec":7.1,"skill":"伐木","area":"柚木","tier":"T4","ymin":1,"ymax":2},"紫杉木":{"sec":10.8,"skill":"伐木","area":"紫杉木","tier":"T5","ymin":1,"ymax":2},"魔法木":{"sec":16.4,"skill":"伐木","area":"魔法木","tier":"T6","ymin":1,"ymax":2},"古树原木":{"sec":25.0,"skill":"伐木","area":"古树原木","tier":"T7","ymin":1,"ymax":2},"棉花":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"小麦":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"鸡蛋":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"野草":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"亚麻":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"薄荷":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"蒲公英":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"浆果":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"蚕茧":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"野果":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"蘑菇":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"树脂":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"蜘蛛丝":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"灵芝":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"蜂蜜":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"松果":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"月光亚麻":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"高山草药":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"羽毛":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"风晶石":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"星光蚕茧":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"月光花":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"精灵草":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"幻彩蝶翅":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"古神丝":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"古树果实":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"混沌孢子":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"龙鳞苔":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"小鲫鱼":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"溪虾":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"河蚌":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"鲤鱼":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"草鱼":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"泥鳅":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"螺蛳":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"鲈鱼":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"银鱼":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"湖虾":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"田螺":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"鳜鱼":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"鲶鱼":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"黄鳝":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"河蟹":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"鲟鱼":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"海鲈":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"文蛤":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"跳跳鱼":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"金枪鱼":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"龙虾":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"扇贝":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"墨鱼":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"蓝鳍金枪鱼":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"珍珠贝":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"海龙":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"深海章鱼":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0}},"recipes":{"普通木棍":[{"recipeId":1,"profession":"Artisan","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"普通原木","qty":1}]}],"桦木棍":[{"recipeId":2,"profession":"Artisan","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"桦木","qty":1}]}],"枫木棍":[{"recipeId":3,"profession":"Artisan","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"枫木","qty":1}]}],"柚木棍":[{"recipeId":4,"profession":"Artisan","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"柚木","qty":1}]}],"紫杉木棍":[{"recipeId":5,"profession":"Artisan","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"紫杉木","qty":1}]}],"魔法木棍":[{"recipeId":6,"profession":"Artisan","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"魔法木","qty":1}]}],"古树木棍":[{"recipeId":7,"profession":"Artisan","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古树原木","qty":1}]}],"普通木板":[{"recipeId":8,"profession":"Artisan","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"普通原木","qty":1}]}],"桦木板":[{"recipeId":9,"profession":"Artisan","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"桦木","qty":1}]}],"枫木板":[{"recipeId":10,"profession":"Artisan","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"枫木","qty":1}]}],"柚木板":[{"recipeId":11,"profession":"Artisan","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"柚木","qty":1}]}],"紫杉木板":[{"recipeId":12,"profession":"Artisan","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"紫杉木","qty":1}]}],"魔法木板":[{"recipeId":13,"profession":"Artisan","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"魔法木","qty":1}]}],"古树木板":[{"recipeId":14,"profession":"Artisan","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古树原木","qty":1}]}],"铜锭":[{"recipeId":15,"profession":"Smithing","category":"材料","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"铜矿石","qty":2}]}],"铁锭":[{"recipeId":16,"profession":"Smithing","category":"材料","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"铁矿石","qty":2}]}],"锡锭":[{"recipeId":17,"profession":"Smithing","category":"材料","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"锡矿石","qty":2}]}],"银锭":[{"recipeId":18,"profession":"Smithing","category":"材料","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"银矿石","qty":2}]}],"金锭":[{"recipeId":19,"profession":"Smithing","category":"材料","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"金矿石","qty":2}]}],"秘银锭":[{"recipeId":20,"profession":"Smithing","category":"材料","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"秘银矿石","qty":2}]}],"星陨锭":[{"recipeId":21,"profession":"Smithing","category":"材料","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"星陨矿石","qty":2}]}],"棉线":[{"recipeId":22,"profession":"Tailoring","category":"材料","sec":2.0,"qty":3,"xp":10,"ingredients":[{"name":"棉花","qty":2}]}],"亚麻线":[{"recipeId":23,"profession":"Tailoring","category":"材料","sec":3.0,"qty":3,"xp":22,"ingredients":[{"name":"亚麻","qty":2}]}],"蚕丝":[{"recipeId":24,"profession":"Tailoring","category":"材料","sec":4.6,"qty":3,"xp":42,"ingredients":[{"name":"蚕茧","qty":2}]}],"蛛网线":[{"recipeId":25,"profession":"Tailoring","category":"材料","sec":7.1,"qty":3,"xp":75,"ingredients":[{"name":"蜘蛛丝","qty":2}]}],"月光线":[{"recipeId":26,"profession":"Tailoring","category":"材料","sec":10.8,"qty":3,"xp":130,"ingredients":[{"name":"月光亚麻","qty":2}]}],"星丝":[{"recipeId":27,"profession":"Tailoring","category":"材料","sec":16.4,"qty":3,"xp":210,"ingredients":[{"name":"星光蚕茧","qty":2}]}],"古神线":[{"recipeId":28,"profession":"Tailoring","category":"材料","sec":25.0,"qty":3,"xp":330,"ingredients":[{"name":"古神丝","qty":2}]}],"棉布":[{"recipeId":29,"profession":"Tailoring","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"棉线","qty":3}]}],"亚麻布":[{"recipeId":30,"profession":"Tailoring","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"亚麻线","qty":3}]}],"丝绸":[{"recipeId":31,"profession":"Tailoring","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"蚕丝","qty":3}]}],"蛛网布":[{"recipeId":32,"profession":"Tailoring","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"蛛网线","qty":3}]}],"月光布":[{"recipeId":33,"profession":"Tailoring","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"月光线","qty":3}]}],"星光绸":[{"recipeId":34,"profession":"Tailoring","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"星丝","qty":3}]}],"古神布":[{"recipeId":35,"profession":"Tailoring","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古神线","qty":3}]}],"木斧":[{"recipeId":36,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":7},{"name":"普通木板","qty":11}]}],"铜斧":[{"recipeId":37,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":14},{"name":"铜锭","qty":14},{"name":"木斧","qty":1}]}],"铁斧":[{"recipeId":38,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":21},{"name":"铁锭","qty":21},{"name":"铜斧","qty":1}]}],"精钢斧":[{"recipeId":39,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":25},{"name":"锡锭","qty":19},{"name":"银锭","qty":19},{"name":"铁斧","qty":1}]}],"金斧":[{"recipeId":40,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":42},{"name":"金锭","qty":42},{"name":"精钢斧","qty":1}]}],"秘银斧":[{"recipeId":41,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":56},{"name":"秘银锭","qty":56},{"name":"金斧","qty":1}]}],"星陨斧":[{"recipeId":42,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银斧","qty":1}]}],"木镐":[{"recipeId":43,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":7},{"name":"普通木板","qty":11}]}],"铜镐":[{"recipeId":44,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":14},{"name":"铜锭","qty":14},{"name":"木镐","qty":1}]}],"铁镐":[{"recipeId":45,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":21},{"name":"铁锭","qty":21},{"name":"铜镐","qty":1}]}],"精钢镐":[{"recipeId":46,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":25},{"name":"锡锭","qty":19},{"name":"银锭","qty":19},{"name":"铁镐","qty":1}]}],"金镐":[{"recipeId":47,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":42},{"name":"金锭","qty":42},{"name":"精钢镐","qty":1}]}],"秘银镐":[{"recipeId":48,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":56},{"name":"秘银锭","qty":56},{"name":"金镐","qty":1}]}],"星陨镐":[{"recipeId":49,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银镐","qty":1}]}],"木制鱼竿":[{"recipeId":50,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木板","qty":7},{"name":"棉线","qty":11}]}],"铜制鱼竿":[{"recipeId":51,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木板","qty":9},{"name":"铜锭","qty":5},{"name":"亚麻线","qty":14},{"name":"木制鱼竿","qty":1}]}],"精巧鱼竿":[{"recipeId":52,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木板","qty":17},{"name":"蚕丝","qty":25},{"name":"铜制鱼竿","qty":1}]}],"复合鱼竿":[{"recipeId":53,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木板","qty":21},{"name":"锡锭","qty":5},{"name":"银锭","qty":6},{"name":"蛛网线","qty":31},{"name":"精巧鱼竿","qty":1}]}],"月光鱼竿":[{"recipeId":54,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木板","qty":28},{"name":"金锭","qty":14},{"name":"月光线","qty":43},{"name":"复合鱼竿","qty":1}]}],"星光鱼竿":[{"recipeId":55,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木板","qty":37},{"name":"秘银锭","qty":19},{"name":"星丝","qty":56},{"name":"月光鱼竿","qty":1}]}],"神术鱼竿":[{"recipeId":56,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木板","qty":48},{"name":"星陨锭","qty":24},{"name":"古神线","qty":72},{"name":"星光鱼竿","qty":1}]}],"木制镰刀":[{"recipeId":57,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜镰刀":[{"recipeId":58,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":10},{"name":"铜锭","qty":10},{"name":"木制镰刀","qty":1}]}],"铁镰刀":[{"recipeId":59,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":15},{"name":"铁锭","qty":15},{"name":"铜镰刀","qty":1}]}],"银镰刀":[{"recipeId":60,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":22},{"name":"锡锭","qty":11},{"name":"银锭","qty":11},{"name":"铁镰刀","qty":1}]}],"金镰刀":[{"recipeId":61,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":31},{"name":"金锭","qty":31},{"name":"银镰刀","qty":1}]}],"秘银镰刀":[{"recipeId":62,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":41},{"name":"秘银锭","qty":41},{"name":"金镰刀","qty":1}]}],"星陨镰刀":[{"recipeId":63,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":52},{"name":"星陨锭","qty":52},{"name":"秘银镰刀","qty":1}]}],"木凿":[{"recipeId":400,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜凿":[{"recipeId":401,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木凿","qty":1}]}],"铁凿":[{"recipeId":402,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜凿","qty":1}]}],"精钢凿":[{"recipeId":403,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁凿","qty":1}]}],"金凿":[{"recipeId":404,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢凿","qty":1}]}],"秘银凿":[{"recipeId":405,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金凿","qty":1}]}],"星陨凿":[{"recipeId":406,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银凿","qty":1}]}],"木锤":[{"recipeId":407,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜锤":[{"recipeId":408,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木锤","qty":1}]}],"铁锤":[{"recipeId":409,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜锤","qty":1}]}],"精钢锤":[{"recipeId":410,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁锤","qty":1}]}],"金锤":[{"recipeId":411,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢锤","qty":1}]}],"秘银锤":[{"recipeId":412,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金锤","qty":1}]}],"星陨锤":[{"recipeId":413,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银锤","qty":1}]}],"木柄剪刀":[{"recipeId":414,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜剪刀":[{"recipeId":415,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木柄剪刀","qty":1}]}],"铁剪刀":[{"recipeId":416,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜剪刀","qty":1}]}],"精钢剪刀":[{"recipeId":417,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁剪刀","qty":1}]}],"金剪刀":[{"recipeId":418,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢剪刀","qty":1}]}],"秘银剪刀":[{"recipeId":419,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金剪刀","qty":1}]}],"星陨剪刀":[{"recipeId":420,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银剪刀","qty":1}]}],"木锅铲":[{"recipeId":421,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜锅铲":[{"recipeId":422,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木锅铲","qty":1}]}],"铁锅铲":[{"recipeId":423,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜锅铲","qty":1}]}],"精钢锅铲":[{"recipeId":424,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁锅铲","qty":1}]}],"金锅铲":[{"recipeId":425,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢锅铲","qty":1}]}],"秘银锅铲":[{"recipeId":426,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金锅铲","qty":1}]}],"星陨锅铲":[{"recipeId":427,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银锅铲","qty":1}]}],"星辰斧":[{"recipeId":430,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"年轮断片","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨斧","qty":1}]}],"星辰镐":[{"recipeId":431,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"矿脉碎核","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨镐","qty":1}]}],"星辰鱼竿":[{"recipeId":432,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"退潮遗鳞","qty":5},{"name":"古树木板","qty":30},{"name":"星陨锭","qty":20},{"name":"古神线","qty":50},{"name":"神术鱼竿","qty":1}]}],"星辰镰刀":[{"recipeId":433,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"藤络残环","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨镰刀","qty":1}]}],"星辰凿":[{"recipeId":434,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"无对榫芯","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":50},{"name":"星陨锭","qty":25},{"name":"星陨凿","qty":1}]}],"星辰锤":[{"recipeId":435,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"不熄炉芯","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨锤","qty":1}]}],"星辰剪刀":[{"recipeId":436,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"牵梦线头","qty":5},{"name":"古树木棍","qty":25},{"name":"星陨锭","qty":50},{"name":"古神线","qty":25},{"name":"星陨剪刀","qty":1}]}],"星辰锅铲":[{"recipeId":437,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"初味焦晶","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"星陨锅铲","qty":1}]}],"星辰坩埚钳":[{"recipeId":438,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"悬瓶之滴","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"星陨坩埚钳","qty":1}]}],"星辰强化锤":[{"recipeId":439,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"未竟灵印","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"神话强化锤","qty":1}]}],"铜巨剑":[{"recipeId":500,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨剑":[{"recipeId":501,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨剑","qty":1}]}],"锡巨剑":[{"recipeId":502,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨剑","qty":1}]}],"银巨剑":[{"recipeId":503,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨剑","qty":1}]}],"金巨剑":[{"recipeId":504,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨剑","qty":1}]}],"秘银巨剑":[{"recipeId":505,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨剑","qty":1}]}],"星陨巨剑":[{"recipeId":506,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨剑","qty":1}]}],"铜巨锤":[{"recipeId":507,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨锤":[{"recipeId":508,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨锤","qty":1}]}],"锡巨锤":[{"recipeId":509,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨锤","qty":1}]}],"银巨锤":[{"recipeId":510,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨锤","qty":1}]}],"金巨锤":[{"recipeId":511,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨锤","qty":1}]}],"秘银巨锤":[{"recipeId":512,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨锤","qty":1}]}],"星陨巨锤":[{"recipeId":513,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨锤","qty":1}]}],"铜巨斧":[{"recipeId":514,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨斧":[{"recipeId":515,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨斧","qty":1}]}],"锡巨斧":[{"recipeId":516,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨斧","qty":1}]}],"银巨斧":[{"recipeId":517,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨斧","qty":1}]}],"金巨斧":[{"recipeId":518,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨斧","qty":1}]}],"秘银巨斧":[{"recipeId":519,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨斧","qty":1}]}],"星陨巨斧":[{"recipeId":520,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨斧","qty":1}]}],"铜战剑":[{"recipeId":521,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战剑":[{"recipeId":522,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战剑","qty":1}]}],"锡战剑":[{"recipeId":523,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战剑","qty":1}]}],"银战剑":[{"recipeId":524,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战剑","qty":1}]}],"金战剑":[{"recipeId":525,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战剑","qty":1}]}],"秘银战剑":[{"recipeId":526,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战剑","qty":1}]}],"星陨战剑":[{"recipeId":527,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战剑","qty":1}]}],"铜战锤":[{"recipeId":528,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战锤":[{"recipeId":529,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战锤","qty":1}]}],"锡战锤":[{"recipeId":530,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战锤","qty":1}]}],"银战锤":[{"recipeId":531,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战锤","qty":1}]}],"金战锤":[{"recipeId":532,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战锤","qty":1}]}],"秘银战锤":[{"recipeId":533,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战锤","qty":1}]}],"星陨战锤":[{"recipeId":534,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战锤","qty":1}]}],"铜战斧":[{"recipeId":535,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战斧":[{"recipeId":536,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战斧","qty":1}]}],"锡战斧":[{"recipeId":537,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战斧","qty":1}]}],"银战斧":[{"recipeId":538,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战斧","qty":1}]}],"金战斧":[{"recipeId":539,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战斧","qty":1}]}],"秘银战斧":[{"recipeId":540,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战斧","qty":1}]}],"星陨战斧":[{"recipeId":541,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战斧","qty":1}]}],"铜盾":[{"recipeId":542,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":9},{"name":"铜锭","qty":9}]}],"铁盾":[{"recipeId":543,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":14},{"name":"铁锭","qty":14},{"name":"铜盾","qty":1}]}],"锡盾":[{"recipeId":544,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":21},{"name":"锡锭","qty":21},{"name":"铁盾","qty":1}]}],"银盾":[{"recipeId":545,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":31},{"name":"银锭","qty":31},{"name":"锡盾","qty":1}]}],"金盾":[{"recipeId":546,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":42},{"name":"金锭","qty":42},{"name":"银盾","qty":1}]}],"秘银盾":[{"recipeId":547,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":56},{"name":"金盾","qty":1}]}],"星陨盾":[{"recipeId":548,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银盾","qty":1}]}],"铜头盔":[{"recipeId":549,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁头盔":[{"recipeId":550,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜头盔","qty":1}]}],"锡头盔":[{"recipeId":551,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁头盔","qty":1}]}],"银头盔":[{"recipeId":552,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡头盔","qty":1}]}],"金头盔":[{"recipeId":553,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银头盔","qty":1}]}],"秘银头盔":[{"recipeId":554,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金头盔","qty":1}]}],"星陨头盔":[{"recipeId":555,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银头盔","qty":1}]}],"铜战靴":[{"recipeId":556,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁战靴":[{"recipeId":557,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜战靴","qty":1}]}],"锡战靴":[{"recipeId":558,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁战靴","qty":1}]}],"银战靴":[{"recipeId":559,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡战靴","qty":1}]}],"金战靴":[{"recipeId":560,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银战靴","qty":1}]}],"秘银战靴":[{"recipeId":561,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金战靴","qty":1}]}],"星陨战靴":[{"recipeId":562,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银战靴","qty":1}]}],"铜胸甲":[{"recipeId":563,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":14}]}],"铁胸甲":[{"recipeId":564,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":24},{"name":"铜胸甲","qty":1}]}],"锡胸甲":[{"recipeId":565,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":36},{"name":"铁胸甲","qty":1}]}],"银胸甲":[{"recipeId":566,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":52},{"name":"锡胸甲","qty":1}]}],"金胸甲":[{"recipeId":567,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":74},{"name":"银胸甲","qty":1}]}],"秘银胸甲":[{"recipeId":568,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":96},{"name":"金胸甲","qty":1}]}],"星陨胸甲":[{"recipeId":569,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":114},{"name":"秘银胸甲","qty":1}]}],"铜护手":[{"recipeId":570,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁护手":[{"recipeId":571,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜护手","qty":1}]}],"锡护手":[{"recipeId":572,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁护手","qty":1}]}],"银护手":[{"recipeId":573,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡护手","qty":1}]}],"金护手":[{"recipeId":574,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银护手","qty":1}]}],"秘银护手":[{"recipeId":575,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金护手","qty":1}]}],"星陨护手":[{"recipeId":576,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银护手","qty":1}]}],"铜护腿":[{"recipeId":577,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":14}]}],"铁护腿":[{"recipeId":578,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":24},{"name":"铜护腿","qty":1}]}],"锡护腿":[{"recipeId":579,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":36},{"name":"铁护腿","qty":1}]}],"银护腿":[{"recipeId":580,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":52},{"name":"锡护腿","qty":1}]}],"金护腿":[{"recipeId":581,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":74},{"name":"银护腿","qty":1}]}],"秘银护腿":[{"recipeId":582,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":96},{"name":"金护腿","qty":1}]}],"星陨护腿":[{"recipeId":583,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":114},{"name":"秘银护腿","qty":1}]}],"普通木弓":[{"recipeId":584,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":7},{"name":"棉线","qty":7}]}],"桦木弓":[{"recipeId":585,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":11},{"name":"亚麻线","qty":11},{"name":"普通木弓","qty":1}]}],"枫木弓":[{"recipeId":586,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":17},{"name":"蚕丝","qty":17},{"name":"桦木弓","qty":1}]}],"柚木弓":[{"recipeId":587,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":25},{"name":"蛛网线","qty":25},{"name":"枫木弓","qty":1}]}],"紫杉木弓":[{"recipeId":588,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":34},{"name":"月光线","qty":34},{"name":"柚木弓","qty":1}]}],"魔法木弓":[{"recipeId":589,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":45},{"name":"星丝","qty":45},{"name":"紫杉木弓","qty":1}]}],"古树木弓":[{"recipeId":590,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":58},{"name":"古神线","qty":58},{"name":"魔法木弓","qty":1}]}],"普通木弩":[{"recipeId":591,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":9},{"name":"铜锭","qty":5},{"name":"棉线","qty":5}]}],"桦木弩":[{"recipeId":592,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":14},{"name":"铁锭","qty":7},{"name":"亚麻线","qty":7},{"name":"普通木弩","qty":1}]}],"枫木弩":[{"recipeId":593,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":21},{"name":"锡锭","qty":10},{"name":"蚕丝","qty":10},{"name":"桦木弩","qty":1}]}],"柚木弩":[{"recipeId":594,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":31},{"name":"银锭","qty":16},{"name":"蛛网线","qty":16},{"name":"枫木弩","qty":1}]}],"紫杉木弩":[{"recipeId":595,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"月光线","qty":21},{"name":"柚木弩","qty":1}]}],"魔法木弩":[{"recipeId":596,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"星丝","qty":28},{"name":"紫杉木弩","qty":1}]}],"古树木弩":[{"recipeId":597,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"古神线","qty":36},{"name":"魔法木弩","qty":1}]}],"铜匕首":[{"recipeId":598,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":6}]}],"铁匕首":[{"recipeId":599,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":10},{"name":"铜匕首","qty":1}]}],"锡匕首":[{"recipeId":600,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":15},{"name":"铁匕首","qty":1}]}],"银匕首":[{"recipeId":601,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":22},{"name":"锡匕首","qty":1}]}],"金匕首":[{"recipeId":602,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":31},{"name":"银匕首","qty":1}]}],"秘银匕首":[{"recipeId":603,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":41},{"name":"金匕首","qty":1}]}],"星陨匕首":[{"recipeId":604,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":52},{"name":"秘银匕首","qty":1}]}],"兔皮皮帽":[{"recipeId":605,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":9},{"name":"棉布","qty":5}]}],"狼皮皮帽":[{"recipeId":606,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":16},{"name":"亚麻布","qty":8},{"name":"兔皮皮帽","qty":1}]}],"虎皮皮帽":[{"recipeId":607,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":24},{"name":"丝绸","qty":12},{"name":"狼皮皮帽","qty":1}]}],"熊皮皮帽":[{"recipeId":608,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":35},{"name":"蛛网布","qty":18},{"name":"虎皮皮帽","qty":1}]}],"隼皮皮帽":[{"recipeId":609,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":49},{"name":"月光布","qty":24},{"name":"熊皮皮帽","qty":1}]}],"幻鹿皮皮帽":[{"recipeId":610,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":64},{"name":"星光绸","qty":32},{"name":"隼皮皮帽","qty":1}]}],"龙鳞皮皮帽":[{"recipeId":611,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":76},{"name":"古神布","qty":38},{"name":"幻鹿皮皮帽","qty":1}]}],"兔皮皮靴":[{"recipeId":612,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":9},{"name":"棉布","qty":5}]}],"狼皮皮靴":[{"recipeId":613,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":16},{"name":"亚麻布","qty":8},{"name":"兔皮皮靴","qty":1}]}],"虎皮皮靴":[{"recipeId":614,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":24},{"name":"丝绸","qty":12},{"name":"狼皮皮靴","qty":1}]}],"熊皮皮靴":[{"recipeId":615,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":35},{"name":"蛛网布","qty":18},{"name":"虎皮皮靴","qty":1}]}],"隼皮皮靴":[{"recipeId":616,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":49},{"name":"月光布","qty":24},{"name":"熊皮皮靴","qty":1}]}],"幻鹿皮皮靴":[{"recipeId":617,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":64},{"name":"星光绸","qty":32},{"name":"隼皮皮靴","qty":1}]}],"龙鳞皮皮靴":[{"recipeId":618,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":76},{"name":"古神布","qty":38},{"name":"幻鹿皮皮靴","qty":1}]}],"兔皮皮甲衣":[{"recipeId":619,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":13},{"name":"棉布","qty":5}]}],"狼皮皮甲衣":[{"recipeId":620,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":21},{"name":"亚麻布","qty":7},{"name":"兔皮皮甲衣","qty":1}]}],"虎皮皮甲衣":[{"recipeId":621,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":32},{"name":"丝绸","qty":10},{"name":"狼皮皮甲衣","qty":1}]}],"熊皮皮甲衣":[{"recipeId":622,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":46},{"name":"蛛网布","qty":16},{"name":"虎皮皮甲衣","qty":1}]}],"隼皮皮甲衣":[{"recipeId":623,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":64},{"name":"月光布","qty":21},{"name":"熊皮皮甲衣","qty":1}]}],"幻鹿皮皮甲衣":[{"recipeId":624,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":84},{"name":"星光绸","qty":28},{"name":"隼皮皮甲衣","qty":1}]}],"龙鳞皮皮甲衣":[{"recipeId":625,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":109},{"name":"古神布","qty":36},{"name":"幻鹿皮皮甲衣","qty":1}]}],"兔皮护腕":[{"recipeId":626,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":6},{"name":"棉布","qty":6}]}],"狼皮护腕":[{"recipeId":627,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":10},{"name":"亚麻布","qty":10},{"name":"兔皮护腕","qty":1}]}],"虎皮护腕":[{"recipeId":628,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":15},{"name":"丝绸","qty":15},{"name":"狼皮护腕","qty":1}]}],"熊皮护腕":[{"recipeId":629,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":22},{"name":"蛛网布","qty":22},{"name":"虎皮护腕","qty":1}]}],"隼皮护腕":[{"recipeId":630,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":31},{"name":"月光布","qty":31},{"name":"熊皮护腕","qty":1}]}],"幻鹿皮护腕":[{"recipeId":631,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":41},{"name":"星光绸","qty":41},{"name":"隼皮护腕","qty":1}]}],"龙鳞皮护腕":[{"recipeId":632,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":52},{"name":"古神布","qty":52},{"name":"幻鹿皮护腕","qty":1}]}],"兔皮皮甲裤":[{"recipeId":633,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":13},{"name":"棉布","qty":5}]}],"狼皮皮甲裤":[{"recipeId":634,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":21},{"name":"亚麻布","qty":7},{"name":"兔皮皮甲裤","qty":1}]}],"虎皮皮甲裤":[{"recipeId":635,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":32},{"name":"丝绸","qty":10},{"name":"狼皮皮甲裤","qty":1}]}],"熊皮皮甲裤":[{"recipeId":636,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":46},{"name":"蛛网布","qty":16},{"name":"虎皮皮甲裤","qty":1}]}],"隼皮皮甲裤":[{"recipeId":637,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":64},{"name":"月光布","qty":21},{"name":"熊皮皮甲裤","qty":1}]}],"幻鹿皮皮甲裤":[{"recipeId":638,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":84},{"name":"星光绸","qty":28},{"name":"隼皮皮甲裤","qty":1}]}],"龙鳞皮皮甲裤":[{"recipeId":639,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":109},{"name":"古神布","qty":36},{"name":"幻鹿皮皮甲裤","qty":1}]}],"普通木法杖":[{"recipeId":654,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":7},{"name":"棉线","qty":4},{"name":"棉布","qty":7}]}],"桦木法杖":[{"recipeId":655,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":11},{"name":"亚麻线","qty":6},{"name":"亚麻布","qty":11},{"name":"普通木法杖","qty":1}]}],"枫木法杖":[{"recipeId":656,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":17},{"name":"蚕丝","qty":8},{"name":"丝绸","qty":17},{"name":"桦木法杖","qty":1}]}],"柚木法杖":[{"recipeId":657,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":25},{"name":"蛛网线","qty":13},{"name":"蛛网布","qty":25},{"name":"枫木法杖","qty":1}]}],"紫杉木法杖":[{"recipeId":658,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":34},{"name":"月光线","qty":17},{"name":"月光布","qty":34},{"name":"柚木法杖","qty":1}]}],"魔法木法杖":[{"recipeId":659,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":45},{"name":"星丝","qty":22},{"name":"星光绸","qty":45},{"name":"紫杉木法杖","qty":1}]}],"古树木法杖":[{"recipeId":660,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":58},{"name":"古神线","qty":29},{"name":"古神布","qty":58},{"name":"魔法木法杖","qty":1}]}],"普通木魔杖":[{"recipeId":661,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":5},{"name":"棉线","qty":5},{"name":"棉布","qty":5}]}],"桦木魔杖":[{"recipeId":662,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":8},{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":8},{"name":"普通木魔杖","qty":1}]}],"枫木魔杖":[{"recipeId":663,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":12},{"name":"蚕丝","qty":12},{"name":"丝绸","qty":12},{"name":"桦木魔杖","qty":1}]}],"柚木魔杖":[{"recipeId":664,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":18},{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":18},{"name":"枫木魔杖","qty":1}]}],"紫杉木魔杖":[{"recipeId":665,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":24},{"name":"月光线","qty":24},{"name":"月光布","qty":24},{"name":"柚木魔杖","qty":1}]}],"魔法木魔杖":[{"recipeId":666,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":32},{"name":"星丝","qty":32},{"name":"星光绸","qty":32},{"name":"紫杉木魔杖","qty":1}]}],"古树木魔杖":[{"recipeId":667,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":38},{"name":"古神线","qty":38},{"name":"古神布","qty":38},{"name":"魔法木魔杖","qty":1}]}],"棉布魔典":[{"recipeId":668,"profession":"Tailoring","category":"副手","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":11},{"name":"棉布","qty":7}]}],"亚麻布魔典":[{"recipeId":669,"profession":"Tailoring","category":"副手","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":17},{"name":"亚麻布","qty":11},{"name":"棉布魔典","qty":1}]}],"丝绸魔典":[{"recipeId":670,"profession":"Tailoring","category":"副手","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":25},{"name":"丝绸","qty":17},{"name":"亚麻布魔典","qty":1}]}],"蛛网布魔典":[{"recipeId":671,"profession":"Tailoring","category":"副手","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":37},{"name":"蛛网布","qty":25},{"name":"丝绸魔典","qty":1}]}],"月光布魔典":[{"recipeId":672,"profession":"Tailoring","category":"副手","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":51},{"name":"月光布","qty":34},{"name":"蛛网布魔典","qty":1}]}],"星光绸魔典":[{"recipeId":673,"profession":"Tailoring","category":"副手","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":67},{"name":"星光绸","qty":45},{"name":"月光布魔典","qty":1}]}],"古神布魔典":[{"recipeId":674,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":87},{"name":"古神布","qty":58},{"name":"星光绸魔典","qty":1}]}],"棉布法帽":[{"recipeId":675,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":9}]}],"亚麻布法帽":[{"recipeId":676,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":16},{"name":"棉布法帽","qty":1}]}],"丝绸法帽":[{"recipeId":677,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":12},{"name":"丝绸","qty":24},{"name":"亚麻布法帽","qty":1}]}],"蛛网布法帽":[{"recipeId":678,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":35},{"name":"丝绸法帽","qty":1}]}],"月光布法帽":[{"recipeId":679,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":24},{"name":"月光布","qty":49},{"name":"蛛网布法帽","qty":1}]}],"星光绸法帽":[{"recipeId":680,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":32},{"name":"星光绸","qty":64},{"name":"月光布法帽","qty":1}]}],"古神布法帽":[{"recipeId":681,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":38},{"name":"古神布","qty":76},{"name":"星光绸法帽","qty":1}]}],"棉布布鞋":[{"recipeId":682,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":9}]}],"亚麻布布鞋":[{"recipeId":683,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":16},{"name":"棉布布鞋","qty":1}]}],"丝绸布鞋":[{"recipeId":684,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":12},{"name":"丝绸","qty":24},{"name":"亚麻布布鞋","qty":1}]}],"蛛网布布鞋":[{"recipeId":685,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":35},{"name":"丝绸布鞋","qty":1}]}],"月光布布鞋":[{"recipeId":686,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":24},{"name":"月光布","qty":49},{"name":"蛛网布布鞋","qty":1}]}],"星光绸布鞋":[{"recipeId":687,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":32},{"name":"星光绸","qty":64},{"name":"月光布布鞋","qty":1}]}],"古神布布鞋":[{"recipeId":688,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":38},{"name":"古神布","qty":76},{"name":"星光绸布鞋","qty":1}]}],"棉布长袍":[{"recipeId":689,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":13}]}],"亚麻布长袍":[{"recipeId":690,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":7},{"name":"亚麻布","qty":21},{"name":"棉布长袍","qty":1}]}],"丝绸长袍":[{"recipeId":691,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":10},{"name":"丝绸","qty":32},{"name":"亚麻布长袍","qty":1}]}],"蛛网布长袍":[{"recipeId":692,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":16},{"name":"蛛网布","qty":46},{"name":"丝绸长袍","qty":1}]}],"月光布长袍":[{"recipeId":693,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":21},{"name":"月光布","qty":64},{"name":"蛛网布长袍","qty":1}]}],"星光绸长袍":[{"recipeId":694,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":28},{"name":"星光绸","qty":84},{"name":"月光布长袍","qty":1}]}],"古神布长袍":[{"recipeId":695,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":36},{"name":"古神布","qty":109},{"name":"星光绸长袍","qty":1}]}],"棉布护腕":[{"recipeId":696,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":6},{"name":"棉布","qty":6}]}],"亚麻布护腕":[{"recipeId":697,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":10},{"name":"亚麻布","qty":10},{"name":"棉布护腕","qty":1}]}],"丝绸护腕":[{"recipeId":698,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":15},{"name":"丝绸","qty":15},{"name":"亚麻布护腕","qty":1}]}],"蛛网布护腕":[{"recipeId":699,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":22},{"name":"蛛网布","qty":22},{"name":"丝绸护腕","qty":1}]}],"月光布护腕":[{"recipeId":700,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":31},{"name":"月光布","qty":31},{"name":"蛛网布护腕","qty":1}]}],"星光绸护腕":[{"recipeId":701,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":41},{"name":"星光绸","qty":41},{"name":"月光布护腕","qty":1}]}],"古神布护腕":[{"recipeId":702,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":52},{"name":"古神布","qty":52},{"name":"星光绸护腕","qty":1}]}],"棉布裙摆":[{"recipeId":703,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":13}]}],"亚麻布裙摆":[{"recipeId":704,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":7},{"name":"亚麻布","qty":21},{"name":"棉布裙摆","qty":1}]}],"丝绸裙摆":[{"recipeId":705,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":10},{"name":"丝绸","qty":32},{"name":"亚麻布裙摆","qty":1}]}],"蛛网布裙摆":[{"recipeId":706,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":16},{"name":"蛛网布","qty":46},{"name":"丝绸裙摆","qty":1}]}],"月光布裙摆":[{"recipeId":707,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":21},{"name":"月光布","qty":64},{"name":"蛛网布裙摆","qty":1}]}],"星光绸裙摆":[{"recipeId":708,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":28},{"name":"星光绸","qty":84},{"name":"月光布裙摆","qty":1}]}],"古神布裙摆":[{"recipeId":709,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":36},{"name":"古神布","qty":109},{"name":"星光绸裙摆","qty":1}]}],"木坩埚钳":[{"recipeId":11071,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜坩埚钳":[{"recipeId":11072,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木坩埚钳","qty":1}]}],"铁坩埚钳":[{"recipeId":11073,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜坩埚钳","qty":1}]}],"精钢坩埚钳":[{"recipeId":11074,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁坩埚钳","qty":1}]}],"金坩埚钳":[{"recipeId":11075,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢坩埚钳","qty":1}]}],"秘银坩埚钳":[{"recipeId":11076,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金坩埚钳","qty":1}]}],"星陨坩埚钳":[{"recipeId":11077,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银坩埚钳","qty":1}]}],"简易强化锤":[{"recipeId":11081,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"强化锤":[{"recipeId":11082,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"简易强化锤","qty":1}]}],"精制强化锤":[{"recipeId":11083,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"强化锤","qty":1}]}],"高级强化锤":[{"recipeId":11084,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"精制强化锤","qty":1}]}],"大师强化锤":[{"recipeId":11085,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"高级强化锤","qty":1}]}],"传奇强化锤":[{"recipeId":11086,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"大师强化锤","qty":1}]}],"神话强化锤":[{"recipeId":11087,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"传奇强化锤","qty":1}]}],"铜注灵核":[{"recipeId":11201,"profession":"Smithing","category":"材料","sec":2.0,"qty":1,"xp":15,"ingredients":[{"name":"铜锭","qty":32}]}],"铁注灵核":[{"recipeId":11202,"profession":"Smithing","category":"材料","sec":3.0,"qty":1,"xp":33,"ingredients":[{"name":"铁锭","qty":48}]}],"锡注灵核":[{"recipeId":11203,"profession":"Smithing","category":"材料","sec":4.6,"qty":1,"xp":63,"ingredients":[{"name":"锡锭","qty":64}]}],"银注灵核":[{"recipeId":11204,"profession":"Smithing","category":"材料","sec":7.1,"qty":1,"xp":113,"ingredients":[{"name":"银锭","qty":80}]}],"金注灵核":[{"recipeId":11205,"profession":"Smithing","category":"材料","sec":10.8,"qty":1,"xp":195,"ingredients":[{"name":"金锭","qty":96}]}],"秘银注灵核":[{"recipeId":11206,"profession":"Smithing","category":"材料","sec":16.4,"qty":1,"xp":315,"ingredients":[{"name":"秘银锭","qty":112}]}],"星陨注灵核":[{"recipeId":11207,"profession":"Smithing","category":"材料","sec":25.0,"qty":1,"xp":495,"ingredients":[{"name":"星陨锭","qty":128}]}],"初级鲫鱼烤鱼":[{"recipeId":20001,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"鲤鱼烤鱼":[{"recipeId":20002,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效湖虾烤鱼":[{"recipeId":20003,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"湖虾","qty":2}]}],"高级鲶鱼烤鱼":[{"recipeId":20004,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"灵芝","qty":1},{"name":"鲶鱼","qty":2}]}],"特级黄鳝烤鱼":[{"recipeId":20005,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"黄鳝","qty":2}]}],"大师海鲈烤鱼":[{"recipeId":20006,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"月光花","qty":2},{"name":"海鲈","qty":2}]}],"传说金枪鱼烤鱼":[{"recipeId":20007,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级虾刺身":[{"recipeId":20011,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":3}]}],"草鱼刺身":[{"recipeId":20012,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"草鱼","qty":2}]}],"强效鲈鱼刺身":[{"recipeId":20013,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":3}]}],"高级鲶鱼刺身":[{"recipeId":20014,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级河蟹刺身":[{"recipeId":20015,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"河蟹","qty":3}]}],"大师文蛤刺身":[{"recipeId":20016,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"文蛤","qty":2}]}],"传说龙虾刺身":[{"recipeId":20017,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"龙虾","qty":2}]}],"初级蚌丸":[{"recipeId":20021,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"泥鳅丸":[{"recipeId":20022,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效银鱼丸":[{"recipeId":20023,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级鳜鱼丸":[{"recipeId":20024,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鳜鱼","qty":2}]}],"特级鲟鱼丸":[{"recipeId":20025,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师跳跳鱼丸":[{"recipeId":20026,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"跳跳鱼","qty":2}]}],"传说扇贝丸":[{"recipeId":20027,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"古树果实","qty":2},{"name":"扇贝","qty":2}]}],"初级蚌羹":[{"recipeId":20031,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":3}]}],"泥鳅羹":[{"recipeId":20032,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"泥鳅","qty":3}]}],"强效银鱼羹":[{"recipeId":20033,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"银鱼","qty":3}]}],"高级鳜鱼羹":[{"recipeId":20034,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":3}]}],"特级鲟鱼羹":[{"recipeId":20035,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲟鱼","qty":2}]}],"大师跳跳鱼羹":[{"recipeId":20036,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"跳跳鱼","qty":3}]}],"传说扇贝羹":[{"recipeId":20037,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"扇贝","qty":3}]}],"初级极速香煎":[{"recipeId":31001,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"极速香煎":[{"recipeId":31002,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"草鱼","qty":2}]}],"强效极速香煎":[{"recipeId":31003,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级极速香煎":[{"recipeId":31004,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级极速香煎":[{"recipeId":31005,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"海鲈","qty":2}]}],"大师极速香煎":[{"recipeId":31006,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说极速香煎":[{"recipeId":31007,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"珍珠贝","qty":2}]}],"初级暴击香煎":[{"recipeId":31008,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"暴击香煎":[{"recipeId":31009,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效暴击香煎":[{"recipeId":31010,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"湖虾","qty":2}]}],"高级暴击香煎":[{"recipeId":31011,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"黄鳝","qty":2}]}],"特级暴击香煎":[{"recipeId":31012,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"文蛤","qty":2}]}],"大师暴击香煎":[{"recipeId":31013,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说暴击香煎":[{"recipeId":31014,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"海龙","qty":2}]}],"初级精准香煎":[{"recipeId":31015,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"精准香煎":[{"recipeId":31016,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"薄荷","qty":1},{"name":"螺蛳","qty":2}]}],"强效精准香煎":[{"recipeId":31017,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"田螺","qty":2}]}],"高级精准香煎":[{"recipeId":31018,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"河蟹","qty":2}]}],"特级精准香煎":[{"recipeId":31019,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师精准香煎":[{"recipeId":31020,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说精准香煎":[{"recipeId":31021,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"混沌孢子","qty":2},{"name":"深海章鱼","qty":2}]}],"初级护甲炙烤":[{"recipeId":31036,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"护甲炙烤":[{"recipeId":31037,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"鲤鱼","qty":2}]}],"强效护甲炙烤":[{"recipeId":31038,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级护甲炙烤":[{"recipeId":31039,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级护甲炙烤":[{"recipeId":31040,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师护甲炙烤":[{"recipeId":31041,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说护甲炙烤":[{"recipeId":31042,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级抵抗炙烤":[{"recipeId":31043,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"抵抗炙烤":[{"recipeId":31044,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"螺蛳","qty":2}]}],"强效抵抗炙烤":[{"recipeId":31045,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"田螺","qty":2}]}],"高级抵抗炙烤":[{"recipeId":31046,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"河蟹","qty":2}]}],"特级抵抗炙烤":[{"recipeId":31047,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师抵抗炙烤":[{"recipeId":31048,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说抵抗炙烤":[{"recipeId":31049,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"深海章鱼","qty":2}]}],"初级闪避炙烤":[{"recipeId":31050,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"闪避炙烤":[{"recipeId":31051,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"鲤鱼","qty":2}]}],"强效闪避炙烤":[{"recipeId":31052,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级闪避炙烤":[{"recipeId":31053,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级闪避炙烤":[{"recipeId":31054,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师闪避炙烤":[{"recipeId":31055,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说闪避炙烤":[{"recipeId":31056,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"混沌孢子","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级强能香煎":[{"recipeId":31057,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"强能香煎":[{"recipeId":31058,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"薄荷","qty":1},{"name":"草鱼","qty":2}]}],"强效强能香煎":[{"recipeId":31059,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级强能香煎":[{"recipeId":31060,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级强能香煎":[{"recipeId":31061,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"海鲈","qty":2}]}],"大师强能香煎":[{"recipeId":31062,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说强能香煎":[{"recipeId":31063,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"混沌孢子","qty":2},{"name":"珍珠贝","qty":2}]}],"初级生命炙烤":[{"recipeId":31064,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"生命炙烤":[{"recipeId":31065,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"泥鳅","qty":2}]}],"强效生命炙烤":[{"recipeId":31066,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"湖虾","qty":2}]}],"高级生命炙烤":[{"recipeId":31067,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"黄鳝","qty":2}]}],"特级生命炙烤":[{"recipeId":31068,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"文蛤","qty":2}]}],"大师生命炙烤":[{"recipeId":31069,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说生命炙烤":[{"recipeId":31070,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"海龙","qty":2}]}],"初级幸运清蒸":[{"recipeId":31071,"profession":"Cooking","category":"通用料理","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"幸运清蒸":[{"recipeId":31072,"profession":"Cooking","category":"通用料理","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效幸运清蒸":[{"recipeId":31073,"profession":"Cooking","category":"通用料理","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级幸运清蒸":[{"recipeId":31074,"profession":"Cooking","category":"通用料理","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级幸运清蒸":[{"recipeId":31075,"profession":"Cooking","category":"通用料理","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师幸运清蒸":[{"recipeId":31076,"profession":"Cooking","category":"通用料理","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说幸运清蒸":[{"recipeId":31077,"profession":"Cooking","category":"通用料理","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级历练清蒸":[{"recipeId":31078,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"历练清蒸":[{"recipeId":31079,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"草鱼","qty":2}]}],"强效历练清蒸":[{"recipeId":31080,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级历练清蒸":[{"recipeId":31081,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级历练清蒸":[{"recipeId":31082,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"海鲈","qty":2}]}],"大师历练清蒸":[{"recipeId":31083,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说历练清蒸":[{"recipeId":31084,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"混沌孢子","qty":2},{"name":"珍珠贝","qty":2}]}],"初级鱼干":[{"recipeId":32001,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"鱼干":[{"recipeId":32002,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"螺蛳","qty":2}]}],"强效鱼干":[{"recipeId":32003,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"蘑菇","qty":1},{"name":"田螺","qty":2}]}],"高级鱼干":[{"recipeId":32004,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"河蟹","qty":2}]}],"特级鱼干":[{"recipeId":32005,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师鱼干":[{"recipeId":32006,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说鱼干":[{"recipeId":32007,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"深海章鱼","qty":2}]}],"初级鱼饼":[{"recipeId":32011,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"鱼饼":[{"recipeId":32012,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"浆果","qty":1},{"name":"草鱼","qty":2}]}],"强效鱼饼":[{"recipeId":32013,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级鱼饼":[{"recipeId":32014,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级鱼饼":[{"recipeId":32015,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"海鲈","qty":2}]}],"大师鱼饼":[{"recipeId":32016,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说鱼饼":[{"recipeId":32017,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"珍珠贝","qty":2}]}],"鱼露":[{"recipeId":32022,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效鱼露":[{"recipeId":32023,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级鱼露":[{"recipeId":32024,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级鱼露":[{"recipeId":32025,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师鱼露":[{"recipeId":32026,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说鱼露":[{"recipeId":32027,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级鱼油":[{"recipeId":32031,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"鱼油":[{"recipeId":32032,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效鱼油":[{"recipeId":32033,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"湖虾","qty":2}]}],"高级鱼油":[{"recipeId":32034,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"黄鳝","qty":2}]}],"特级鱼油":[{"recipeId":32035,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"文蛤","qty":2}]}],"大师鱼油":[{"recipeId":32036,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说鱼油":[{"recipeId":32037,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"海龙","qty":2}]}],"厨师帽":[{"recipeId":33001,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":8},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"厨师围裙":[{"recipeId":33002,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":12},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"厨师手套":[{"recipeId":33003,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":6},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"厨师长裤":[{"recipeId":33004,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":10},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"厨师木屐":[{"recipeId":33005,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":6},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"渔夫斗笠":[{"recipeId":33006,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":4},{"name":"羽毛","qty":10},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":18}]}],"渔夫蓑衣":[{"recipeId":33007,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":12},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":28}]}],"渔夫手套":[{"recipeId":33008,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":12},{"name":"月光布","qty":12}]}],"渔夫涉水裤":[{"recipeId":33009,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":10},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":12},{"name":"月光布","qty":24}]}],"渔夫草鞋":[{"recipeId":33010,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"羽毛","qty":4},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":14}]}],"伐木工头巾":[{"recipeId":33011,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":8},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"伐木工背心":[{"recipeId":33012,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":12},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"伐木工手套":[{"recipeId":33013,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":6},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"伐木工工装裤":[{"recipeId":33014,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":10},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"伐木工木靴":[{"recipeId":33015,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":6},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"矿工帽":[{"recipeId":33016,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":8},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":36}]}],"矿工背心":[{"recipeId":33017,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":12},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":54}]}],"矿工手套":[{"recipeId":33018,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":22}]}],"矿工护腿":[{"recipeId":33019,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":10},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":44}]}],"矿工钉靴":[{"recipeId":33020,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":28}]}],"采集草帽":[{"recipeId":33021,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":8},{"name":"藤络残环","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"采集罩衫":[{"recipeId":33022,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":12},{"name":"藤络残环","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"采集手套":[{"recipeId":33023,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":6},{"name":"藤络残环","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"采集裙裤":[{"recipeId":33024,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":10},{"name":"藤络残环","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"采集软靴":[{"recipeId":33025,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":6},{"name":"藤络残环","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"工匠便帽":[{"recipeId":33026,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":8},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":42}]}],"工匠围裙":[{"recipeId":33027,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":12},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":64}]}],"工匠手套":[{"recipeId":33028,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":26}]}],"工匠工装裤":[{"recipeId":33029,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":10},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":52}]}],"工匠包头靴":[{"recipeId":33030,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":32}]}],"锻造头巾":[{"recipeId":33031,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":8},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"锻造皮围裙":[{"recipeId":33032,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":12},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"锻造手套":[{"recipeId":33033,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"锻造皮裤":[{"recipeId":33034,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":10},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"锻造皮靴":[{"recipeId":33035,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"裁缝针插帽":[{"recipeId":33036,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":8},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"裁缝量体背心":[{"recipeId":33037,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":12},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"裁缝顶针手套":[{"recipeId":33038,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"裁缝剪裁裤":[{"recipeId":33039,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":10},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"裁缝木底鞋":[{"recipeId":33040,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"炼金兜帽":[{"recipeId":33041,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":8},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"炼金长袍":[{"recipeId":33042,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":12},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"炼金手套":[{"recipeId":33043,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"炼金长裤":[{"recipeId":33044,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":10},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"炼金软靴":[{"recipeId":33045,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"强化护额":[{"recipeId":33046,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":8},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":44}]}],"强化围裙":[{"recipeId":33047,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":12},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":66}]}],"强化手套":[{"recipeId":33048,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":6},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":28}]}],"强化护腿":[{"recipeId":33049,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":10},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":56}]}],"强化重靴":[{"recipeId":33050,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":6},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":34}]}],"熔徽吊坠":[{"recipeId":34001,"profession":"Smithing","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"半熔的军徽","qty":1},{"name":"星陨锭","qty":34}]}],"来路不明的宝石戒":[{"recipeId":34002,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"幻彩蝶翅","qty":1},{"name":"龙鳞皮","qty":30},{"name":"来路不明的宝石","qty":1},{"name":"古神线","qty":30}]}],"余温尖牙坠":[{"recipeId":34003,"profession":"Artisan","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"还带余温的尖牙","qty":1},{"name":"古树木棍","qty":34},{"name":"古树木板","qty":17}]}],"微光水晶坠":[{"recipeId":34004,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"散发微光的水晶","qty":1},{"name":"古神线","qty":34},{"name":"古神布","qty":34}]}],"未熄碎光圣徽":[{"recipeId":34005,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"未熄的碎光","qty":1},{"name":"古神线","qty":34},{"name":"古神布","qty":34}]}],"斩锋徽记":[{"recipeId":34006,"profession":"Smithing","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"未冷的斩痕","qty":1},{"name":"星陨锭","qty":34}]}],"起源项链":[{"recipeId":34007,"profession":"Artisan","category":"其他","sec":120.0,"qty":1,"xp":3802,"ingredients":[{"name":"藤络残环","qty":5},{"name":"矿脉碎核","qty":5},{"name":"年轮断片","qty":5},{"name":"退潮遗鳞","qty":5},{"name":"无对榫芯","qty":5},{"name":"不熄炉芯","qty":5},{"name":"牵梦线头","qty":5},{"name":"初味焦晶","qty":5},{"name":"悬瓶之滴","qty":5},{"name":"未竟灵印","qty":5},{"name":"古树木棍","qty":10},{"name":"星陨锭","qty":10},{"name":"古神线","qty":10}]}],"普通精英旗杆":[{"recipeId":35001,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木精英旗杆":[{"recipeId":35002,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木精英旗杆":[{"recipeId":35003,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木精英旗杆":[{"recipeId":35004,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉精英旗杆":[{"recipeId":35005,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法精英旗杆":[{"recipeId":35006,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树精英旗杆":[{"recipeId":35007,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"普通密度旗杆":[{"recipeId":35011,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木密度旗杆":[{"recipeId":35012,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木密度旗杆":[{"recipeId":35013,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木密度旗杆":[{"recipeId":35014,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉密度旗杆":[{"recipeId":35015,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法密度旗杆":[{"recipeId":35016,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树密度旗杆":[{"recipeId":35017,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"普通疾猎旗杆":[{"recipeId":35021,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木疾猎旗杆":[{"recipeId":35022,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木疾猎旗杆":[{"recipeId":35023,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木疾猎旗杆":[{"recipeId":35024,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉疾猎旗杆":[{"recipeId":35025,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法疾猎旗杆":[{"recipeId":35026,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树疾猎旗杆":[{"recipeId":35027,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"棉布掠珍旗面":[{"recipeId":35101,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻掠珍旗面":[{"recipeId":35102,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸掠珍旗面":[{"recipeId":35103,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网掠珍旗面":[{"recipeId":35104,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光掠珍旗面":[{"recipeId":35105,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光掠珍旗面":[{"recipeId":35106,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神掠珍旗面":[{"recipeId":35107,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"棉布货殖旗面":[{"recipeId":35111,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻货殖旗面":[{"recipeId":35112,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸货殖旗面":[{"recipeId":35113,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网货殖旗面":[{"recipeId":35114,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光货殖旗面":[{"recipeId":35115,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光货殖旗面":[{"recipeId":35116,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神货殖旗面":[{"recipeId":35117,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"棉布专研旗面":[{"recipeId":35121,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻专研旗面":[{"recipeId":35122,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸专研旗面":[{"recipeId":35123,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网专研旗面":[{"recipeId":35124,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光专研旗面":[{"recipeId":35125,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光专研旗面":[{"recipeId":35126,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神专研旗面":[{"recipeId":35127,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"星铸板甲护手":[{"recipeId":37000,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"岩心回声","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨护手","qty":1}]}],"星铸板甲战靴":[{"recipeId":37001,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"风巢翎羽","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨战靴","qty":1}]}],"星轨皮甲护手":[{"recipeId":37002,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":70},{"name":"岩心回声","qty":1},{"name":"古神布","qty":70},{"name":"龙鳞皮护腕","qty":1}]}],"星轨皮甲战靴":[{"recipeId":37003,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"风巢翎羽","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮靴","qty":1}]}],"星辉法手":[{"recipeId":37004,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"残缺的咒页","qty":1},{"name":"古神线","qty":70},{"name":"古神布","qty":70},{"name":"古神布护腕","qty":1}]}],"星辉法靴":[{"recipeId":37005,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝焰矿心","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布布鞋","qty":1}]}],"狂锋头盔":[{"recipeId":37006,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"未葬之骨","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨头盔","qty":1}]}],"狂锋胸甲":[{"recipeId":37007,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨胸甲","qty":1}]}],"狂锋腿甲":[{"recipeId":37008,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨护腿","qty":1}]}],"狂锋巨剑":[{"recipeId":37009,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨剑","qty":1}]},{"recipeId":37042,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨剑","qty":1}]}],"狂锋巨锤":[{"recipeId":37010,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨锤","qty":1}]},{"recipeId":37043,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨锤","qty":1}]}],"狂锋巨斧":[{"recipeId":37011,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨斧","qty":1}]},{"recipeId":37044,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨斧","qty":1}]}],"堡垒头盔":[{"recipeId":37012,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"未葬之骨","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨头盔","qty":1}]}],"堡垒胸甲":[{"recipeId":37013,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨胸甲","qty":1}]}],"堡垒腿甲":[{"recipeId":37014,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨护腿","qty":1}]}],"堡垒战剑":[{"recipeId":37015,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战剑","qty":1}]},{"recipeId":37045,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战剑","qty":1}]}],"堡垒战锤":[{"recipeId":37016,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战锤","qty":1}]},{"recipeId":37046,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战锤","qty":1}]}],"堡垒战斧":[{"recipeId":37017,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战斧","qty":1}]},{"recipeId":37047,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战斧","qty":1}]}],"堡垒壁盾":[{"recipeId":37018,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"错位花种","qty":1},{"name":"古树木板","qty":97},{"name":"星陨锭","qty":97},{"name":"星陨盾","qty":1}]},{"recipeId":37048,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":4800,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":39},{"name":"星陨锭","qty":39},{"name":"堡垒壁盾","qty":1}]}],"暗影面罩":[{"recipeId":37019,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"未葬之骨","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮帽","qty":1}]}],"暗影软甲":[{"recipeId":37020,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"哥布林的幸运钱","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲衣","qty":1}]}],"暗影腿甲":[{"recipeId":37021,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"凝雾之眼","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲裤","qty":1}]}],"暗影匕首":[{"recipeId":37022,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"星陨锭","qty":70},{"name":"星陨匕首","qty":1}]},{"recipeId":37049,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"星陨锭","qty":28},{"name":"暗影匕首","qty":1}]}],"远征猎盔":[{"recipeId":37023,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"未葬之骨","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮帽","qty":1}]}],"远征猎衣":[{"recipeId":37024,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"哥布林的幸运钱","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲衣","qty":1}]}],"远征腿甲":[{"recipeId":37025,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"凝雾之眼","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲裤","qty":1}]}],"远征长弓":[{"recipeId":37026,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"龙鳞皮","qty":39},{"name":"残龙逆鳞","qty":1},{"name":"古树木棍","qty":78},{"name":"古神线","qty":78},{"name":"古树木弓","qty":1}]},{"recipeId":37050,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"龙鳞皮","qty":16},{"name":"王座碎冕","qty":1},{"name":"古树木棍","qty":31},{"name":"古神线","qty":31},{"name":"远征长弓","qty":1}]}],"远征弩":[{"recipeId":37027,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":97},{"name":"星陨锭","qty":49},{"name":"古神线","qty":49},{"name":"古树木弩","qty":1}]},{"recipeId":37051,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":39},{"name":"星陨锭","qty":20},{"name":"古神线","qty":20},{"name":"远征弩","qty":1}]}],"焚界冠冕":[{"recipeId":37028,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"焚界法袍":[{"recipeId":37029,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"焚界长裤":[{"recipeId":37030,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"焚界魔杖":[{"recipeId":37031,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1500,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":51},{"name":"古神线","qty":51},{"name":"古神布","qty":51},{"name":"古树木魔杖","qty":1}]},{"recipeId":37052,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2250,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":20},{"name":"古神线","qty":20},{"name":"古神布","qty":20},{"name":"焚界魔杖","qty":1}]}],"焚界魔典":[{"recipeId":37032,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"潮声圣印","qty":1},{"name":"古神线","qty":117},{"name":"古神布","qty":78},{"name":"古神布魔典","qty":1}]},{"recipeId":37053,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":10500,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古神线","qty":47},{"name":"古神布","qty":31},{"name":"焚界魔典","qty":1}]}],"极寒冠冕":[{"recipeId":37033,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"极寒法袍":[{"recipeId":37034,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"极寒长裤":[{"recipeId":37035,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"极寒魔杖":[{"recipeId":37036,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1500,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":51},{"name":"古神线","qty":51},{"name":"古神布","qty":51},{"name":"古树木魔杖","qty":1}]},{"recipeId":37054,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2250,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":20},{"name":"古神线","qty":20},{"name":"古神布","qty":20},{"name":"极寒魔杖","qty":1}]}],"极寒魔典":[{"recipeId":37037,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"潮声圣印","qty":1},{"name":"古神线","qty":117},{"name":"古神布","qty":78},{"name":"古神布魔典","qty":1}]},{"recipeId":37055,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":10500,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古神线","qty":47},{"name":"古神布","qty":31},{"name":"极寒魔典","qty":1}]}],"圣光冠冕":[{"recipeId":37038,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"圣光法袍":[{"recipeId":37039,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"圣光长裤":[{"recipeId":37040,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"圣光法杖":[{"recipeId":37041,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":78},{"name":"古神线","qty":39},{"name":"古神布","qty":78},{"name":"古树木法杖","qty":1}]},{"recipeId":37056,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":31},{"name":"古神线","qty":16},{"name":"古神布","qty":31},{"name":"圣光法杖","qty":1}]}],"星铸板甲肩甲":[{"recipeId":50001,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"铸星甲片","qty":180}]}],"星轨皮甲肩甲":[{"recipeId":50002,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"韧星皮衬","qty":180}]}],"星辉布甲肩饰":[{"recipeId":50003,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"星纹织片","qty":180}]}],"龙脊堡垒肩甲":[{"recipeId":50004,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"铸星甲片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"龙脊甲核","qty":12},{"name":"星铸板甲肩甲","qty":1}]}],"破阵狂锋肩甲":[{"recipeId":50005,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"铸星甲片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"龙脊甲核","qty":12},{"name":"星铸板甲肩甲","qty":1}]}],"暗契追魂肩甲":[{"recipeId":50006,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"韧星皮衬","qty":492},{"name":"完整星核碎片","qty":340},{"name":"追猎精华","qty":12},{"name":"星轨皮甲肩甲","qty":1}]}],"星轨追猎肩甲":[{"recipeId":50007,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"韧星皮衬","qty":492},{"name":"完整星核碎片","qty":340},{"name":"追猎精华","qty":12},{"name":"星轨皮甲肩甲","qty":1}]}],"霜卫回响肩饰":[{"recipeId":50008,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"焚星接续肩饰":[{"recipeId":50009,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"圣契余辉肩饰":[{"recipeId":50010,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"支护梁":[{"recipeId":51001,"profession":"Artisan","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"魔法木棍","qty":8},{"name":"魔法木板","qty":12}]}],"楔铁":[{"recipeId":51002,"profession":"Smithing","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"银矿石","qty":55},{"name":"金矿石","qty":40}]}],"渔网":[{"recipeId":51003,"profession":"Tailoring","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"隼皮","qty":15},{"name":"幻鹿皮","qty":3},{"name":"星丝","qty":4},{"name":"星光绸","qty":3}]}],"鱼肥":[{"recipeId":51004,"profession":"Cooking","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"风晶石","qty":8},{"name":"月光花","qty":10},{"name":"金枪鱼","qty":10}]}]},"meta_items":{"普通木棍":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木棍":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木棍":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木棍":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木棍":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木棍":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木棍":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木板":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木板":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木板":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木板":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木板":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木板":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木板":{"tier":7,"quality":"Normal","type":"Crafted"},"铜锭":{"tier":1,"quality":"Normal","type":"Crafted"},"铁锭":{"tier":2,"quality":"Normal","type":"Crafted"},"锡锭":{"tier":3,"quality":"Normal","type":"Crafted"},"银锭":{"tier":4,"quality":"Normal","type":"Crafted"},"金锭":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锭":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锭":{"tier":7,"quality":"Normal","type":"Crafted"},"棉线":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻线":{"tier":2,"quality":"Normal","type":"Crafted"},"蚕丝":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网线":{"tier":4,"quality":"Normal","type":"Crafted"},"月光线":{"tier":5,"quality":"Normal","type":"Crafted"},"星丝":{"tier":6,"quality":"Normal","type":"Crafted"},"古神线":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布":{"tier":7,"quality":"Normal","type":"Crafted"},"木斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铜斧":{"tier":2,"quality":"Normal","type":"Crafted"},"铁斧":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨斧":{"tier":7,"quality":"Normal","type":"Crafted"},"木镐":{"tier":1,"quality":"Normal","type":"Crafted"},"铜镐":{"tier":2,"quality":"Normal","type":"Crafted"},"铁镐":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢镐":{"tier":4,"quality":"Normal","type":"Crafted"},"金镐":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银镐":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨镐":{"tier":7,"quality":"Normal","type":"Crafted"},"木制鱼竿":{"tier":1,"quality":"Normal","type":"Crafted"},"铜制鱼竿":{"tier":2,"quality":"Normal","type":"Crafted"},"精巧鱼竿":{"tier":3,"quality":"Normal","type":"Crafted"},"复合鱼竿":{"tier":4,"quality":"Normal","type":"Crafted"},"月光鱼竿":{"tier":5,"quality":"Normal","type":"Crafted"},"星光鱼竿":{"tier":6,"quality":"Normal","type":"Crafted"},"神术鱼竿":{"tier":7,"quality":"Normal","type":"Crafted"},"木制镰刀":{"tier":1,"quality":"Normal","type":"Crafted"},"铜镰刀":{"tier":2,"quality":"Normal","type":"Crafted"},"铁镰刀":{"tier":3,"quality":"Normal","type":"Crafted"},"银镰刀":{"tier":4,"quality":"Normal","type":"Crafted"},"金镰刀":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银镰刀":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨镰刀":{"tier":7,"quality":"Normal","type":"Crafted"},"木凿":{"tier":1,"quality":"Normal","type":"Crafted"},"铜凿":{"tier":2,"quality":"Normal","type":"Crafted"},"铁凿":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢凿":{"tier":4,"quality":"Normal","type":"Crafted"},"金凿":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银凿":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨凿":{"tier":7,"quality":"Normal","type":"Crafted"},"木锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铜锤":{"tier":2,"quality":"Normal","type":"Crafted"},"铁锤":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锤":{"tier":7,"quality":"Normal","type":"Crafted"},"木柄剪刀":{"tier":1,"quality":"Normal","type":"Crafted"},"铜剪刀":{"tier":2,"quality":"Normal","type":"Crafted"},"铁剪刀":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢剪刀":{"tier":4,"quality":"Normal","type":"Crafted"},"金剪刀":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银剪刀":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨剪刀":{"tier":7,"quality":"Normal","type":"Crafted"},"木锅铲":{"tier":1,"quality":"Normal","type":"Crafted"},"铜锅铲":{"tier":2,"quality":"Normal","type":"Crafted"},"铁锅铲":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢锅铲":{"tier":4,"quality":"Normal","type":"Crafted"},"金锅铲":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锅铲":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锅铲":{"tier":7,"quality":"Normal","type":"Crafted"},"星辰斧":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰镐":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰鱼竿":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰镰刀":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰凿":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰锤":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰剪刀":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰锅铲":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰坩埚钳":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰强化锤":{"tier":8,"quality":"Normal","type":"Crafted"},"铜巨剑":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨剑":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨剑":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨剑":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨剑":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨剑":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨剑":{"tier":7,"quality":"Normal","type":"Crafted"},"铜巨锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨锤":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨锤":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜巨斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨斧":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨斧":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨斧":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战剑":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战剑":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战剑":{"tier":3,"quality":"Normal","type":"Crafted"},"银战剑":{"tier":4,"quality":"Normal","type":"Crafted"},"金战剑":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战剑":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战剑":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战锤":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战锤":{"tier":3,"quality":"Normal","type":"Crafted"},"银战锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金战锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战斧":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战斧":{"tier":3,"quality":"Normal","type":"Crafted"},"银战斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金战斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战斧":{"tier":7,"quality":"Normal","type":"Crafted"},"铜盾":{"tier":1,"quality":"Normal","type":"Crafted"},"铁盾":{"tier":2,"quality":"Normal","type":"Crafted"},"锡盾":{"tier":3,"quality":"Normal","type":"Crafted"},"银盾":{"tier":4,"quality":"Normal","type":"Crafted"},"金盾":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银盾":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨盾":{"tier":7,"quality":"Normal","type":"Crafted"},"铜头盔":{"tier":1,"quality":"Normal","type":"Crafted"},"铁头盔":{"tier":2,"quality":"Normal","type":"Crafted"},"锡头盔":{"tier":3,"quality":"Normal","type":"Crafted"},"银头盔":{"tier":4,"quality":"Normal","type":"Crafted"},"金头盔":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银头盔":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨头盔":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战靴":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战靴":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战靴":{"tier":3,"quality":"Normal","type":"Crafted"},"银战靴":{"tier":4,"quality":"Normal","type":"Crafted"},"金战靴":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战靴":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战靴":{"tier":7,"quality":"Normal","type":"Crafted"},"铜胸甲":{"tier":1,"quality":"Normal","type":"Crafted"},"铁胸甲":{"tier":2,"quality":"Normal","type":"Crafted"},"锡胸甲":{"tier":3,"quality":"Normal","type":"Crafted"},"银胸甲":{"tier":4,"quality":"Normal","type":"Crafted"},"金胸甲":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银胸甲":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨胸甲":{"tier":7,"quality":"Normal","type":"Crafted"},"铜护手":{"tier":1,"quality":"Normal","type":"Crafted"},"铁护手":{"tier":2,"quality":"Normal","type":"Crafted"},"锡护手":{"tier":3,"quality":"Normal","type":"Crafted"},"银护手":{"tier":4,"quality":"Normal","type":"Crafted"},"金护手":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银护手":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨护手":{"tier":7,"quality":"Normal","type":"Crafted"},"铜护腿":{"tier":1,"quality":"Normal","type":"Crafted"},"铁护腿":{"tier":2,"quality":"Normal","type":"Crafted"},"锡护腿":{"tier":3,"quality":"Normal","type":"Crafted"},"银护腿":{"tier":4,"quality":"Normal","type":"Crafted"},"金护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银护腿":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨护腿":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木弓":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木弓":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木弓":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木弓":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木弓":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木弓":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木弓":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木弩":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木弩":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木弩":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木弩":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木弩":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木弩":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木弩":{"tier":7,"quality":"Normal","type":"Crafted"},"铜匕首":{"tier":1,"quality":"Normal","type":"Crafted"},"铁匕首":{"tier":2,"quality":"Normal","type":"Crafted"},"锡匕首":{"tier":3,"quality":"Normal","type":"Crafted"},"银匕首":{"tier":4,"quality":"Normal","type":"Crafted"},"金匕首":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银匕首":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨匕首":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮帽":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮帽":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮帽":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮帽":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮帽":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮帽":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮帽":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮靴":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮靴":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮靴":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮靴":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮靴":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮靴":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮靴":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮甲衣":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮甲衣":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮甲衣":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮甲衣":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮甲衣":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮甲衣":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮甲衣":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮护腕":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮护腕":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮护腕":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮护腕":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮护腕":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮护腕":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮护腕":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮甲裤":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮甲裤":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮甲裤":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮甲裤":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮甲裤":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮甲裤":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮甲裤":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木法杖":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木法杖":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木法杖":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木法杖":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木法杖":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木法杖":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木法杖":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木魔杖":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木魔杖":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木魔杖":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木魔杖":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木魔杖":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木魔杖":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木魔杖":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布魔典":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布魔典":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸魔典":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布魔典":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布魔典":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸魔典":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布魔典":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布法帽":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布法帽":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸法帽":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布法帽":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布法帽":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸法帽":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布法帽":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布布鞋":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布布鞋":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸布鞋":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布布鞋":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布布鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸布鞋":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布布鞋":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布长袍":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布长袍":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸长袍":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布长袍":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布长袍":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸长袍":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布长袍":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布护腕":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布护腕":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸护腕":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布护腕":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布护腕":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸护腕":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布护腕":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布裙摆":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布裙摆":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸裙摆":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布裙摆":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布裙摆":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸裙摆":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布裙摆":{"tier":7,"quality":"Normal","type":"Crafted"},"木坩埚钳":{"tier":1,"quality":"Normal","type":"Crafted"},"铜坩埚钳":{"tier":2,"quality":"Normal","type":"Crafted"},"铁坩埚钳":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢坩埚钳":{"tier":4,"quality":"Normal","type":"Crafted"},"金坩埚钳":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银坩埚钳":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨坩埚钳":{"tier":7,"quality":"Normal","type":"Crafted"},"简易强化锤":{"tier":1,"quality":"Normal","type":"Crafted"},"强化锤":{"tier":2,"quality":"Normal","type":"Crafted"},"精制强化锤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级强化锤":{"tier":4,"quality":"Normal","type":"Crafted"},"大师强化锤":{"tier":5,"quality":"Normal","type":"Crafted"},"传奇强化锤":{"tier":6,"quality":"Normal","type":"Crafted"},"神话强化锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜注灵核":{"tier":1,"quality":"Normal","type":"Crafted"},"铁注灵核":{"tier":2,"quality":"Normal","type":"Crafted"},"锡注灵核":{"tier":3,"quality":"Normal","type":"Crafted"},"银注灵核":{"tier":4,"quality":"Normal","type":"Crafted"},"金注灵核":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银注灵核":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨注灵核":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鲫鱼烤鱼":{"tier":1,"quality":"Normal","type":"Crafted"},"鲤鱼烤鱼":{"tier":2,"quality":"Normal","type":"Crafted"},"强效湖虾烤鱼":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鲶鱼烤鱼":{"tier":4,"quality":"Normal","type":"Crafted"},"特级黄鳝烤鱼":{"tier":5,"quality":"Normal","type":"Crafted"},"大师海鲈烤鱼":{"tier":6,"quality":"Normal","type":"Crafted"},"传说金枪鱼烤鱼":{"tier":7,"quality":"Normal","type":"Crafted"},"初级虾刺身":{"tier":1,"quality":"Normal","type":"Crafted"},"草鱼刺身":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鲈鱼刺身":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鲶鱼刺身":{"tier":4,"quality":"Normal","type":"Crafted"},"特级河蟹刺身":{"tier":5,"quality":"Normal","type":"Crafted"},"大师文蛤刺身":{"tier":6,"quality":"Normal","type":"Crafted"},"传说龙虾刺身":{"tier":7,"quality":"Normal","type":"Crafted"},"初级蚌丸":{"tier":1,"quality":"Normal","type":"Crafted"},"泥鳅丸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效银鱼丸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鳜鱼丸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鲟鱼丸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师跳跳鱼丸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说扇贝丸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级蚌羹":{"tier":1,"quality":"Normal","type":"Crafted"},"泥鳅羹":{"tier":2,"quality":"Normal","type":"Crafted"},"强效银鱼羹":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鳜鱼羹":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鲟鱼羹":{"tier":5,"quality":"Normal","type":"Crafted"},"大师跳跳鱼羹":{"tier":6,"quality":"Normal","type":"Crafted"},"传说扇贝羹":{"tier":7,"quality":"Normal","type":"Crafted"},"初级极速香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"极速香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效极速香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级极速香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级极速香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师极速香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说极速香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级暴击香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"暴击香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效暴击香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级暴击香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级暴击香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师暴击香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说暴击香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级精准香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"精准香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效精准香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级精准香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级精准香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师精准香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说精准香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级护甲炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"护甲炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效护甲炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级护甲炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级护甲炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师护甲炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说护甲炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级抵抗炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"抵抗炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效抵抗炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级抵抗炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级抵抗炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师抵抗炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说抵抗炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级闪避炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"闪避炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效闪避炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级闪避炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级闪避炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师闪避炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说闪避炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级强能香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"强能香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效强能香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级强能香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级强能香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师强能香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说强能香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级生命炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"生命炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效生命炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级生命炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级生命炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师生命炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说生命炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级幸运清蒸":{"tier":1,"quality":"Normal","type":"Crafted"},"幸运清蒸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效幸运清蒸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级幸运清蒸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级幸运清蒸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师幸运清蒸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说幸运清蒸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级历练清蒸":{"tier":1,"quality":"Normal","type":"Crafted"},"历练清蒸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效历练清蒸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级历练清蒸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级历练清蒸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师历练清蒸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说历练清蒸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼干":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼干":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼干":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼干":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼干":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼干":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼干":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼饼":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼饼":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼饼":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼饼":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼饼":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼饼":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼饼":{"tier":7,"quality":"Normal","type":"Crafted"},"鱼露":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼露":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼露":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼露":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼露":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼露":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼油":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼油":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼油":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼油":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼油":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼油":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼油":{"tier":7,"quality":"Normal","type":"Crafted"},"厨师帽":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师手套":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师长裤":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师木屐":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫斗笠":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫蓑衣":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫手套":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫涉水裤":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫草鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工头巾":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工背心":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工手套":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工工装裤":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工木靴":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工帽":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工背心":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工手套":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工钉靴":{"tier":5,"quality":"Normal","type":"Crafted"},"采集草帽":{"tier":5,"quality":"Normal","type":"Crafted"},"采集罩衫":{"tier":5,"quality":"Normal","type":"Crafted"},"采集手套":{"tier":5,"quality":"Normal","type":"Crafted"},"采集裙裤":{"tier":5,"quality":"Normal","type":"Crafted"},"采集软靴":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠便帽":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠手套":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠工装裤":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠包头靴":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造头巾":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造手套":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮裤":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮靴":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝针插帽":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝量体背心":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝顶针手套":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝剪裁裤":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝木底鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金兜帽":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金长袍":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金手套":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金长裤":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金软靴":{"tier":5,"quality":"Normal","type":"Crafted"},"强化护额":{"tier":5,"quality":"Normal","type":"Crafted"},"强化围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"强化手套":{"tier":5,"quality":"Normal","type":"Crafted"},"强化护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"强化重靴":{"tier":5,"quality":"Normal","type":"Crafted"},"熔徽吊坠":{"tier":7,"quality":"Normal","type":"Crafted"},"来路不明的宝石戒":{"tier":7,"quality":"Normal","type":"Crafted"},"余温尖牙坠":{"tier":7,"quality":"Normal","type":"Crafted"},"微光水晶坠":{"tier":7,"quality":"Normal","type":"Crafted"},"未熄碎光圣徽":{"tier":7,"quality":"Normal","type":"Crafted"},"斩锋徽记":{"tier":7,"quality":"Normal","type":"Crafted"},"起源项链":{"tier":8,"quality":"Normal","type":"Crafted"},"普通精英旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木精英旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木精英旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木精英旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉精英旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法精英旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树精英旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"普通密度旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木密度旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木密度旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木密度旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉密度旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法密度旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树密度旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"普通疾猎旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木疾猎旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木疾猎旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木疾猎旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉疾猎旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法疾猎旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树疾猎旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布掠珍旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻掠珍旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸掠珍旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网掠珍旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光掠珍旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光掠珍旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神掠珍旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布货殖旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻货殖旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸货殖旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网货殖旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光货殖旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光货殖旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神货殖旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布专研旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻专研旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸专研旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网专研旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光专研旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光专研旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神专研旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"星铸板甲护手":{"tier":8,"quality":"Normal","type":"Crafted"},"星铸板甲战靴":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲护手":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲战靴":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉法手":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉法靴":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋头盔":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋胸甲":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨剑":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨锤":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨斧":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒头盔":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒胸甲":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战剑":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战锤":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战斧":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒壁盾":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影面罩":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影软甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影匕首":{"tier":8,"quality":"Normal","type":"Crafted"},"远征猎盔":{"tier":8,"quality":"Normal","type":"Crafted"},"远征猎衣":{"tier":8,"quality":"Normal","type":"Crafted"},"远征腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"远征长弓":{"tier":8,"quality":"Normal","type":"Crafted"},"远征弩":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界魔杖":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界魔典":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒魔杖":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒魔典":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光法杖":{"tier":8,"quality":"Normal","type":"Crafted"},"星铸板甲肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉布甲肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"龙脊堡垒肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"破阵狂锋肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗契追魂肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨追猎肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"霜卫回响肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"焚星接续肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"圣契余辉肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"支护梁":{"tier":6,"quality":"Normal","type":"Crafted"},"楔铁":{"tier":6,"quality":"Normal","type":"Crafted"},"渔网":{"tier":6,"quality":"Normal","type":"Crafted"},"鱼肥":{"tier":6,"quality":"Normal","type":"Crafted"}},"mitems":{"普通原木":{"t":1,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"桦木":{"t":2,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"枫木":{"t":3,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"柚木":{"t":4,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"紫杉木":{"t":5,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"魔法木":{"t":6,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"古树原木":{"t":7,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"铜矿石":{"t":1,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"铁矿石":{"t":2,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"锡矿石":{"t":3,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"银矿石":{"t":4,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"金矿石":{"t":5,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"秘银矿石":{"t":6,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"星陨矿石":{"t":7,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"棉花":{"t":1,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"小麦":{"t":1,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"鸡蛋":{"t":1,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"野草":{"t":1,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"亚麻":{"t":2,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"薄荷":{"t":2,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"蒲公英":{"t":2,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"浆果":{"t":2,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"蚕茧":{"t":3,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"野果":{"t":3,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"蘑菇":{"t":3,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"树脂":{"t":3,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"蜘蛛丝":{"t":4,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"灵芝":{"t":4,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"蜂蜜":{"t":4,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"松果":{"t":4,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"月光亚麻":{"t":5,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"高山草药":{"t":5,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"羽毛":{"t":5,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"风晶石":{"t":5,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"星光蚕茧":{"t":6,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"月光花":{"t":6,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"精灵草":{"t":6,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"幻彩蝶翅":{"t":6,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"古神丝":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"古树果实":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"混沌孢子":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"龙鳞苔":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"小鲫鱼":{"t":1,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"溪虾":{"t":1,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"河蚌":{"t":1,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"鲤鱼":{"t":2,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"草鱼":{"t":2,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"泥鳅":{"t":2,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"螺蛳":{"t":2,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"鲈鱼":{"t":3,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"银鱼":{"t":3,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"湖虾":{"t":3,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"田螺":{"t":3,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"鳜鱼":{"t":4,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"鲶鱼":{"t":4,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"黄鳝":{"t":4,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"河蟹":{"t":4,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"鲟鱼":{"t":5,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"海鲈":{"t":5,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"文蛤":{"t":5,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"跳跳鱼":{"t":5,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"金枪鱼":{"t":6,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"龙虾":{"t":6,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"扇贝":{"t":6,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"墨鱼":{"t":6,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"蓝鳍金枪鱼":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"珍珠贝":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"海龙":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"深海章鱼":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"兔皮":{"t":1,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"狼皮":{"t":2,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"虎皮":{"t":3,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"熊皮":{"t":4,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"隼皮":{"t":5,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"幻鹿皮":{"t":6,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"龙鳞皮":{"t":7,"ty":"Resource","c":"Leather","sk":null,"q":"Normal"},"来路不明的宝石":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"半熔的军徽":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"还带余温的尖牙":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"散发微光的水晶":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"未熄的碎光":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"未冷的斩痕":{"t":4,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"藤络残环":{"t":8,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"矿脉碎核":{"t":8,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"年轮断片":{"t":8,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"退潮遗鳞":{"t":8,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"无对榫芯":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"不熄炉芯":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"牵梦线头":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"初味焦晶":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"悬瓶之滴":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"未竟灵印":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"哥布林的幸运钱":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"凝雾之眼":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"未葬之骨":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"虎王断爪":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"岩心回声":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"残缺的咒页":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"风巢翎羽":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"凝焰矿心":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"错位花种":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"潮声圣印":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"残龙逆鳞":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"坠星余烬":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"裂隙残响":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"王座碎冕":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"脉心晶":{"t":7,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"渊核晶":{"t":7,"ty":"Resource","c":null,"sk":"Mining","q":"Normal"},"年轮琥珀":{"t":7,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"根脉之魂":{"t":7,"ty":"Resource","c":null,"sk":"Logging","q":"Normal"},"星孢团":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"世界芽":{"t":7,"ty":"Resource","c":null,"sk":"Gathering","q":"Normal"},"深海珠母":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"渊潮之泪":{"t":7,"ty":"Resource","c":null,"sk":"Fishing","q":"Normal"},"龙脊堡垒钥匙碎片":{"t":7,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"远征星尘":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"铸星甲片":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"韧星皮衬":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"星纹织片":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"完整星核碎片":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"龙脊甲核":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"追猎精华":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"圣契残片":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"坠星铸造所钥匙碎片":{"t":8,"ty":"Resource","c":null,"sk":null,"q":"Normal"},"普通木棍":{"t":1,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"桦木棍":{"t":2,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"枫木棍":{"t":3,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"柚木棍":{"t":4,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"紫杉木棍":{"t":5,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"魔法木棍":{"t":6,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"古树木棍":{"t":7,"ty":"Crafted","c":"WoodStick","sk":null,"q":"Normal"},"普通木板":{"t":1,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"桦木板":{"t":2,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"枫木板":{"t":3,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"柚木板":{"t":4,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"紫杉木板":{"t":5,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"魔法木板":{"t":6,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"古树木板":{"t":7,"ty":"Crafted","c":"WoodPlank","sk":null,"q":"Normal"},"铜锭":{"t":1,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"铁锭":{"t":2,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"锡锭":{"t":3,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"银锭":{"t":4,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"金锭":{"t":5,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"秘银锭":{"t":6,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"星陨锭":{"t":7,"ty":"Crafted","c":"MetalIngot","sk":null,"q":"Normal"},"棉线":{"t":1,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"亚麻线":{"t":2,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"蚕丝":{"t":3,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"蛛网线":{"t":4,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"月光线":{"t":5,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"星丝":{"t":6,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"古神线":{"t":7,"ty":"Crafted","c":"Thread","sk":null,"q":"Normal"},"棉布":{"t":1,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"亚麻布":{"t":2,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"丝绸":{"t":3,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"蛛网布":{"t":4,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"月光布":{"t":5,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"星光绸":{"t":6,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"古神布":{"t":7,"ty":"Crafted","c":"Cloth","sk":null,"q":"Normal"},"木斧":{"t":1,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"铜斧":{"t":2,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"铁斧":{"t":3,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"精钢斧":{"t":4,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"金斧":{"t":5,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"秘银斧":{"t":6,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"星陨斧":{"t":7,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"木镐":{"t":1,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"铜镐":{"t":2,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"铁镐":{"t":3,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"精钢镐":{"t":4,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"金镐":{"t":5,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"秘银镐":{"t":6,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"星陨镐":{"t":7,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"木制鱼竿":{"t":1,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"铜制鱼竿":{"t":2,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"精巧鱼竿":{"t":3,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"复合鱼竿":{"t":4,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"月光鱼竿":{"t":5,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"星光鱼竿":{"t":6,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"神术鱼竿":{"t":7,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"木制镰刀":{"t":1,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"铜镰刀":{"t":2,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"铁镰刀":{"t":3,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"银镰刀":{"t":4,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"金镰刀":{"t":5,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"秘银镰刀":{"t":6,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"星陨镰刀":{"t":7,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"铜巨剑":{"t":1,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"铁巨剑":{"t":2,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"锡巨剑":{"t":3,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"银巨剑":{"t":4,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"金巨剑":{"t":5,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"秘银巨剑":{"t":6,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"星陨巨剑":{"t":7,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"铜巨锤":{"t":1,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"铁巨锤":{"t":2,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"锡巨锤":{"t":3,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"银巨锤":{"t":4,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"金巨锤":{"t":5,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"秘银巨锤":{"t":6,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"星陨巨锤":{"t":7,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"铜巨斧":{"t":1,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"铁巨斧":{"t":2,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"锡巨斧":{"t":3,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"银巨斧":{"t":4,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"金巨斧":{"t":5,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"秘银巨斧":{"t":6,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"星陨巨斧":{"t":7,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"铜战剑":{"t":1,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"铁战剑":{"t":2,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"锡战剑":{"t":3,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"银战剑":{"t":4,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"金战剑":{"t":5,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"秘银战剑":{"t":6,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"星陨战剑":{"t":7,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"铜战锤":{"t":1,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"铁战锤":{"t":2,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"锡战锤":{"t":3,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"银战锤":{"t":4,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"金战锤":{"t":5,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"秘银战锤":{"t":6,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"星陨战锤":{"t":7,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"铜战斧":{"t":1,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"铁战斧":{"t":2,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"锡战斧":{"t":3,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"银战斧":{"t":4,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"金战斧":{"t":5,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"秘银战斧":{"t":6,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"星陨战斧":{"t":7,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"普通木弓":{"t":1,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"桦木弓":{"t":2,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"枫木弓":{"t":3,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"柚木弓":{"t":4,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"紫杉木弓":{"t":5,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"魔法木弓":{"t":6,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"古树木弓":{"t":7,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"普通木弩":{"t":1,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"桦木弩":{"t":2,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"枫木弩":{"t":3,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"柚木弩":{"t":4,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"紫杉木弩":{"t":5,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"魔法木弩":{"t":6,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"古树木弩":{"t":7,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"铜匕首":{"t":1,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"铁匕首":{"t":2,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"锡匕首":{"t":3,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"银匕首":{"t":4,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"金匕首":{"t":5,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"秘银匕首":{"t":6,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"星陨匕首":{"t":7,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"普通木法杖":{"t":1,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"桦木法杖":{"t":2,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"枫木法杖":{"t":3,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"柚木法杖":{"t":4,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"紫杉木法杖":{"t":5,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"魔法木法杖":{"t":6,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"古树木法杖":{"t":7,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"普通木魔杖":{"t":1,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"桦木魔杖":{"t":2,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"枫木魔杖":{"t":3,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"柚木魔杖":{"t":4,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"紫杉木魔杖":{"t":5,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"魔法木魔杖":{"t":6,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"古树木魔杖":{"t":7,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"铜盾":{"t":1,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"铁盾":{"t":2,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"锡盾":{"t":3,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"银盾":{"t":4,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"金盾":{"t":5,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"秘银盾":{"t":6,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"星陨盾":{"t":7,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"棉布魔典":{"t":1,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"亚麻布魔典":{"t":2,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"丝绸魔典":{"t":3,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"蛛网布魔典":{"t":4,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"月光布魔典":{"t":5,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"星光绸魔典":{"t":6,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"古神布魔典":{"t":7,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"铜头盔":{"t":1,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"铁头盔":{"t":2,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"锡头盔":{"t":3,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"银头盔":{"t":4,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"金头盔":{"t":5,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"秘银头盔":{"t":6,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"星陨头盔":{"t":7,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"铜战靴":{"t":1,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"铁战靴":{"t":2,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"锡战靴":{"t":3,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"银战靴":{"t":4,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"金战靴":{"t":5,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"秘银战靴":{"t":6,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"星陨战靴":{"t":7,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"铜胸甲":{"t":1,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"铁胸甲":{"t":2,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"锡胸甲":{"t":3,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"银胸甲":{"t":4,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"金胸甲":{"t":5,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"秘银胸甲":{"t":6,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"星陨胸甲":{"t":7,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"铜护手":{"t":1,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"铁护手":{"t":2,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"锡护手":{"t":3,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"银护手":{"t":4,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"金护手":{"t":5,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"秘银护手":{"t":6,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"星陨护手":{"t":7,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"铜护腿":{"t":1,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"铁护腿":{"t":2,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"锡护腿":{"t":3,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"银护腿":{"t":4,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"金护腿":{"t":5,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"秘银护腿":{"t":6,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"星陨护腿":{"t":7,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"兔皮皮帽":{"t":1,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"狼皮皮帽":{"t":2,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"虎皮皮帽":{"t":3,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"熊皮皮帽":{"t":4,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"隼皮皮帽":{"t":5,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"幻鹿皮皮帽":{"t":6,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"龙鳞皮皮帽":{"t":7,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"兔皮皮靴":{"t":1,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"狼皮皮靴":{"t":2,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"虎皮皮靴":{"t":3,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"熊皮皮靴":{"t":4,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"隼皮皮靴":{"t":5,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"幻鹿皮皮靴":{"t":6,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"龙鳞皮皮靴":{"t":7,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"兔皮皮甲衣":{"t":1,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"狼皮皮甲衣":{"t":2,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"虎皮皮甲衣":{"t":3,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"熊皮皮甲衣":{"t":4,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"隼皮皮甲衣":{"t":5,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"幻鹿皮皮甲衣":{"t":6,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"龙鳞皮皮甲衣":{"t":7,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"兔皮护腕":{"t":1,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"狼皮护腕":{"t":2,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"虎皮护腕":{"t":3,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"熊皮护腕":{"t":4,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"隼皮护腕":{"t":5,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"幻鹿皮护腕":{"t":6,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"龙鳞皮护腕":{"t":7,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"兔皮皮甲裤":{"t":1,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"狼皮皮甲裤":{"t":2,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"虎皮皮甲裤":{"t":3,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"熊皮皮甲裤":{"t":4,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"隼皮皮甲裤":{"t":5,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"幻鹿皮皮甲裤":{"t":6,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"龙鳞皮皮甲裤":{"t":7,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"棉布法帽":{"t":1,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"亚麻布法帽":{"t":2,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"丝绸法帽":{"t":3,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"蛛网布法帽":{"t":4,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"月光布法帽":{"t":5,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"星光绸法帽":{"t":6,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"古神布法帽":{"t":7,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"棉布布鞋":{"t":1,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"亚麻布布鞋":{"t":2,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"丝绸布鞋":{"t":3,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"蛛网布布鞋":{"t":4,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"月光布布鞋":{"t":5,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"星光绸布鞋":{"t":6,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"古神布布鞋":{"t":7,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"棉布长袍":{"t":1,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"亚麻布长袍":{"t":2,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"丝绸长袍":{"t":3,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"蛛网布长袍":{"t":4,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"月光布长袍":{"t":5,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"星光绸长袍":{"t":6,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"古神布长袍":{"t":7,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"棉布护腕":{"t":1,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"亚麻布护腕":{"t":2,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"丝绸护腕":{"t":3,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"蛛网布护腕":{"t":4,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"月光布护腕":{"t":5,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"星光绸护腕":{"t":6,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"古神布护腕":{"t":7,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"棉布裙摆":{"t":1,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"亚麻布裙摆":{"t":2,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"丝绸裙摆":{"t":3,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"蛛网布裙摆":{"t":4,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"月光布裙摆":{"t":5,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"星光绸裙摆":{"t":6,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"古神布裙摆":{"t":7,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"新手巨剑":{"t":1,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Normal"},"新手弓":{"t":1,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Normal"},"新手法杖":{"t":1,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Normal"},"新手巨锤":{"t":1,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Normal"},"新手巨斧":{"t":1,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Normal"},"新手战剑":{"t":1,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Normal"},"新手战锤":{"t":1,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Normal"},"新手战斧":{"t":1,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Normal"},"新手盾牌":{"t":1,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Normal"},"新手弩":{"t":1,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Normal"},"新手匕首":{"t":1,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Normal"},"新手魔杖":{"t":1,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Normal"},"新手魔典":{"t":1,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Normal"},"木凿":{"t":1,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"铜凿":{"t":2,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"铁凿":{"t":3,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"精钢凿":{"t":4,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"金凿":{"t":5,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"秘银凿":{"t":6,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"星陨凿":{"t":7,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"木锤":{"t":1,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"铜锤":{"t":2,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"铁锤":{"t":3,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"精钢锤":{"t":4,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"金锤":{"t":5,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"秘银锤":{"t":6,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"星陨锤":{"t":7,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"木柄剪刀":{"t":1,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"铜剪刀":{"t":2,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"铁剪刀":{"t":3,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"精钢剪刀":{"t":4,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"金剪刀":{"t":5,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"秘银剪刀":{"t":6,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"星陨剪刀":{"t":7,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"木锅铲":{"t":1,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"铜锅铲":{"t":2,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"铁锅铲":{"t":3,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"精钢锅铲":{"t":4,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"金锅铲":{"t":5,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"秘银锅铲":{"t":6,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"星陨锅铲":{"t":7,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"星辰斧":{"t":8,"ty":"Crafted","c":"ToolAxe","sk":null,"q":"Normal"},"星辰镐":{"t":8,"ty":"Crafted","c":"ToolPickaxe","sk":null,"q":"Normal"},"星辰鱼竿":{"t":8,"ty":"Crafted","c":"ToolRod","sk":null,"q":"Normal"},"星辰镰刀":{"t":8,"ty":"Crafted","c":"ToolSickle","sk":null,"q":"Normal"},"星辰凿":{"t":8,"ty":"Crafted","c":"ToolChisel","sk":null,"q":"Normal"},"星辰锤":{"t":8,"ty":"Crafted","c":"ToolHammer","sk":null,"q":"Normal"},"星辰剪刀":{"t":8,"ty":"Crafted","c":"ToolScissors","sk":null,"q":"Normal"},"星辰锅铲":{"t":8,"ty":"Crafted","c":"ToolSpatula","sk":null,"q":"Normal"},"星辰坩埚钳":{"t":8,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"星辰强化锤":{"t":8,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"初级鲫鱼烤鱼":{"t":1,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"鲤鱼烤鱼":{"t":2,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"强效湖虾烤鱼":{"t":3,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"高级鲶鱼烤鱼":{"t":4,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"特级黄鳝烤鱼":{"t":5,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"大师海鲈烤鱼":{"t":6,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"传说金枪鱼烤鱼":{"t":7,"ty":"Crafted","c":"PotionHealthInstant","sk":null,"q":"Normal"},"新手虾刺身":{"t":1,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"新手蚌羹":{"t":1,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"初级虾刺身":{"t":1,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"草鱼刺身":{"t":2,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"强效鲈鱼刺身":{"t":3,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"高级鲶鱼刺身":{"t":4,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"特级河蟹刺身":{"t":5,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"大师文蛤刺身":{"t":6,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"传说龙虾刺身":{"t":7,"ty":"Crafted","c":"PotionHealthOverTime","sk":null,"q":"Normal"},"初级蚌丸":{"t":1,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"泥鳅丸":{"t":2,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"强效银鱼丸":{"t":3,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"高级鳜鱼丸":{"t":4,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"特级鲟鱼丸":{"t":5,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"大师跳跳鱼丸":{"t":6,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"传说扇贝丸":{"t":7,"ty":"Crafted","c":"PotionManaInstant","sk":null,"q":"Normal"},"初级蚌羹":{"t":1,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"泥鳅羹":{"t":2,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"强效银鱼羹":{"t":3,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"高级鳜鱼羹":{"t":4,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"特级鲟鱼羹":{"t":5,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"大师跳跳鱼羹":{"t":6,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"传说扇贝羹":{"t":7,"ty":"Crafted","c":"PotionManaOverTime","sk":null,"q":"Normal"},"初级极速香煎":{"t":1,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"极速香煎":{"t":2,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"强效极速香煎":{"t":3,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"高级极速香煎":{"t":4,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"特级极速香煎":{"t":5,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"大师极速香煎":{"t":6,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"传说极速香煎":{"t":7,"ty":"Crafted","c":"PotionBuffHaste","sk":null,"q":"Normal"},"初级暴击香煎":{"t":1,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"暴击香煎":{"t":2,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"强效暴击香煎":{"t":3,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"高级暴击香煎":{"t":4,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"特级暴击香煎":{"t":5,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"大师暴击香煎":{"t":6,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"传说暴击香煎":{"t":7,"ty":"Crafted","c":"PotionBuffCrit","sk":null,"q":"Normal"},"初级精准香煎":{"t":1,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"精准香煎":{"t":2,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"强效精准香煎":{"t":3,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"高级精准香煎":{"t":4,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"特级精准香煎":{"t":5,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"大师精准香煎":{"t":6,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"传说精准香煎":{"t":7,"ty":"Crafted","c":"PotionBuffHit","sk":null,"q":"Normal"},"初级护甲炙烤":{"t":1,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"护甲炙烤":{"t":2,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"强效护甲炙烤":{"t":3,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"高级护甲炙烤":{"t":4,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"特级护甲炙烤":{"t":5,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"大师护甲炙烤":{"t":6,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"传说护甲炙烤":{"t":7,"ty":"Crafted","c":"PotionBuffArmor","sk":null,"q":"Normal"},"初级抵抗炙烤":{"t":1,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"抵抗炙烤":{"t":2,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"强效抵抗炙烤":{"t":3,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"高级抵抗炙烤":{"t":4,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"特级抵抗炙烤":{"t":5,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"大师抵抗炙烤":{"t":6,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"传说抵抗炙烤":{"t":7,"ty":"Crafted","c":"PotionBuffDamageReduction","sk":null,"q":"Normal"},"初级闪避炙烤":{"t":1,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"闪避炙烤":{"t":2,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"强效闪避炙烤":{"t":3,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"高级闪避炙烤":{"t":4,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"特级闪避炙烤":{"t":5,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"大师闪避炙烤":{"t":6,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"传说闪避炙烤":{"t":7,"ty":"Crafted","c":"PotionBuffDodge","sk":null,"q":"Normal"},"初级强能香煎":{"t":1,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"强能香煎":{"t":2,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"强效强能香煎":{"t":3,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"高级强能香煎":{"t":4,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"特级强能香煎":{"t":5,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"大师强能香煎":{"t":6,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"传说强能香煎":{"t":7,"ty":"Crafted","c":"PotionBuffPower","sk":null,"q":"Normal"},"初级生命炙烤":{"t":1,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"生命炙烤":{"t":2,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"强效生命炙烤":{"t":3,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"高级生命炙烤":{"t":4,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"特级生命炙烤":{"t":5,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"大师生命炙烤":{"t":6,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"传说生命炙烤":{"t":7,"ty":"Crafted","c":"PotionBuffHealth","sk":null,"q":"Normal"},"木坩埚钳":{"t":1,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"铜坩埚钳":{"t":2,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"铁坩埚钳":{"t":3,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"精钢坩埚钳":{"t":4,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"金坩埚钳":{"t":5,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"秘银坩埚钳":{"t":6,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"星陨坩埚钳":{"t":7,"ty":"Crafted","c":"ToolTongs","sk":null,"q":"Normal"},"简易强化锤":{"t":1,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"强化锤":{"t":2,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"精制强化锤":{"t":3,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"高级强化锤":{"t":4,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"大师强化锤":{"t":5,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"传奇强化锤":{"t":6,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"神话强化锤":{"t":7,"ty":"Crafted","c":"ToolEnhance","sk":null,"q":"Normal"},"初级幸运清蒸":{"t":1,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"幸运清蒸":{"t":2,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"强效幸运清蒸":{"t":3,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"高级幸运清蒸":{"t":4,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"特级幸运清蒸":{"t":5,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"大师幸运清蒸":{"t":6,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"传说幸运清蒸":{"t":7,"ty":"Crafted","c":"PotionBuffLoot","sk":null,"q":"Normal"},"初级历练清蒸":{"t":1,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"历练清蒸":{"t":2,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"强效历练清蒸":{"t":3,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"高级历练清蒸":{"t":4,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"特级历练清蒸":{"t":5,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"大师历练清蒸":{"t":6,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"传说历练清蒸":{"t":7,"ty":"Crafted","c":"PotionBuffCombatXp","sk":null,"q":"Normal"},"铜注灵核":{"t":1,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"铁注灵核":{"t":2,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"锡注灵核":{"t":3,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"银注灵核":{"t":4,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"金注灵核":{"t":5,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"秘银注灵核":{"t":6,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"星陨注灵核":{"t":7,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"星辰注灵核":{"t":8,"ty":"Crafted","c":"EnhancementCore","sk":null,"q":"Normal"},"初级鱼干":{"t":1,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"鱼干":{"t":2,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"强效鱼干":{"t":3,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"高级鱼干":{"t":4,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"特级鱼干":{"t":5,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"大师鱼干":{"t":6,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"传说鱼干":{"t":7,"ty":"Crafted","c":"PotionYield","sk":null,"q":"Normal"},"初级鱼饼":{"t":1,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"鱼饼":{"t":2,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"强效鱼饼":{"t":3,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"高级鱼饼":{"t":4,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"特级鱼饼":{"t":5,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"大师鱼饼":{"t":6,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"传说鱼饼":{"t":7,"ty":"Crafted","c":"PotionSpeed","sk":null,"q":"Normal"},"鱼露":{"t":2,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"强效鱼露":{"t":3,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"高级鱼露":{"t":4,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"特级鱼露":{"t":5,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"大师鱼露":{"t":6,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"传说鱼露":{"t":7,"ty":"Crafted","c":"PotionLevel","sk":null,"q":"Normal"},"初级鱼油":{"t":1,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"鱼油":{"t":2,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"强效鱼油":{"t":3,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"高级鱼油":{"t":4,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"特级鱼油":{"t":5,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"大师鱼油":{"t":6,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"传说鱼油":{"t":7,"ty":"Crafted","c":"PotionXp","sk":null,"q":"Normal"},"厨师帽":{"t":5,"ty":"Crafted","c":"ArmorChefHead","sk":null,"q":"Normal"},"厨师围裙":{"t":5,"ty":"Crafted","c":"ArmorChefChest","sk":null,"q":"Normal"},"厨师手套":{"t":5,"ty":"Crafted","c":"ArmorChefHands","sk":null,"q":"Normal"},"厨师长裤":{"t":5,"ty":"Crafted","c":"ArmorChefLegs","sk":null,"q":"Normal"},"厨师木屐":{"t":5,"ty":"Crafted","c":"ArmorChefFeet","sk":null,"q":"Normal"},"渔夫斗笠":{"t":5,"ty":"Crafted","c":"ArmorFisherHead","sk":null,"q":"Normal"},"渔夫蓑衣":{"t":5,"ty":"Crafted","c":"ArmorFisherChest","sk":null,"q":"Normal"},"渔夫手套":{"t":5,"ty":"Crafted","c":"ArmorFisherHands","sk":null,"q":"Normal"},"渔夫涉水裤":{"t":5,"ty":"Crafted","c":"ArmorFisherLegs","sk":null,"q":"Normal"},"渔夫草鞋":{"t":5,"ty":"Crafted","c":"ArmorFisherFeet","sk":null,"q":"Normal"},"伐木工头巾":{"t":5,"ty":"Crafted","c":"ArmorLoggerHead","sk":null,"q":"Normal"},"伐木工背心":{"t":5,"ty":"Crafted","c":"ArmorLoggerChest","sk":null,"q":"Normal"},"伐木工手套":{"t":5,"ty":"Crafted","c":"ArmorLoggerHands","sk":null,"q":"Normal"},"伐木工工装裤":{"t":5,"ty":"Crafted","c":"ArmorLoggerLegs","sk":null,"q":"Normal"},"伐木工木靴":{"t":5,"ty":"Crafted","c":"ArmorLoggerFeet","sk":null,"q":"Normal"},"矿工帽":{"t":5,"ty":"Crafted","c":"ArmorMinerHead","sk":null,"q":"Normal"},"矿工背心":{"t":5,"ty":"Crafted","c":"ArmorMinerChest","sk":null,"q":"Normal"},"矿工手套":{"t":5,"ty":"Crafted","c":"ArmorMinerHands","sk":null,"q":"Normal"},"矿工护腿":{"t":5,"ty":"Crafted","c":"ArmorMinerLegs","sk":null,"q":"Normal"},"矿工钉靴":{"t":5,"ty":"Crafted","c":"ArmorMinerFeet","sk":null,"q":"Normal"},"采集草帽":{"t":5,"ty":"Crafted","c":"ArmorGathererHead","sk":null,"q":"Normal"},"采集罩衫":{"t":5,"ty":"Crafted","c":"ArmorGathererChest","sk":null,"q":"Normal"},"采集手套":{"t":5,"ty":"Crafted","c":"ArmorGathererHands","sk":null,"q":"Normal"},"采集裙裤":{"t":5,"ty":"Crafted","c":"ArmorGathererLegs","sk":null,"q":"Normal"},"采集软靴":{"t":5,"ty":"Crafted","c":"ArmorGathererFeet","sk":null,"q":"Normal"},"工匠便帽":{"t":5,"ty":"Crafted","c":"ArmorArtisanHead","sk":null,"q":"Normal"},"工匠围裙":{"t":5,"ty":"Crafted","c":"ArmorArtisanChest","sk":null,"q":"Normal"},"工匠手套":{"t":5,"ty":"Crafted","c":"ArmorArtisanHands","sk":null,"q":"Normal"},"工匠工装裤":{"t":5,"ty":"Crafted","c":"ArmorArtisanLegs","sk":null,"q":"Normal"},"工匠包头靴":{"t":5,"ty":"Crafted","c":"ArmorArtisanFeet","sk":null,"q":"Normal"},"锻造头巾":{"t":5,"ty":"Crafted","c":"ArmorSmithHead","sk":null,"q":"Normal"},"锻造皮围裙":{"t":5,"ty":"Crafted","c":"ArmorSmithChest","sk":null,"q":"Normal"},"锻造手套":{"t":5,"ty":"Crafted","c":"ArmorSmithHands","sk":null,"q":"Normal"},"锻造皮裤":{"t":5,"ty":"Crafted","c":"ArmorSmithLegs","sk":null,"q":"Normal"},"锻造皮靴":{"t":5,"ty":"Crafted","c":"ArmorSmithFeet","sk":null,"q":"Normal"},"裁缝针插帽":{"t":5,"ty":"Crafted","c":"ArmorTailorHead","sk":null,"q":"Normal"},"裁缝量体背心":{"t":5,"ty":"Crafted","c":"ArmorTailorChest","sk":null,"q":"Normal"},"裁缝顶针手套":{"t":5,"ty":"Crafted","c":"ArmorTailorHands","sk":null,"q":"Normal"},"裁缝剪裁裤":{"t":5,"ty":"Crafted","c":"ArmorTailorLegs","sk":null,"q":"Normal"},"裁缝木底鞋":{"t":5,"ty":"Crafted","c":"ArmorTailorFeet","sk":null,"q":"Normal"},"炼金兜帽":{"t":5,"ty":"Crafted","c":"ArmorAlchemistHead","sk":null,"q":"Normal"},"炼金长袍":{"t":5,"ty":"Crafted","c":"ArmorAlchemistChest","sk":null,"q":"Normal"},"炼金手套":{"t":5,"ty":"Crafted","c":"ArmorAlchemistHands","sk":null,"q":"Normal"},"炼金长裤":{"t":5,"ty":"Crafted","c":"ArmorAlchemistLegs","sk":null,"q":"Normal"},"炼金软靴":{"t":5,"ty":"Crafted","c":"ArmorAlchemistFeet","sk":null,"q":"Normal"},"强化护额":{"t":5,"ty":"Crafted","c":"ArmorEnhancerHead","sk":null,"q":"Normal"},"强化围裙":{"t":5,"ty":"Crafted","c":"ArmorEnhancerChest","sk":null,"q":"Normal"},"强化手套":{"t":5,"ty":"Crafted","c":"ArmorEnhancerHands","sk":null,"q":"Normal"},"强化护腿":{"t":5,"ty":"Crafted","c":"ArmorEnhancerLegs","sk":null,"q":"Normal"},"强化重靴":{"t":5,"ty":"Crafted","c":"ArmorEnhancerFeet","sk":null,"q":"Normal"},"熔徽吊坠":{"t":7,"ty":"Crafted","c":"AccessoryWarrior","sk":null,"q":"Normal"},"来路不明的宝石戒":{"t":7,"ty":"Crafted","c":"AccessoryAssassin","sk":null,"q":"Normal"},"余温尖牙坠":{"t":7,"ty":"Crafted","c":"AccessoryHunter","sk":null,"q":"Normal"},"微光水晶坠":{"t":7,"ty":"Crafted","c":"AccessoryMage","sk":null,"q":"Normal"},"未熄碎光圣徽":{"t":7,"ty":"Crafted","c":"AccessoryPriest","sk":null,"q":"Normal"},"斩锋徽记":{"t":7,"ty":"Crafted","c":"AccessoryWarriorDps","sk":null,"q":"Normal"},"起源项链":{"t":8,"ty":"Crafted","c":"Necklace","sk":null,"q":"Normal"},"普通精英旗杆":{"t":1,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"桦木精英旗杆":{"t":2,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"枫木精英旗杆":{"t":3,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"柚木精英旗杆":{"t":4,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"紫杉精英旗杆":{"t":5,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"魔法精英旗杆":{"t":6,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"古树精英旗杆":{"t":7,"ty":"Crafted","c":"BannerPoleElite","sk":null,"q":"Normal"},"普通密度旗杆":{"t":1,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"桦木密度旗杆":{"t":2,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"枫木密度旗杆":{"t":3,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"柚木密度旗杆":{"t":4,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"紫杉密度旗杆":{"t":5,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"魔法密度旗杆":{"t":6,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"古树密度旗杆":{"t":7,"ty":"Crafted","c":"BannerPoleDensity","sk":null,"q":"Normal"},"普通疾猎旗杆":{"t":1,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"桦木疾猎旗杆":{"t":2,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"枫木疾猎旗杆":{"t":3,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"柚木疾猎旗杆":{"t":4,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"紫杉疾猎旗杆":{"t":5,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"魔法疾猎旗杆":{"t":6,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"古树疾猎旗杆":{"t":7,"ty":"Crafted","c":"BannerPoleSwift","sk":null,"q":"Normal"},"棉布掠珍旗面":{"t":1,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"亚麻掠珍旗面":{"t":2,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"丝绸掠珍旗面":{"t":3,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"蛛网掠珍旗面":{"t":4,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"月光掠珍旗面":{"t":5,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"星光掠珍旗面":{"t":6,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"古神掠珍旗面":{"t":7,"ty":"Crafted","c":"BannerFaceQuality","sk":null,"q":"Normal"},"棉布货殖旗面":{"t":1,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"亚麻货殖旗面":{"t":2,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"丝绸货殖旗面":{"t":3,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"蛛网货殖旗面":{"t":4,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"月光货殖旗面":{"t":5,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"星光货殖旗面":{"t":6,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"古神货殖旗面":{"t":7,"ty":"Crafted","c":"BannerFaceMaterial","sk":null,"q":"Normal"},"棉布专研旗面":{"t":1,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"亚麻专研旗面":{"t":2,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"丝绸专研旗面":{"t":3,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"蛛网专研旗面":{"t":4,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"月光专研旗面":{"t":5,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"星光专研旗面":{"t":6,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"古神专研旗面":{"t":7,"ty":"Crafted","c":"BannerFaceSpecialty","sk":null,"q":"Normal"},"星铸板甲护手":{"t":8,"ty":"Crafted","c":"ArmorPlateHands","sk":null,"q":"Normal"},"星铸板甲战靴":{"t":8,"ty":"Crafted","c":"ArmorPlateFeet","sk":null,"q":"Normal"},"星轨皮甲护手":{"t":8,"ty":"Crafted","c":"ArmorLeatherHands","sk":null,"q":"Normal"},"星轨皮甲战靴":{"t":8,"ty":"Crafted","c":"ArmorLeatherFeet","sk":null,"q":"Normal"},"星辉法手":{"t":8,"ty":"Crafted","c":"ArmorClothHands","sk":null,"q":"Normal"},"星辉法靴":{"t":8,"ty":"Crafted","c":"ArmorClothFeet","sk":null,"q":"Normal"},"狂锋头盔":{"t":8,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"狂锋胸甲":{"t":8,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"狂锋腿甲":{"t":8,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"狂锋巨剑":{"t":8,"ty":"Crafted","c":"WeaponGreatsword","sk":null,"q":"Rare"},"狂锋巨锤":{"t":8,"ty":"Crafted","c":"WeaponWarhammer","sk":null,"q":"Rare"},"狂锋巨斧":{"t":8,"ty":"Crafted","c":"WeaponBattleaxe","sk":null,"q":"Rare"},"堡垒头盔":{"t":8,"ty":"Crafted","c":"ArmorPlateHead","sk":null,"q":"Normal"},"堡垒胸甲":{"t":8,"ty":"Crafted","c":"ArmorPlateChest","sk":null,"q":"Normal"},"堡垒腿甲":{"t":8,"ty":"Crafted","c":"ArmorPlateLegs","sk":null,"q":"Normal"},"堡垒战剑":{"t":8,"ty":"Crafted","c":"WeaponSword","sk":null,"q":"Rare"},"堡垒战锤":{"t":8,"ty":"Crafted","c":"WeaponMace","sk":null,"q":"Rare"},"堡垒战斧":{"t":8,"ty":"Crafted","c":"WeaponAxe","sk":null,"q":"Rare"},"堡垒壁盾":{"t":8,"ty":"Crafted","c":"WeaponShield","sk":null,"q":"Rare"},"暗影面罩":{"t":8,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"暗影软甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"暗影腿甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"暗影匕首":{"t":8,"ty":"Crafted","c":"WeaponDagger","sk":null,"q":"Rare"},"远征猎盔":{"t":8,"ty":"Crafted","c":"ArmorLeatherHead","sk":null,"q":"Normal"},"远征猎衣":{"t":8,"ty":"Crafted","c":"ArmorLeatherChest","sk":null,"q":"Normal"},"远征腿甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherLegs","sk":null,"q":"Normal"},"远征长弓":{"t":8,"ty":"Crafted","c":"WeaponBow","sk":null,"q":"Rare"},"远征弩":{"t":8,"ty":"Crafted","c":"WeaponCrossbow","sk":null,"q":"Rare"},"焚界冠冕":{"t":8,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"焚界法袍":{"t":8,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"焚界长裤":{"t":8,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"焚界魔杖":{"t":8,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Rare"},"焚界魔典":{"t":8,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Rare"},"极寒冠冕":{"t":8,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"极寒法袍":{"t":8,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"极寒长裤":{"t":8,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"极寒魔杖":{"t":8,"ty":"Crafted","c":"WeaponWand","sk":null,"q":"Rare"},"极寒魔典":{"t":8,"ty":"Crafted","c":"OffhandTome","sk":null,"q":"Rare"},"圣光冠冕":{"t":8,"ty":"Crafted","c":"ArmorClothHead","sk":null,"q":"Normal"},"圣光法袍":{"t":8,"ty":"Crafted","c":"ArmorClothChest","sk":null,"q":"Normal"},"圣光长裤":{"t":8,"ty":"Crafted","c":"ArmorClothLegs","sk":null,"q":"Normal"},"圣光法杖":{"t":8,"ty":"Crafted","c":"WeaponStaff","sk":null,"q":"Rare"},"龙脊堡垒钥匙":{"t":7,"ty":"Crafted","c":"DungeonKey","sk":null,"q":"Normal"},"坠星铸造所钥匙":{"t":8,"ty":"Crafted","c":"DungeonKey","sk":null,"q":"Normal"},"龙脊堡垒普通宝箱":{"t":7,"ty":"Crafted","c":"DungeonChest","sk":null,"q":"Normal"},"龙脊堡垒精英宝箱":{"t":7,"ty":"Crafted","c":"DungeonChest","sk":null,"q":"Normal"},"坠星铸造所普通宝箱":{"t":8,"ty":"Crafted","c":"DungeonChest","sk":null,"q":"Normal"},"坠星铸造所精英宝箱":{"t":8,"ty":"Crafted","c":"DungeonChest","sk":null,"q":"Normal"},"星铸板甲肩甲":{"t":8,"ty":"Crafted","c":"ArmorPlateShoulder","sk":null,"q":"Normal"},"星轨皮甲肩甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherShoulder","sk":null,"q":"Normal"},"星辉布甲肩饰":{"t":8,"ty":"Crafted","c":"ArmorClothShoulder","sk":null,"q":"Normal"},"龙脊堡垒肩甲":{"t":8,"ty":"Crafted","c":"ArmorPlateShoulder","sk":null,"q":"Normal"},"破阵狂锋肩甲":{"t":8,"ty":"Crafted","c":"ArmorPlateShoulder","sk":null,"q":"Normal"},"暗契追魂肩甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherShoulder","sk":null,"q":"Normal"},"星轨追猎肩甲":{"t":8,"ty":"Crafted","c":"ArmorLeatherShoulder","sk":null,"q":"Normal"},"霜卫回响肩饰":{"t":8,"ty":"Crafted","c":"ArmorClothShoulder","sk":null,"q":"Normal"},"焚星接续肩饰":{"t":8,"ty":"Crafted","c":"ArmorClothShoulder","sk":null,"q":"Normal"},"圣契余辉肩饰":{"t":8,"ty":"Crafted","c":"ArmorClothShoulder","sk":null,"q":"Normal"},"支护梁":{"t":6,"ty":"Crafted","c":"SupplyBeam","sk":null,"q":"Normal"},"楔铁":{"t":6,"ty":"Crafted","c":"SupplyWedge","sk":null,"q":"Normal"},"渔网":{"t":6,"ty":"Crafted","c":"SupplyNet","sk":null,"q":"Normal"},"鱼肥":{"t":6,"ty":"Crafted","c":"SupplyFertilizer","sk":null,"q":"Normal"},"淬炼精华":{"t":7,"ty":"Crafted","c":"DepthCatalyst","sk":null,"q":"Normal"},"高阶淬炼精华":{"t":7,"ty":"Crafted","c":"DepthCatalyst","sk":null,"q":"Normal"},"薄鳞戒指":{"t":1,"ty":"Crafted","c":"QuestRing","sk":null,"q":"Normal"},"叠鳞戒指":{"t":2,"ty":"Crafted","c":"QuestRing","sk":null,"q":"Normal"},"玄鳞戒指":{"t":3,"ty":"Crafted","c":"QuestRing","sk":null,"q":"Normal"},"蛟鳞戒指":{"t":4,"ty":"Crafted","c":"QuestRing","sk":null,"q":"Normal"},"龙鳞戒指":{"t":5,"ty":"Crafted","c":"QuestRing","sk":null,"q":"Normal"},"技能书：盾牌重击":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：战吼挑衅":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：荆棘怒火":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：碎甲怒吼":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：震地冲击":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：盾击震慑":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：铁壁防御":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：威压打击":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：绝地坚守":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：不屈之志":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：嗜血打击":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：碎骨重击":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：横扫千军":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：深度创伤":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：狂风斩击":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：战意沸腾":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：终结打击":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：巨力猛击":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：碎甲风暴":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：战神降临":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：连射":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：蓄力射击":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：分裂箭矢":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：蝰蛇钉刺":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：爆破箭雨":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：暴露破绽":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：精准狙击":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：狂射":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：箭雨齐发":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：穿心一箭":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：狩猎时刻":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：快刺":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：注毒":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：刺穿":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：放血":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：致盲":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：暗袭":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：淬毒":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：连击预备":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：暗影强化":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：寒冰箭":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：冰锥":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：火球":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：灼烧":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：冰封环":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：冰雹风暴":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：焚烧烈焰":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：火焰种子":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：烈焰洪流":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：霜冻爆发":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：引燃":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：极寒领域":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：火焰浩劫":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：快速治疗":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：持续恢复":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：神圣惩戒":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：守护之盾":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：圣光烙印":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：大治疗术":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：圣光斥责":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：圣光庇护":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：血性回复":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：战斗怒吼":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：狂暴之血":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：死战不退":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：汲血击":{"t":1,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：灵巧闪避":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：影遁":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：嗜血本能":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：寒冰护体":{"t":6,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：绝对零度":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：焚世烈阳":{"t":7,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：复生术":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：神圣颂歌":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：群体治愈":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：治疗之泉":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：圣光新星":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：急速光环":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：暴击光环":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：物理光环":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：魔法光环":{"t":2,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：坚韧光环":{"t":4,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：精准光环":{"t":3,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：吸血光环":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"},"技能书：防护光环":{"t":5,"ty":"Crafted","c":"SkillBook","sk":null,"q":"Normal"}}};
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  const CSS = `
  #fq-root{position:fixed;z-index:2147483000;font:13.5px/1.45 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;color:#e8edf2;--line:#333b44;--txt:#e8edf2;--dim:#93a0ad;--teal:#4dd6b0;--gold:#f5c451;--red:#ef6b6b}
  #fq-root *{box-sizing:border-box}
  .fq-launch{position:fixed;width:42px;height:42px;border-radius:12px;background:linear-gradient(145deg,#2f4a44,#1b2a28);
    border:1px solid #3d6a60;box-shadow:0 6px 18px #0009;display:grid;place-items:center;cursor:grab;
    color:#4dd6b0;font-size:15px;font-weight:700;user-select:none;z-index:2147483000}
  .fq-launch:hover{border-color:#4dd6b0}
  .fq-panel{position:fixed;background:#0c0f13;border:1px solid #3d6a60;border-radius:12px;overflow:hidden;
    box-shadow:0 18px 48px #000c;display:flex;flex-direction:column;z-index:2147483000;contain:layout paint;will-change:transform;transform:translateZ(0);
    max-width:calc(100vw - 8px);max-height:calc(100vh - 8px);
    min-width:min(480px, calc(100vw - 8px));min-height:min(340px, calc(100vh - 8px))}
  .fq-panel.fq-dragging,.fq-launch.fq-dragging{will-change:transform;box-shadow:0 8px 22px #0009}
  .fq-panel.fq-dragging *{pointer-events:none}
  .fq-head{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#151a1f;border-bottom:1px solid var(--line);cursor:move;user-select:none}
  .fq-head .t{font-size:13px;font-weight:700;color:#dff5ee}
  .fq-head .s{color:#7d8b99;font-size:11px}
  .fq-head .btns{margin-left:auto;display:flex;gap:6px}
  .fq-head button{background:#1d242a;border:1px solid var(--line);color:#a9b6c2;border-radius:6px;padding:3px 9px;font-size:11.5px;cursor:pointer}
  .fq-head button:hover{border-color:#4dd6b0;color:#4dd6b0}
  .fq-body{display:grid;grid-template-columns:clamp(118px,15%,170px) clamp(104px,14%,156px) 1fr;grid-template-rows:minmax(0,1fr);flex:1;min-height:0;position:relative;overflow:hidden}
  .fq-side{background:#15181c;border-right:1px solid var(--line);overflow-y:auto;padding-bottom:16px}
  .fq-side h2{margin:0;padding:10px 12px 6px;font-size:11.5px;color:var(--dim);letter-spacing:1px}
  .fq-nav a{display:flex;align-items:center;gap:7px;padding:6px 11px;color:#c3ccd6;font-size:12.5px;border-left:3px solid transparent;cursor:pointer}
  .fq-nav a:hover{background:#1e2429}
  .fq-nav a.on{background:#22303a;border-left-color:var(--teal);color:#fff}
  .fq-nav a .ic{width:20px;height:20px;border-radius:5px;background:#2a3138;display:grid;place-items:center;font-size:11px;color:var(--dim)}
  .fq-nav a.on .ic{background:#2f4a44;color:var(--teal)}
  .fq-nav a .n{margin-left:auto;font-size:11px;color:var(--dim)}
  .fq-nav a.on .n{color:var(--teal)}
  .fq-mid{background:#1e2329;border-right:1px solid var(--line);overflow-y:auto;padding:6px 0}
  .fq-mid .grp{padding:8px 12px 4px;font-size:11.5px;color:var(--dim)}
  .fq-mid a{display:flex;align-items:center;justify-content:space-between;padding:6px 12px;color:#bcc6d1;cursor:pointer;font-size:12.5px}
  .fq-mid a:hover{background:#242b32}
  .fq-mid a.on{background:#2a333b;color:#fff;box-shadow:inset 3px 0 0 var(--teal)}
  .fq-mid a .c{font-size:10.5px;color:var(--dim)}
  .fq-main{display:flex;flex-direction:column;min-width:0;background:#0c0f13;position:relative;isolation:isolate}
  .fq-top{display:flex;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--line);background:#151a1f;flex-wrap:wrap}
  .fq-search{flex:1;min-width:160px;display:flex;align-items:center;gap:7px;background:#12161a;border:1px solid var(--line);border-radius:7px;padding:5px 9px}
  .fq-search input{flex:1;background:none;border:0;color:var(--txt);font-size:12.5px;outline:none}
  .fq-tiers{display:flex;gap:3px}
  .fq-tiers button{background:#151a1f;border:1px solid var(--line);color:var(--dim);border-radius:5px;padding:2px 6px;font-size:11px;cursor:pointer}
  .fq-tiers button.on{background:#2f4741;border-color:#3d6a60;color:var(--teal)}
  .fq-seg{display:flex;border:1px solid var(--line);border-radius:6px;overflow:hidden}
  .fq-seg button{background:#151a1f;color:var(--dim);border:0;padding:4px 8px;font-size:11px;cursor:pointer}
  .fq-seg button.on{background:#2f4741;color:var(--teal)}
  .fq-params{display:flex;gap:9px;align-items:center;padding:7px 10px;background:#13171b;border-bottom:1px solid var(--line);flex-wrap:wrap;font-size:11.5px}
  .fq-pf{display:flex;align-items:center;gap:5px;color:var(--dim)}
  .fq-pf input{width:78px;background:#0d1115;border:1px solid var(--line);color:var(--txt);border-radius:5px;padding:4px 7px;font-size:12px}
  .fq-pf input:focus{outline:none;border-color:var(--teal)}
  .fq-btn{background:#1d242a;border:1px solid var(--line);color:#a9b6c2;border-radius:6px;padding:5px 9px;font-size:11.5px;cursor:pointer}
  .fq-btn.on{border-color:#4dd6b0;color:#4dd6b0}
  .fq-sum{margin-left:auto;color:var(--dim);font-size:11px}
  .fq-sum b{color:var(--teal)}
  .fq-grid{flex:1;min-height:0;overflow-y:auto;padding:10px;display:grid;grid-template-columns:repeat(auto-fill,minmax(228px,1fr));gap:9px;align-content:start;background:#0c0f13}
  .fq-card{background:linear-gradient(180deg,#2b323a,#252b32);border:1px solid var(--line);border-radius:9px;padding:8px 10px;cursor:pointer;transition:border-color .12s,transform .12s;contain:layout paint}
  .fq-card:hover{border-color:#4a5a68;transform:translateY(-1px)}
  .fq-card .ch{display:flex;align-items:center;gap:7px}
  .fq-card .icon{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff;flex:none}
  .fq-card .nm{font-size:12.8px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fq-card .tb{margin-left:auto;font-size:10px;padding:1px 5px;border-radius:4px;background:#33404c;color:#9fd0ff;flex:none}
  .fq-card .l2{color:var(--dim);font-size:11px;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fq-card .l3{display:flex;align-items:baseline;gap:5px;margin-top:5px}
  .fq-card .p{color:var(--gold);font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}
  .fq-card .u{color:var(--dim);font-size:10px}
  .fq-card .d{margin-left:auto;color:#9aa6b2;font-size:10.5px}
  .fq-card .bad{color:var(--red);font-size:10.5px;margin-top:4px}
  .fq-card .chips{margin-top:5px;color:#8494a2;font-size:10.2px;line-height:1.5;max-height:2.8em;overflow:hidden}
  .fq-empty{padding:32px;color:var(--dim);text-align:center;grid-column:1/-1}
  /* 市场行情 */
  .fq-grid.g2{grid-template-columns:repeat(2,minmax(0,1fr))}.fq-inlbar{margin-left:8px;padding:2px 8px;border-radius:999px;max-width:460px;overflow:hidden;text-overflow:ellipsis;background:rgba(77,214,176,.10);color:#4dd6b0;font-size:11px;line-height:1.5;white-space:nowrap;letter-spacing:.2px;font-variant-numeric:tabular-nums;cursor:default}.fq-inl{box-sizing:border-box;width:100%;padding-left:30px;margin:-1px 0 3px;font-size:10px;line-height:1.3;color:#77848f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:default;letter-spacing:.2px;font-variant-numeric:tabular-nums}.fq-inl.on{color:#4dd6b0}.fq-grid.mkt{display:block;overflow:auto;padding:8px 10px 12px}
  .mktbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;color:var(--dim);
    background:#12171c;border:1px solid var(--line);border-radius:8px;padding:7px 10px;margin-bottom:8px}
  .mktbar b{color:var(--teal)}
  .mktbar .mktbtn{margin-left:auto;background:#1d242a;border:1px solid var(--line);color:#a9b6c2;border-radius:6px;
    padding:4px 10px;font-size:11.5px;cursor:pointer}
  .mktbar .mktbtn:hover:not([disabled]){border-color:#4dd6b0;color:#4dd6b0}
  .mktbar .mktbtn[disabled]{opacity:.5;cursor:default}
  .mktbar a.mktbd{color:#6f8291;font-size:10.5px;text-decoration:none;border-bottom:1px dashed #46525d}
  .mktscroll{overflow:auto;border:1px solid var(--line);border-radius:8px}
  .mkttab{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums}
  .mkttab th{position:sticky;top:0;background:#1a2027;color:#8fa0ae;font-weight:600;font-size:11px;
    text-align:right;padding:7px 9px;border-bottom:1px solid var(--line);white-space:nowrap;z-index:1}
  .mkttab th:first-child{text-align:left}
  .mkttab td{padding:6px 9px;border-bottom:1px solid #1b2229;text-align:right;color:#c3ccd6;white-space:nowrap}
  .mkttab td:first-child{text-align:left;color:#e8edf2}
  .mkttab tr.ok{cursor:pointer}
  .mkttab tbody tr:hover{background:#1a2229}
  .mkttab .dot{display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:6px;vertical-align:1px}
  .mkttab .q{color:#6f7e8c;font-size:10.5px}
  .mkttab td.rev{color:#8fe0c4;font-weight:600}
  .mkttab td.none{color:#5c6874}
  .mktpaste{margin-top:8px;display:flex;gap:8px;align-items:flex-start}
  .mktpaste textarea{flex:1;min-height:64px;background:#0d1115;border:1px solid var(--line);border-radius:8px;
    color:#cfd8e1;padding:7px 9px;font:11.5px/1.45 ui-monospace,Menlo,monospace;resize:vertical}
  .mktnote{padding:10px;font-size:11.5px;color:#93a0ad;line-height:1.6}
  .fq-usemkt{background:#1d3a34;border:1px solid #3d6a60;color:#8fe0c4;border-radius:6px;padding:4px 9px;
    font-size:11px;cursor:pointer}
  .fq-usemkt:hover{border-color:#4dd6b0;color:#4dd6b0}
  .fq-panel.fq-compact .mktpaste{flex-direction:column}
  .fq-panel.fq-compact .mktpaste .mktbtn{margin-left:0;align-self:flex-end}
  .fq-panel.fq-compact .mkttab th,.fq-panel.fq-compact .mkttab td{padding:6px 7px;font-size:11.5px}
  .fq-drawer{position:absolute;left:0;right:0;bottom:0;max-height:min(88%,100%);background:#0e1216;border-top:1px solid #46545f;overflow-y:auto;overscroll-behavior:contain;padding:12px 16px 16px;display:none;z-index:30;box-shadow:0 -16px 34px #000b}
  .fq-drawer.show{display:block}
  .fq-dgrip{position:sticky;top:-12px;z-index:5;margin:-12px -16px 8px;height:14px;display:grid;place-items:center;cursor:ns-resize;touch-action:none;background:#0e1216}
  .fq-dgrip::after{content:'';width:52px;height:3px;border-radius:3px;background:#46545f;transition:background .15s}
  .fq-dgrip:hover::after{background:#4dd6b0}
  .fq-dcol{display:flex;flex-direction:column;gap:10px;min-width:0}
  .fq-dwrap{zoom:1;transform-origin:top left}
  .fq-matmk{background:#1b2a28;border:1px solid #3d6a60;color:#4dd6b0;border-radius:5px;padding:2px 7px;font-size:10.5px;cursor:pointer;white-space:nowrap}
  .fq-matmk:hover{background:#22403a;border-color:#4dd6b0}
  .fq-mats .nomk{color:#5d6b78;font-size:10px}
  .fq-dh{display:flex;align-items:center;gap:8px;margin-bottom:8px}
  .fq-dh .t{font-size:14px;font-weight:700}
  .fq-dh .x{margin-left:auto;background:none;border:1px solid var(--line);color:var(--dim);border-radius:5px;padding:3px 9px;cursor:pointer;font-size:11.5px}
  .fq-dbody{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
  .fq-tree{color:#a6b3c0;font-size:11.8px;line-height:1.8}
  .fq-tree .row{display:flex;gap:8px}
  .fq-tree .k{color:#dfe7ee}
  .fq-tree .v{margin-left:auto;color:#8ea0b1;font-variant-numeric:tabular-nums}
  .fq-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(132px,1fr));gap:8px}
  .fq-kpi div{background:#182028;border:1px solid #263038;border-radius:7px;padding:7px 9px}
  .fq-kpi .k{color:var(--dim);font-size:10.5px}
  .fq-kpi .v{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;margin-top:2px}
  .fq-kpi .v.g{color:var(--gold)}
  .fq-price{display:flex;align-items:center;gap:8px;margin:0 0 9px;flex-wrap:wrap}
  .fq-price .k{color:var(--dim);font-size:11px}
  .fq-price input{width:120px;background:#0d1115;border:1px solid #3d6a60;color:#f5c451;border-radius:6px;padding:5px 8px;font-size:13px;text-align:right}
  .fq-price input:focus{outline:none;border-color:#4dd6b0}
  .fq-price .hint{color:#7d8b99;font-size:10.5px}
  .fq-price .net{color:#8fe0c4;font-size:10.5px}
  .fq-card .rev{margin-top:5px;color:#8fe0c4;font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fq-mats{margin-top:9px;font-size:11px;color:#98a7b5}  .fq-matrow{display:flex;align-items:center;gap:7px;margin:4px 0;padding:3px 0;border-bottom:1px dashed #232b33}
  .fq-matrow label{display:flex;align-items:center;gap:5px;cursor:pointer;min-width:118px}
  .fq-matrow input[type=number]{width:70px;background:#0d1115;border:1px solid var(--line);color:var(--txt);border-radius:4px;padding:3px 5px;font-size:11.5px}
  .fq-matrow input[type=number]:disabled{opacity:.35}
  .fq-matrow .tag2{color:var(--teal);font-size:10.5px}
  .fq-accbox{position:absolute;right:10px;top:78px;width:330px;max-height:calc(100% - 96px);overflow-y:auto;background:#13181e;border:1px solid #3d6a60;border-radius:10px;box-shadow:0 12px 36px #000b;padding:10px 12px;display:none;z-index:40;font-size:11.8px}
  .fq-accbox.show{display:block}
  .fq-accbox .ah{display:flex;align-items:center;gap:8px;margin:0 0 6px;position:sticky;top:-10px;background:#13181e;padding-top:2px;z-index:2}
  .fq-accbox .ah h3{margin:0;font-size:12.5px;color:#dff5ee}
  .fq-accbox .ah button{margin-left:auto;background:#1d242a;border:1px solid var(--line);color:#a9b6c2;border-radius:5px;padding:2px 8px;font-size:11.5px;cursor:pointer}
  .fq-accbox .ah button:hover{border-color:#4dd6b0;color:#4dd6b0}
  .fq-accbox h3{margin:2px 0 8px;font-size:12px;color:#dff5ee}
  .fq-accbox .hint{color:#7d8b99;font-size:10.5px;margin-bottom:8px;line-height:1.6}
  .fq-accrow{display:flex;align-items:center;gap:8px;padding:3px 0}
  .fq-accrow span{flex:1;color:#bcc6d1}
  .fq-accrow input{width:66px;background:#0d1115;border:1px solid var(--line);color:var(--txt);border-radius:4px;padding:3px 6px;font-size:11.5px;text-align:right}
  .fq-accrow em{color:#7d8b99;font-size:10px;font-style:normal;width:66px;text-align:right}
  .fq-sep{height:1px;background:#232b33;margin:8px 0}
  .fq-foot{padding:6px 12px;border-top:1px solid var(--line);color:#6f7e8c;font-size:10.5px;background:#12161a}
  /* 四边 + 四角可拉伸 */
  .fq-rs{position:absolute;z-index:8;touch-action:none}
  .fq-rs-n{left:10px;right:10px;top:-3px;height:8px;cursor:ns-resize}
  .fq-rs-s{left:10px;right:10px;bottom:-3px;height:8px;cursor:ns-resize}
  .fq-rs-w{top:10px;bottom:10px;left:-3px;width:8px;cursor:ew-resize}
  .fq-rs-e{top:10px;bottom:10px;right:-3px;width:8px;cursor:ew-resize}
  .fq-rs-nw{left:-3px;top:-3px;width:14px;height:14px;cursor:nwse-resize}
  .fq-rs-ne{right:-3px;top:-3px;width:14px;height:14px;cursor:nesw-resize}
  .fq-rs-sw{left:-3px;bottom:-3px;width:14px;height:14px;cursor:nesw-resize}
  .fq-rs-se{right:-3px;bottom:-3px;width:16px;height:16px;cursor:nwse-resize;
    background:linear-gradient(135deg,transparent 45%,#4a5a68 45%,#4a5a68 55%,transparent 55%,transparent 70%,#4a5a68 70%,#4a5a68 80%,transparent 80%);border-bottom-right-radius:10px}
  .fq-panel.fq-rs-active{border-color:#4dd6b0;box-shadow:0 18px 48px #000c,0 0 0 1px #4dd6b055}
  .fq-rs-h{display:none}
  .fq-launch,.fq-head{touch-action:none}
  /* ---------- 窄屏 / 手机布局（面板宽度 < 640 或屏宽 < 600 时启用） ---------- */
  .fq-panel.fq-phone{left:0!important;top:0!important;width:100vw!important;height:100vh!important;
    max-width:none;border:0;border-radius:0}
  .fq-panel.fq-compact .fq-head{height:auto;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top))}
  .fq-panel.fq-phone .fq-head{cursor:default}
  .fq-panel.fq-compact .fq-head .s{display:none}
  .fq-panel.fq-compact #fq-dens{display:none}
  .fq-panel.fq-compact .fq-body{display:flex;flex-direction:column;grid-template-columns:none;overflow:hidden}
  .fq-panel.fq-compact .fq-side{display:flex;align-items:center;gap:6px;overflow-x:auto;padding:7px 8px;
    border-right:0;border-bottom:1px solid var(--line);flex:none;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .fq-panel.fq-compact .fq-side::-webkit-scrollbar{height:0;display:none}
  .fq-panel.fq-compact .fq-side h2{display:none}
  .fq-panel.fq-compact .fq-nav{display:flex;gap:6px;flex:none}
  .fq-panel.fq-compact .fq-nav a{flex:none;border-left:0;border-radius:999px;background:#1d242a;padding:8px 13px;font-size:13px;white-space:nowrap}
  .fq-panel.fq-compact .fq-nav a.on{background:#28463f;border-left:0;box-shadow:inset 0 0 0 1px #3d6a60}
  .fq-panel.fq-compact .fq-nav a .n{display:none}
  .fq-panel.fq-compact .fq-mid{display:flex;gap:6px;overflow-x:auto;padding:7px 8px;border-right:0;border-bottom:1px solid var(--line);
    background:#171c21;flex:none;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .fq-panel.fq-compact .fq-mid::-webkit-scrollbar{height:0;display:none}
  .fq-panel.fq-compact .fq-mid .grp{display:none}
  .fq-panel.fq-compact .fq-mid a{flex:none;border-radius:999px;background:#242b32;padding:7px 12px;font-size:12.5px;gap:6px;justify-content:flex-start}
  .fq-panel.fq-compact .fq-mid a.on{box-shadow:none;background:#28463f;color:#fff}
  .fq-panel.fq-compact .fq-main{flex:1;min-height:0;min-width:0}
  .fq-panel.fq-compact .fq-top{padding:8px 8px 7px;gap:7px}
  .fq-panel.fq-compact .fq-search{min-width:0;flex:1 1 100%;order:3}
  .fq-panel.fq-compact .fq-tiers{order:2;overflow-x:auto;gap:4px}
  .fq-panel.fq-compact .fq-tiers button{padding:5px 8px;font-size:12px;flex:none}
  .fq-panel.fq-compact .fq-params{padding:8px;gap:8px 10px;font-size:12px}
  .fq-panel.fq-compact .fq-pf input{width:72px;padding:5px 7px;font-size:13px}
  .fq-panel.fq-compact .fq-btn{padding:6px 10px;font-size:12px}
  .fq-panel.fq-compact .fq-seg button{padding:6px 9px;font-size:12px}
  .fq-panel.fq-compact .fq-sum{width:100%;margin-left:0;font-size:11px}
  .fq-panel.fq-compact .fq-grid{grid-template-columns:1fr;padding:8px;gap:8px}
  .fq-panel.fq-compact .fq-card{padding:10px 12px;border-radius:12px}
  .fq-panel.fq-compact .fq-card .nm{font-size:13.5px}
  .fq-panel.fq-compact .fq-card .p{font-size:16px}
  .fq-panel.fq-compact .fq-card .chips{max-height:none}
  .fq-panel.fq-compact .fq-drawer{max-height:82%;border-radius:16px 16px 0 0;padding:14px calc(14px + env(safe-area-inset-right)) calc(18px + env(safe-area-inset-bottom)) 14px}
  .fq-panel.fq-compact .fq-dh .t{font-size:15px}
  .fq-panel.fq-compact .fq-dbody{grid-template-columns:1fr;gap:12px}
  .fq-panel.fq-compact .fq-kpi{grid-template-columns:1fr 1fr}
  .fq-panel.fq-compact .fq-matrow{flex-wrap:wrap;gap:8px}
  .fq-panel.fq-compact .fq-accbox{left:8px;right:8px;width:auto;top:auto;bottom:8px;max-height:72%;border-radius:12px}
  .fq-panel.fq-compact .fq-foot{padding:6px 10px calc(6px + env(safe-area-inset-bottom));font-size:10px}
  .fq-panel.fq-compact .fq-rs{display:none}
  /* ---------- 行情侧栏：只读行情，吸附游戏右侧栏 ---------- */
  .fq-dock{position:fixed;width:330px;height:600px;background:#0c0f13;border:1px solid #3d6a60;border-radius:10px;
    box-shadow:0 18px 48px #000c;display:none;flex-direction:column;z-index:2147483646;overflow:hidden;color:#e8edf2;
    font:12.5px/1.45 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
  .fq-dock.show{display:flex}
  .fq-dock .drs{display:none;position:absolute;z-index:6}
  .fq-dock.free .drs{display:block}
  .fq-dock .drs.n{top:0;left:10px;right:10px;height:5px;cursor:ns-resize}
  .fq-dock .drs.s{bottom:0;left:10px;right:10px;height:5px;cursor:ns-resize}
  .fq-dock .drs.w{left:0;top:10px;bottom:10px;width:5px;cursor:ew-resize}
  .fq-dock .drs.e{right:0;top:10px;bottom:10px;width:5px;cursor:ew-resize}
  .fq-dock .drs.nw{left:0;top:0;width:11px;height:11px;cursor:nwse-resize}
  .fq-dock .drs.ne{right:0;top:0;width:11px;height:11px;cursor:nesw-resize}
  .fq-dock .drs.sw{left:0;bottom:0;width:11px;height:11px;cursor:nesw-resize}
  .fq-dock .drs.se{right:0;bottom:0;width:13px;height:13px;cursor:nwse-resize}
  .fq-dock.free .drs.se::after{content:'';position:absolute;right:3px;bottom:3px;width:5px;height:5px;
    border-right:2px solid #4dd6b0;border-bottom:2px solid #4dd6b0;opacity:.5}
  .fq-dock.free{border-color:#4dd6b0}
  .fq-dock .dh{display:flex;align-items:center;gap:6px;padding:7px 9px;background:#151a1f;border-bottom:1px solid #333b44;cursor:move;user-select:none;touch-action:none}
  .fq-dock .dh b{font-size:12.5px;color:#dff5ee}
  .fq-dock .dh .st{margin-left:auto;color:#7d8b99;font-size:10.5px;white-space:nowrap}
  .fq-dock .dh button{background:#1d242a;border:1px solid #333b44;color:#a9b6c2;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer}
  .fq-dock .dh button:hover:not([disabled]){border-color:#4dd6b0;color:#4dd6b0}
  .fq-dock .dh button[disabled]{opacity:.45;cursor:default}
  .fq-dock .dq{padding:6px 8px 4px}
  .fq-dock .dq input{width:100%;background:#12161a;border:1px solid #333b44;color:#e8edf2;border-radius:6px;padding:4px 8px;font-size:12px;outline:none}
  .fq-dock .dq input:focus{border-color:#4dd6b0}
  .fq-dock .dc{display:flex;gap:4px;padding:3px 6px 4px;overflow-x:auto}
.fq-dock .dc.prow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:3px;padding:3px 5px;overflow:visible}
.fq-dock .dc.prow button{padding:3px 0;text-align:center;font-size:10.5px;letter-spacing:-.2px;overflow:hidden;text-overflow:ellipsis}
.fq-dock .dc.prow + .dc.prow{padding-top:0}
  .fq-dock #fq-dockCats2{padding-top:0}
  .fq-dock .dc::-webkit-scrollbar{height:0;display:none}
  .fq-dock .dc button{flex:none;background:#1d242a;border:1px solid #333b44;color:#a9b6c2;border-radius:999px;padding:2px 9px;font-size:11px;cursor:pointer;white-space:nowrap}
  .fq-dock .dc button.on{background:#28463f;border-color:#3d6a60;color:#4dd6b0}
  .fq-dock .dhead{display:grid;grid-template-columns:minmax(0,1fr) 56px 56px 44px;gap:3px;padding:5px 6px 5px 9px;background:#12171c;
    border-bottom:1px solid #333b44;color:#7d8b99;font-size:10.5px}
  .fq-dock .dhead span:not(:first-child){text-align:right}
  .fq-dock .dbody{flex:1;min-height:0;display:flex}
  .fq-dock .dmain{flex:1;min-width:0;display:flex;flex-direction:column}
  .fq-dock .dtiers{width:32px;flex:none;display:flex;flex-direction:column;gap:2px;padding:4px 0;overflow-y:auto;border-right:1px solid #333b44;scrollbar-width:none;background:#0e1116}
  .fq-dock .dtiers::-webkit-scrollbar{width:0}
  .fq-dock .dtiers button{flex:none;width:28px;margin:0 auto;background:#1d242a;border:1px solid #333b44;color:#8fa0ae;border-radius:5px;padding:3px 0;font-size:9.5px;line-height:1.2;cursor:pointer;font-weight:600}
  .fq-dock .dtiers button.on{background:#28463f;border-color:#4dd6b0;color:#4dd6b0}
  .fq-dock .dl{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-right:4px;scrollbar-width:thin;scrollbar-color:#3a4652 transparent}
  .fq-dock .fq-drow{display:grid;grid-template-columns:minmax(0,1fr) 56px 56px 44px;gap:3px;padding:7px 6px 7px 9px;border-bottom:1px solid #1b2229;line-height:1.35}
  .fq-dock .fq-drow:hover{background:#1a2229}
  .fq-dock .fq-drow span:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}
  .fq-dock .fq-drow .n{color:#e8edf2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
  .fq-dock .fq-drow:hover .n{white-space:normal;word-break:break-all}
  .fq-dock .fq-drow .b{color:#9fb4c6}
  .fq-dock .fq-drow .s{color:#8fe0c4}
  .fq-dock .fq-drow .t{color:#c9b98a}
  .fq-dock .fq-drow .q{display:block;font-size:9.5px;color:#68767f;font-style:normal;font-weight:400;margin-top:1px}
  .fq-dock .fq-drow .n .tt{font-style:normal;font-size:9.5px;color:#6d7c88;margin-left:4px}
/* 自由窗口（脱离吸附）时切回原行情榜的宽表：买价/量 卖价/量 成交 指导 日净收益 */
.fq-dock.wide .dhead,.fq-dock.wide .fq-drow{grid-template-columns:minmax(0,1fr) 58px 58px 50px 44px 58px;gap:2px;padding:6px 4px 6px 8px}
.fq-dock.wide .dhead{padding-top:5px;padding-bottom:5px}
.fq-dock.wide .fq-drow .d{color:#f5c451;font-weight:600}
.fq-dock.wide .fq-drow .g{color:#93a4b3}
.fq-dock.wide .fq-drow .q{display:inline;font-size:9.5px;color:#68767f;font-style:normal;font-weight:400;margin-top:0}
  .fq-dock .dc.subs button{padding:1px 8px;font-size:10.5px;border-style:dashed}
  .fq-dock .dempty{padding:20px 12px;color:#7d8b99;font-size:11.5px;line-height:1.7;text-align:center}
  .fq-launch,.fq-head{touch-action:none}
  /* ---------- 窄屏 / 手机布局（面板宽度 < 640 或屏宽 < 600 时启用） ---------- */
  .fq-panel.fq-phone{left:0!important;top:0!important;width:100vw!important;height:100vh!important;
    max-width:none;border:0;border-radius:0}
  .fq-panel.fq-compact .fq-head{height:auto;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top))}
  .fq-panel.fq-phone .fq-head{cursor:default}
  .fq-panel.fq-compact .fq-head .s{display:none}
  .fq-panel.fq-compact #fq-dens{display:none}
  .fq-panel.fq-compact .fq-body{display:flex;flex-direction:column;grid-template-columns:none;overflow:hidden}
  .fq-panel.fq-compact .fq-side{display:flex;align-items:center;gap:6px;overflow-x:auto;padding:7px 8px;
    border-right:0;border-bottom:1px solid var(--line);flex:none;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .fq-panel.fq-compact .fq-side::-webkit-scrollbar{height:0;display:none}
  .fq-panel.fq-compact .fq-side h2{display:none}
  .fq-panel.fq-compact .fq-nav{display:flex;gap:6px;flex:none}
  .fq-panel.fq-compact .fq-nav a{flex:none;border-left:0;border-radius:999px;background:#1d242a;padding:8px 13px;font-size:13px;white-space:nowrap}
  .fq-panel.fq-compact .fq-nav a.on{background:#28463f;border-left:0;box-shadow:inset 0 0 0 1px #3d6a60}
  .fq-panel.fq-compact .fq-nav a .n{display:none}
  .fq-panel.fq-compact .fq-mid{display:flex;gap:6px;overflow-x:auto;padding:7px 8px;border-right:0;border-bottom:1px solid var(--line);
    background:#171c21;flex:none;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .fq-panel.fq-compact .fq-mid::-webkit-scrollbar{height:0;display:none}
  .fq-panel.fq-compact .fq-mid .grp{display:none}
  .fq-panel.fq-compact .fq-mid a{flex:none;border-radius:999px;background:#242b32;padding:7px 12px;font-size:12.5px;gap:6px;justify-content:flex-start}
  .fq-panel.fq-compact .fq-mid a.on{box-shadow:none;background:#28463f;color:#fff}
  .fq-panel.fq-compact .fq-main{flex:1;min-height:0;min-width:0}
  .fq-panel.fq-compact .fq-top{padding:8px 8px 7px;gap:7px}
  .fq-panel.fq-compact .fq-search{min-width:0;flex:1 1 100%;order:3}
  .fq-panel.fq-compact .fq-tiers{order:2;overflow-x:auto;gap:4px}
  .fq-panel.fq-compact .fq-tiers button{padding:5px 8px;font-size:12px;flex:none}
  .fq-panel.fq-compact .fq-params{padding:8px;gap:8px 10px;font-size:12px}
  .fq-panel.fq-compact .fq-pf input{width:72px;padding:5px 7px;font-size:13px}
  .fq-panel.fq-compact .fq-btn{padding:6px 10px;font-size:12px}
  .fq-panel.fq-compact .fq-seg button{padding:6px 9px;font-size:12px}
  .fq-panel.fq-compact .fq-sum{width:100%;margin-left:0;font-size:11px}
  .fq-panel.fq-compact .fq-grid{grid-template-columns:1fr;padding:8px;gap:8px}
  .fq-panel.fq-compact .fq-card{padding:10px 12px;border-radius:12px}
  .fq-panel.fq-compact .fq-card .nm{font-size:13.5px}
  .fq-panel.fq-compact .fq-card .p{font-size:16px}
  .fq-panel.fq-compact .fq-card .chips{max-height:none}
  .fq-panel.fq-compact .fq-drawer{max-height:82%;border-radius:16px 16px 0 0;padding:14px calc(14px + env(safe-area-inset-right)) calc(18px + env(safe-area-inset-bottom)) 14px}
  .fq-panel.fq-compact .fq-dh .t{font-size:15px}
  .fq-panel.fq-compact .fq-dbody{grid-template-columns:1fr;gap:12px}
  .fq-panel.fq-compact .fq-kpi{grid-template-columns:1fr 1fr}
  .fq-panel.fq-compact .fq-matrow{flex-wrap:wrap;gap:8px}
  .fq-panel.fq-compact .fq-accbox{left:8px;right:8px;width:auto;top:auto;bottom:8px;max-height:72%;border-radius:12px}
  .fq-panel.fq-compact .fq-foot{padding:6px 10px calc(6px + env(safe-area-inset-bottom));font-size:10px}
  .fq-panel.fq-compact .fq-rs{display:none}
  /* ---------- 行情侧栏（独立悬浮，不占用主面板） ---------- */
  .fq-dock{position:fixed;right:10px;top:64px;width:330px;height:min(600px, calc(100vh - 90px));
    background:#0c0f13;border:1px solid #3d6a60;border-radius:12px;box-shadow:0 18px 48px #000c;
    display:none;flex-direction:column;z-index:2147483646;overflow:hidden;color:#e8edf2;
    font:13px/1.45 "PingFang SC","Microsoft YaHei",system-ui,sans-serif}
  .fq-dock.show{display:flex}
  .fq-dock .dh{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#151a1f;border-bottom:1px solid #333b44;cursor:move;user-select:none;touch-action:none}
  .fq-dock .dh b{font-size:12.5px;color:#dff5ee}
  .fq-dock .dh .st{margin-left:auto;color:#7d8b99;font-size:10.5px;white-space:nowrap}
  .fq-dock .dh button{background:#1d242a;border:1px solid #333b44;color:#a9b6c2;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer}
  .fq-dock .dh button:hover:not([disabled]){border-color:#4dd6b0;color:#4dd6b0}
  .fq-dock .dh button[disabled]{opacity:.45;cursor:default}
  .fq-dock .dq{padding:6px 8px;border-bottom:1px solid #333b44;display:flex;gap:6px}
  .fq-dock .dq input{flex:1;background:#12161a;border:1px solid #333b44;color:#e8edf2;border-radius:6px;padding:4px 8px;font-size:12px;outline:none}
  .fq-dock .dq input:focus{border-color:#4dd6b0}
  .fq-dock .dq button#fq-dockAll{flex:none;background:#1d242a;border:1px solid #333b44;color:#a9b6c2;border-radius:6px;padding:3px 7px;font-size:10.5px;cursor:pointer;white-space:nowrap;font-variant-numeric:tabular-nums}
  .fq-dock .dq button#fq-dockAll:hover{border-color:#4dd6b0;color:#4dd6b0}
  .fq-dock .dq button#fq-dockAll.on{background:#28463f;border-color:#4dd6b0;color:#4dd6b0}
  .fq-dock .dl{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-right:4px;scrollbar-width:thin;scrollbar-color:#3a4652 transparent}
  .fq-drow{display:grid;grid-template-columns:1fr auto;gap:1px 8px;padding:6px 10px;border-bottom:1px solid #1b2229;cursor:pointer}
  .fq-drow:hover{background:#1a2229}
  .fq-drow .n{color:#e8edf2;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .fq-drow .p{color:#8fe0c4;font-size:12.5px;font-variant-numeric:tabular-nums}
  .fq-drow .m{grid-column:1/-1;color:#6f7e8c;font-size:10.5px;display:flex;gap:9px;flex-wrap:wrap}
  .fq-drow .m b{color:#f5c451;font-weight:600}
  .fq-drow .m .mine{color:#4dd6b0}
  .fq-dock .df{padding:6px 10px;border-top:1px solid #333b44;color:#6f7e8c;font-size:10.5px;display:flex;gap:8px;align-items:center}
  .fq-dock .df .sp{margin-left:auto}
  .fq-dock .dempty{padding:20px 12px;color:#7d8b99;font-size:11.5px;line-height:1.7;text-align:center}
  /* 矮面板：抽屉吃满高度、内边距收紧，保证内容一屏尽量放下 */
  .fq-panel.fq-short .fq-drawer{max-height:100%;padding:9px 12px 10px}
  .fq-panel.fq-short .fq-dh{margin-bottom:6px}
  .fq-panel.fq-short .fq-dbody{gap:10px;grid-template-columns:repeat(auto-fit,minmax(196px,1fr))}
  .fq-panel.fq-short .fq-tree{line-height:1.5;font-size:11px}
  .fq-panel.fq-short .fq-kpi{gap:6px}
  .fq-panel.fq-short .fq-kpi div{padding:5px 8px}
  .fq-panel.fq-short .fq-kpi .k{font-size:10px}
  .fq-panel.fq-short .fq-kpi .v{font-size:13px}
  .fq-panel.fq-short .fq-price{margin-bottom:6px}
  .fq-panel.fq-short .fq-mats{margin-top:6px}
  /* ---------- 手机（fq-phone）：字号只比桌面大一档，别喧宾夺主 ---------- */
  .fq-panel.fq-phone .fq-head .t{font-size:15px}
  .fq-panel.fq-phone .fq-head button{font-size:12px;padding:6px 10px}
  .fq-panel.fq-phone .fq-side{gap:6px;padding:8px 9px}
  .fq-panel.fq-phone .fq-nav a{padding:8px 13px;font-size:13px}
  .fq-panel.fq-phone .fq-mid{gap:6px;padding:8px 9px}
  .fq-panel.fq-phone .fq-mid a{padding:7px 12px;font-size:12.5px}
  .fq-panel.fq-phone .fq-mid a .c{font-size:11px}
  .fq-panel.fq-phone .fq-tiers button{padding:5px 9px;font-size:12px}
  .fq-panel.fq-phone .fq-search input{padding:7px 9px;font-size:13px}
  .fq-panel.fq-phone .fq-params{font-size:12px}
  .fq-panel.fq-phone .fq-pf input{font-size:13px;padding:6px 7px}
  .fq-panel.fq-phone .fq-card .nm{font-size:14px}
  .fq-panel.fq-phone .fq-card .l2{font-size:12px;line-height:1.6}
  .fq-panel.fq-phone .fq-card .l3 .u{font-size:11.5px}
  .fq-panel.fq-phone .fq-card .d{font-size:11.5px}
  .fq-panel.fq-phone .fq-card .rev{font-size:11.5px}
  .fq-panel.fq-phone .fq-card .chips{font-size:11.5px}
  .fq-panel.fq-phone .fq-drawer{padding:15px 13px calc(20px + env(safe-area-inset-bottom)) 13px}
  .fq-panel.fq-phone .fq-dh .t{font-size:16px}
  .fq-panel.fq-phone .fq-dh .x{font-size:12.5px;padding:5px 11px}
  .fq-panel.fq-phone .fq-kpi{gap:8px}
  .fq-panel.fq-phone .fq-kpi div{padding:8px 9px;border-radius:8px}
  .fq-panel.fq-phone .fq-kpi .k{font-size:11.5px;line-height:1.3}
  .fq-panel.fq-phone .fq-kpi .v{font-size:15px;margin-top:2px}
  .fq-panel.fq-phone .fq-mats{font-size:12px}
  .fq-panel.fq-phone .fq-matrow{margin:5px 0;padding:6px 0;gap:8px}
  .fq-panel.fq-phone .fq-matrow label{min-width:130px;font-size:12.5px}
  .fq-panel.fq-phone .fq-matrow input[type=number]{width:78px;padding:5px 6px;font-size:13px}
  .fq-panel.fq-phone .fq-matrow .tag2{font-size:11.5px}
  .fq-panel.fq-phone .fq-sect,.fq-panel.fq-phone .fq-sub2,.fq-panel.fq-phone .fq-note{font-size:12px}
  .fq-panel.fq-phone .fq-seg button{font-size:12.5px;padding:6px 10px}
  .fq-panel.fq-phone .fq-btn{font-size:12.5px;padding:6px 11px}
  `;

  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'fq-root';
  document.body.appendChild(root);

  const launch = document.createElement('div');
  launch.className = 'fq-launch';
  launch.textContent = '价';
  launch.title = 'FishIdle 定价器（点击展开，可拖动）';
  const pos = LS.get('fq_pos', { x: 18, y: 140 });
  root.style.zIndex = '2147483647';
  launch.style.left = pos.x + 'px';
  launch.style.top = pos.y + 'px';
  root.appendChild(launch);

  // —— 保活与防遮挡：页面重渲染把节点删掉 / 图标被别的东西盖住时自动救回来 ——
  const fqCandidates = () => ([
    { x: parseInt(launch.style.left) || 18, y: parseInt(launch.style.top) || 140 },
    { x: 18, y: 140 },
    { x: 18, y: Math.max(140, innerHeight - 96) },
    { x: Math.max(18, innerWidth - 64), y: 140 }
  ]);
  const fqTopmost = () => {
    const r = launch.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    const el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!el && root.contains(el);
  };
  function fqKeepAlive() {
    try {
      if (!root.isConnected) {
        (document.body || document.documentElement).appendChild(root);
        console.log('[FishIdle 定价器] 节点被页面移除，已重新挂载');
        return;
      }
      if (panel.style.display !== 'none') return; // 面板打开时不折腾
      if (fqTopmost()) return;
      for (const c of fqCandidates()) {
        launch.style.left = c.x + 'px';
        launch.style.top = c.y + 'px';
        if (fqTopmost()) { LS.set('fq_pos', c); console.log('[FishIdle 定价器] 图标被遮挡，已挪到可见位置', c); return; }
      }
      document.documentElement.appendChild(root);
      root.style.zIndex = '2147483647';
    } catch (e) {}
  }
  setInterval(fqKeepAlive, 2500);
  setTimeout(fqKeepAlive, 1200);

  const panel = document.createElement('div');
  panel.className = 'fq-panel';
  panel.style.width = 'min(1060px, calc(100vw - 24px))';
  panel.style.height = 'min(680px, calc(100vh - 24px))';
  panel.style.left = '12px';
  panel.style.top = '12px';
  panel.style.display = 'none';
  panel.innerHTML = `
    <div class="fq-head">
      <span class="t">定价器</span><span class="s">目标日收益 → 该卖多少钱</span>
      <div class="btns">
        <button id="fq-set">设置</button>
        <button id="fq-dens">紧凑</button>
        <button id="fq-min">收起</button>
      </div>
    </div>
    <div class="fq-body">
      <aside class="fq-side">
        <div class="fq-nav" id="fq-navMarket" hidden></div>
        <h2>采集</h2><div class="fq-nav" id="fq-navGather"></div>
        <h2>制造</h2><div class="fq-nav" id="fq-navCraft"></div>
        <h2>帮助</h2><div class="fq-nav" id="fq-navHelp"></div>
        
      </aside>
      <aside class="fq-mid" id="fq-mid"></aside>
      <main class="fq-main">
        <div class="fq-top">
          <div class="fq-search">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7d8b99"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
            <input id="fq-q" placeholder="搜索配方名称或类别">
          </div>
          <div class="fq-tiers" id="fq-tiers"></div>
        </div>
        <div class="fq-params">
          <div class="fq-pf">目标日收益 <input id="fq-target" type="text" value="10K" placeholder="如 10K / 1.5M"></div>
          <div class="fq-pf">有效小时 <input id="fq-hours" type="number" value="24" step="0.5" max="24"></div>
          <div class="fq-pf"><span id="fq-accLbl">本专业加速%</span> <input id="fq-acc" type="number" value="0" step="1" title="只对当前所选专业/技能生效，其他专业默认 0"></div>
          <button class="fq-btn" id="fq-accBtn">分类加速</button>
          <div class="fq-seg" id="fq-yieldSeg"><button data-v="avg" class="on">平均产量</button><button data-v="min">保底产量</button></div>
          <div class="fq-seg" id="fq-matSeg"><button data-v="self" class="on">全自产</button><button data-v="buy">材料外购</button></div>
          <button class="fq-btn fq-dockbtn" id="fq-mktDock" title="展开/收起行情榜悬浮侧栏">行情榜</button>
          <div class="fq-sum" id="fq-sum"></div>
        </div>
        <div class="fq-grid" id="fq-grid"></div>
      </main>
      <div class="fq-accbox" id="fq-accbox"></div>
      <div class="fq-drawer" id="fq-drawer"></div>
    </div>
    <div class="fq-foot" id="fq-foot"></div>
    <div class="fq-rs fq-rs-n" data-rs="n"></div>
    <div class="fq-rs fq-rs-s" data-rs="s"></div>
    <div class="fq-rs fq-rs-w" data-rs="w"></div>
    <div class="fq-rs fq-rs-e" data-rs="e"></div>
    <div class="fq-rs fq-rs-nw" data-rs="nw"></div>
    <div class="fq-rs fq-rs-ne" data-rs="ne"></div>
    <div class="fq-rs fq-rs-sw" data-rs="sw"></div>
    <div class="fq-rs fq-rs-se" data-rs="se"></div>
  `;
  root.appendChild(panel);

  const gather = DATA.gather, recipes = DATA.recipes, metaItems = DATA.meta_items, nodes = DATA.nodes;
  const MITEMS = DATA.mitems || {};
  const itMeta = n => MITEMS[n] || metaItems[n] || {};
  const itTier = n => { const m = itMeta(n); return m.t !== undefined ? m.t : m.tier; };
  const PROF = { Artisan: '工匠', Smithing: '锻造', Tailoring: '裁缝', Cooking: '烹饪' };
  const CATPROF = {};
  const PROF_ICON = { Artisan: '工', Smithing: '锻', Tailoring: '裁', Cooking: '烹' };
  const SKILL_ICON = { 采矿: '矿', 伐木: '木', 采集: '采', 钓鱼: '鱼' };
  const SKILLS = ['采矿', '伐木', '采集', '钓鱼'];
  for (const k in recipes) { const r0 = recipes[k][0]; if (r0 && r0.category && !CATPROF[r0.category]) CATPROF[r0.category] = r0.profession; }
  const $ = s => panel.querySelector(s);

  const saved = LS.get('fq_state', {});
  const state = Object.assign({
    mode: 'craft', prof: 'Artisan', cat: '', skill: '采矿', area: '', tier: '', q: '', dens: 0,
    target: 10000, hours: 24, acc: 0, yieldMode: 'avg', matMode: 'self', open: null, mcat: '',
    dock: 0, dq: '', dcat: '', dsub: '', dtier: '', dmode: 'game', gkey: 'g:采集', gtarget: 'next'
  }, saved);
  state.open = null;
  if (state.mode === 'market') state.mode = 'craft';   // 行情榜改为独立悬浮侧栏，计价器内不再有该页
  const priceStore = LS.get('fq_prices', {});
  const selfMats = LS.get('fq_selfmats', {});      // 外购模式下仍自产的直接材料
  const accMap = LS.get('fq_accmap', {});          // 'p:专业' / 's:技能' / 'c:类别' -> 百分比
  if (!LS.get('fq_accmig', 0) && state.acc > 0) {  // 老版本全局加速 -> 当时所选专业
    const mk = 'p:' + (state.prof || 'Artisan');
    if (typeof accMap[mk] !== 'number') accMap[mk] = state.acc;
    LS.set('fq_accmap', accMap);
    LS.set('fq_accmig', 1);
  }
  if (state.acc) state.acc = 0;
  const myStore = LS.get('fq_myprice', {});        // 我填的售价（金/件）
  const myOf = n => { const v = parseFloat(myStore[n]); return isNaN(v) ? 0 : v; };
  function revOf(name, perDay, mc) {
    if (window.FQ_OPT && window.FQ_OPT.revLine === 0) return null;
    const p = myOf(name);
    if (!p || !perDay) return null;
    const net = Math.max(0, p - (mc || 0));   // 与「达标单价」同口径：扣掉外购材料成本
    const day = net * perDay;
    const min = state.hours ? day / (state.hours * 60) : 0;
    return { p, net, day, min };
  }

  /* ---------------- 计算 ---------------- */
  const memo = {};
  const accP = pf => { try { const lv = fqLiveAccP(pf); if (lv !== null) return lv; } catch (e) {} const v = accMap['p:' + pf]; return typeof v === 'number' ? v : 0; };
  const accC = cat => {
    const v = accMap['c:' + cat];
    if (typeof v === 'number') return v;
    return accP(CATPROF[cat] || '');
  };
  const accS = sk => { try { const lv = fqLiveAccS(sk); if (lv !== null) return lv; } catch (e) {} const v = accMap['s:' + sk]; return typeof v === 'number' ? v : 0; };
  const accKeyNow = () => (state.mode === 'gather' ? 's:' + state.skill : 'p:' + state.prof);
  const accNow = () => (state.mode === 'gather' ? accS(state.skill) : accP(state.prof));
  const priceOf = n => {
    const p = parseFloat(priceStore[n]);
    if (!isNaN(p) && p > 0) return p;                       // 1 手填价
    try { const mb = FQ_MYBUY[n]; if (mb && mb.p > 0) return mb.p; } catch (e) {}   // 2 我自己最近一次买入价
    try {                                                    // 3 交易行最近一次成交价（市场公开买单价）
      const mm = mktOf(n);
      if (mm && mm.t > 0) return mm.t;
      if (mm && mm.s > 0) return mm.s;                       // 4 没有成交就取最低挂单（现在买要付的价）
    } catch (e) {}
    try { const mv = FQ_MKT.byName[n]; if (mv > 0) return mv; } catch (e) {}   // 5 市价估值
    try {                                                    // 3 自采时间成本（材料没价就当自己花时间去采）
      const g = gather[n];
      if (g) {
        const y = state.yieldMode === 'min' ? g.ymin : (g.ymin + g.ymax) / 2;
        const ut = g.sec / (1 + accS(g.skill) / 100) / Math.max(y, 0.01);
        const tc = ut * (state.target / 86400);
        if (tc > 0) return tc;
      }
    } catch (e) {}
    try {                                                    // 4 同阶中位价（估）
      const t = itTier(n) || 0;
      const med = t && FQ_MKT.tmed && FQ_MKT.tmed[t];
      if (med > 0) return med * 0.8;
    } catch (e) {}
    return 0;                                               // 5 都没有：计 0 并标缺价
  };
  // 成本取价的来源：UI 上必须标出来，否则容易被当成「市价」误会
  function fqBuySrc(n) {
    const p = parseFloat(priceStore[n]);
    if (!isNaN(p) && p > 0) return { v: p, src: 'set' };
    try { const mb = FQ_MYBUY[n]; if (mb && mb.p > 0) return { v: mb.p, src: 'my' }; } catch (e) {}
    try {
      const mm = mktOf(n);
      if (mm && mm.t > 0) return { v: mm.t, src: 'last' };   // 最近一次成交
      if (mm && mm.s > 0) return { v: mm.s, src: 'ask' };    // 最低挂单
    } catch (e) {}
    try { const mv = FQ_MKT.byName[n]; if (mv > 0) return { v: mv, src: 'mkt' }; } catch (e) {}
    try {
      const g = gather[n];
      if (g) {
        const y = state.yieldMode === 'min' ? g.ymin : (g.ymin + g.ymax) / 2;
        const ut = g.sec / (1 + accS(g.skill) / 100) / Math.max(y, 0.01);
        const tc = ut * (state.target / 86400);
        if (tc > 0) return { v: tc, src: 'time' };
      }
    } catch (e) {}
    try {
      const t = itTier(n) || 0;
      const med = t && FQ_MKT.tmed && FQ_MKT.tmed[t];
      if (med > 0) return { v: med * 0.8, src: 'est' };
    } catch (e) {}
    return { v: 0, src: 'none' };
  }
  const FQ_BUY_TAG = { set: '手填', my: '我的买入', last: '成交', ask: '挂单', mkt: '估值', time: '工时', est: '同阶估', none: '无价' };
  const isSelfMade = n => state.matMode !== 'buy' || !!selfMats[n];

  // 单件有效耗时（已含各层加速；外购且不自产的材料不占工时）
  function effTime(name, stack) {
    if (memo[name] !== undefined) return memo[name];
    stack = stack || new Set();
    if (stack.has(name)) return Infinity;
    if (name === null) return Infinity;
    stack.add(name);
    let best = Infinity;
    const rs = recipes[name];
    if (rs) {
      for (const r of rs) {
        let t = r.sec / (1 + accC(r.category) / 100), ok = true;
        for (const ing of r.ingredients) {
          if (!isSelfMade(ing.name)) continue;         // 买来的料：只有钱成本，不占工时
          const ut = effTime(ing.name, stack);
          if (ut === Infinity) { ok = false; break; }
          t += ing.qty * ut;
        }
        if (ok) best = Math.min(best, t / r.qty);
      }
    }
    const g = gather[name];
    if (g) {
      const y = state.yieldMode === 'min' ? g.ymin : (g.ymin + g.ymax) / 2;
      best = Math.min(best, g.sec / (1 + accS(g.skill) / 100) / Math.max(y, 0.01));
    }
    stack.delete(name);
    memo[name] = best;
    return best;
  }

  // 每件分摊的材料采购成本（只算买来的直接材料）
  function matCost(name) {
    const r = recipes[name] && recipes[name][0];
    if (!r) return 0;
    let c = 0;
    for (const ing of r.ingredients) {
      if (isSelfMade(ing.name)) continue;
      c += ing.qty * priceOf(ing.name);
    }
    return c / r.qty;
  }

  function rowCalc(name) {
    const r = recipes[name][0];
    const u = effTime(name);
    const perDay = u === Infinity ? 0 : state.hours * 3600 / u * (1 + fqPotBonus('yield', itTier(name) || 1) + fqAuxYield(itTier(name) || 1));
    const mc = state.matMode === 'buy' ? matCost(name) : 0;
    const up = fqUpkeep(r);
    return { name, r, u, perDay, mc, up, price: perDay > 0 ? state.target / perDay + mc + up : 0 };
  }
  function gatherCalc(node, y) {
    const avg = state.yieldMode === 'min' ? y.min : (y.min + y.max) / 2;
    const unit = node.sec / (1 + accS(node.skill) / 100) / Math.max(avg, 0.01);
    const perDay = state.hours * 3600 / unit;
    return { unit, perDay, price: state.target / perDay };
  }

  /* ---------------- 格式化 ---------------- */
  const fmt = n => n >= 1e9 ? (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, '') + 'B'
                : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M'
                : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K'
                : (n ? Math.round(n).toLocaleString() : '—');
  const fmtMoney = p => {
    if (!p) return '—';
    if (p >= 1e3) {
      const u = p >= 1e9 ? [1e9, 'B'] : p >= 1e6 ? [1e6, 'M'] : [1e3, 'K'];
      const v = p / u[0];
      return (v >= 100 ? v.toFixed(0) : v.toFixed(2).replace(/\.?0+$/, '')) + u[1];
    }
    return p < 1 ? p.toFixed(3) : p < 10 ? p.toFixed(3).replace(/0+$/, '').replace(/\.$/, '') : p.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  };
  const parseAmount = s => {
    const t = String(s == null ? '' : s).trim().replace(/[,，\s]/g, '');
    const m = t.match(/^([0-9]*\.?[0-9]+)\s*([kKmMbB万亿]?)$/);
    if (!m) return 0;
    const mult = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, b: 1e9, B: 1e9, 万: 1e4, 亿: 1e8 }[m[2]] || 1;
    return parseFloat(m[1]) * mult;
  };
  function tierColor(t) {
    const n = +String(t).replace(/[^0-9]/g, '') || 1;
    const hues = [205, 150, 175, 45, 280, 20, 320, 250];
    return `hsl(${hues[(n - 1) % 8]} 55% 42%)`;
  }

  /* ---------------- 市场行情（10 分钟才请求一次） ---------------- */
  const MKT_TTL = 10 * 60 * 1000;
  const MKT_URL = 'https://fishidle.com/api/market/prices';
  let mkt = LS.get('fq_market', null);   // {at, updatedAt, list:[{n,l,b,bq,s,sq,t,g}]}
  let mktBusy = false, mktErr = '', mktMapCache = null;
  const mktAge = () => (mkt ? Date.now() - mkt.at : Infinity);
  const mktLeft = () => Math.max(0, MKT_TTL - mktAge());
  const hhmmss = t => { const d = new Date(t); return isNaN(d.getTime()) ? '—' : d.toTimeString().slice(0, 8); };
  const isGamePage = /(^|\.)fishidle\.com$/i.test(location.hostname);

  function mktLookup() {
    if (!mktMapCache) {
      mktMapCache = {};
      if (mkt) for (const it of mkt.list) if (!mktMapCache[it.n] || it.l === 0) mktMapCache[it.n] = it;
    }
    return mktMapCache;
  }
  const mktOf = n => (mkt ? mktLookup()[n] || null : null);

  function mktIngest(j) {
    mkt = {
      at: Date.now(), updatedAt: j.updatedAt || '',
      list: (j.items || []).map(it => ({
        n: it.name, l: it.enhancementLevel | 0,
        b: it.bestBuyPrice, bq: it.buyQuantity | 0,
        s: it.bestSellPrice, sq: it.sellQuantity | 0,
        t: it.lastTradePrice, g: it.guidePrice
      }))
    };
    mktMapCache = null;
    try { LS.set('fq_market', mkt); } catch (e) {}
  }
  // 10 分钟内不重复请求；manual=true 也只在已过期时才真正发请求
  function loadMarket(manual) {
    if (mktBusy) return;
    if (!manual && mkt && mktLeft() > 0) return;
    mktBusy = true; mktErr = '';
    if (state.mode === 'market') render();
    const url = isGamePage ? '/api/market/prices' : MKT_URL;
    fetch(url, { credentials: 'omit', cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(j => {
        mktIngest(j); mktBusy = false;
        if (state.mode === 'market') render(); else renderGrid();
        renderDock();
      })
      .catch(e => {
        mktBusy = false; mktErr = String((e && e.message) || e);
        if (state.mode === 'market') render();
      });
  }

  // 与游戏「查看市场」一致的物品分类
  function mktCatOf(n) {
    const m = itMeta(n);
    const ty = m.ty || m.type, c = String(m.c || '');
    if (ty === 'Resource') return 'res';
    if (c === 'SkillBook') return 'book';
    if (c.indexOf('Weapon') === 0 || c === 'OffhandTome') return 'weapon';
    if (c.indexOf('Armor') === 0 || c.indexOf('Accessory') === 0 || c === 'Necklace') return 'armor';
    if (c.indexOf('Tool') === 0) return 'tool';
    if (c.indexOf('Potion') === 0 || c.indexOf('Dungeon') === 0 || c.indexOf('Banner') === 0 ||
        c.indexOf('Supply') === 0 || c === 'QuestRing' || c === 'DepthCatalyst') return 'consume';
    if (c === 'WoodStick' || c === 'WoodPlank' || c === 'MetalIngot' || c === 'Thread' ||
        c === 'Cloth' || c === 'EnhancementCore') return 'mat';
    return ty === 'Crafted' ? 'other' : 'res';
  }
  const GAME_CATS = [['', '全部'], ['res', '资源'], ['mat', '材料'], ['tool', '工具'], ['weapon', '武器'],
                     ['armor', '护甲'], ['consume', '消耗品'], ['book', '技能书'], ['other', '其他']];
  const SK_MAP = { Mining: '采矿', Logging: '伐木', Gathering: '采集', Fishing: '钓鱼' };
  // 二级分类：优先用配方里的制作类别（战斗增益/战旗/布甲…），采集类按技能/皮革，其余按稀有
  function mktSubOf(n) {
    const r = recipes[n] && recipes[n][0];
    if (r && r.category) return r.category;
    const m = itMeta(n);
    if ((m.ty || m.type) === 'Resource') {
      if (String(m.c) === 'Leather') return '皮革';
      return SK_MAP[m.sk] || '其他';
    }
    if (m.q === 'Rare') return '稀有';
    return '其他';
  }
  function mktCalc(it) {
    const u = effTime(it.n);
    const perDay = (u === Infinity || !u) ? 0 : state.hours * 3600 / u;
    const mc = state.matMode === 'buy' ? matCost(it.n) : 0;
    const sell = it.s || it.t || 0;
    const net = Math.max(0, sell - mc);
    return { u, perDay, mc, sell, net, day: net * perDay };
  }

  /* ---------------- 侧栏 / 中列 ---------------- */
  function buildNav() {
    $('#fq-navGather').innerHTML = SKILLS.map(s => {
      const cnt = nodes.filter(n => n.skill === s).length;
      return `<a data-kind="gather" data-skill="${s}" class="${state.mode === 'gather' && state.skill === s ? 'on' : ''}">
        <span class="ic">${SKILL_ICON[s]}</span><span>${s}</span><span class="n">${cnt}</span></a>`;
    }).join('');
    $('#fq-navCraft').innerHTML = ['Artisan', 'Smithing', 'Tailoring', 'Cooking'].map(p => {
      const cnt = Object.keys(recipes).filter(n => recipes[n][0].profession === p).length;
      return `<a data-kind="craft" data-prof="${p}" class="${state.mode === 'craft' && state.prof === p ? 'on' : ''}">
        <span class="ic">${PROF_ICON[p]}</span><span>${PROF[p]}</span><span class="n">${cnt}</span></a>`;
    }).join('');
    $('#fq-navGather').querySelectorAll('a').forEach(a => a.onclick = () => {
      state.mode = 'gather'; state.skill = a.dataset.skill; state.area = ''; state.open = null; render();
    });
    $('#fq-navCraft').querySelectorAll('a').forEach(a => a.onclick = () => {
      state.mode = 'craft'; state.prof = a.dataset.prof; state.cat = ''; state.open = null; render();
    });
    const _hn = $('#fq-navHelp');
    if (_hn) {
      _hn.innerHTML = '<a data-kind="help" class="' + (state.mode === 'help' ? 'on' : '') + '">' +
        '<span class="ic">?</span><span>使用说明</span><span class="n"></span></a>';
      _hn.querySelectorAll('a').forEach(a => a.onclick = () => { state.mode = 'help'; state.open = null; render(); });
    }
    // 行情榜已改为独立悬浮侧栏（参数栏右侧按钮），计价器导航不再提供该页
    $('#fq-navMarket').innerHTML = '';
  }

  function buildMid() {
    const _mid0 = $('#fq-mid');
    const _wide = state.mode === 'help' || state.mode === 'opt';
    if (_mid0) _mid0.style.display = _wide ? 'none' : '';
    // 说明 / 设置页：中栏隐藏后 .fq-main 会滑到中栏那一格（窄条），所以让它横跨第 2-4 格
    const _main0 = panel.querySelector('.fq-main');
    if (_main0) _main0.style.gridColumn = _wide ? '2 / 4' : '';
    if (_wide) { if (_mid0) _mid0.innerHTML = ''; return; }
    if (state.mode === 'growth') { buildGrowthMid(); return; }
    if (state.mode === 'market') {
      const base = mkt ? mkt.list.filter(x => x.l === 0) : [];
      const cats = GAME_CATS;
      $('#fq-mid').innerHTML = `<div class="grp">行情 · 分类</div>` + cats.map(([k, label]) => {
        const cnt = k ? base.filter(x => mktCatOf(x.n) === k).length : base.length;
        return `<a data-mcat="${k}" class="${state.mcat === k ? 'on' : ''}">${label}<span class="c">${cnt}</span></a>`;
      }).join('');
      $('#fq-mid').querySelectorAll('a').forEach(a => a.onclick = () => { state.mcat = a.dataset.mcat; state.open = null; render(); });
      return;
    }
    if (state.mode === 'gather') {
      const areas = nodes.filter(n => n.skill === state.skill);
      if (!state.area || !areas.some(a => a.area === state.area)) state.area = areas[0].area;
      $('#fq-mid').innerHTML = `<div class="grp">${state.skill} · 区域</div>` + areas.map(n =>
        `<a data-area="${n.area}" class="${state.area === n.area ? 'on' : ''}">${n.area}<span class="c">${n.tier} · ${accS(n.skill)}%</span></a>`
      ).join('');
      $('#fq-mid').querySelectorAll('a').forEach(a => a.onclick = () => { state.area = a.dataset.area; state.open = null; render(); });
    } else {
      const cats = [...new Set(Object.keys(recipes).filter(n => recipes[n][0].profession === state.prof).map(n => recipes[n][0].category))];
      const total = Object.keys(recipes).filter(n => recipes[n][0].profession === state.prof).length;
      $('#fq-mid').innerHTML = `<div class="grp">${PROF[state.prof]} · 类别（括号为加速）</div>` +
        `<a data-cat="" class="${!state.cat ? 'on' : ''}">全部<span class="c">${total}</span></a>` +
        cats.map(c => {
          const k = Object.keys(recipes).filter(n => recipes[n][0].profession === state.prof && recipes[n][0].category === c).length;
          const a = accC(c);
          return `<a data-cat="${c}" class="${state.cat === c ? 'on' : ''}">${c}<span class="c">${k}条 · ${a}%</span></a>`;
        }).join('');
      $('#fq-mid').querySelectorAll('a').forEach(a => a.onclick = () => { state.cat = a.dataset.cat; state.open = null; render(); });
    }
  }

  /* ---------------- 卡片 ---------------- */
  function cardCraft(name) {
    const c = rowCalc(name), t = c.r, tier = (metaItems[name] || {}).tier;
    const bad = c.u === Infinity ? `<div class="bad">材料含战斗掉落，无法用时间换算</div>` : '';
    return `<div class="fq-card" data-craft="${encodeURIComponent(name)}">
      <div class="ch"><span class="icon" style="background:${tierColor(tier)}">${(name[0] || '').trim()}</span>
      <span class="nm">${name}</span><span class="tb">T${tier || '-'}</span></div>
      <div class="l2">产出 ×${t.qty} · 经验 +${t.xp} · 基础 ${t.sec.toFixed(1)}秒 · 单件 ${c.u === Infinity ? '∞' : c.u.toFixed(2)}秒 · 加速 ${accC(t.category)}%</div>
      ${bad}
      <div class="l3"><span class="p">${fmtMoney(c.price)}</span><span class="u">金/件</span><span class="d">日 ${fmt(c.perDay)}</span></div>
      ${(() => { const rv = revOf(name, c.perDay, c.mc); return rv ? `<div class="rev">售价 ${fmtMoney(rv.p)} → 日净 ${fmtMoney(rv.day)}金 · 分净 ${fmtMoney(rv.min)}/分</div>` : ''; })()}
      <div class="chips">${t.ingredients.map(i => i.name + '×' + i.qty).join(' · ')}</div>
    </div>`;
  }
  function cardGather(node, y) {
    const c = gatherCalc(node, y);
    return `<div class="fq-card" data-gather="${encodeURIComponent(node.area + '@' + y.name)}">
      <div class="ch"><span class="icon" style="background:${tierColor(node.tier)}">${(y.name[0] || '').trim()}</span>
      <span class="nm">${y.name}</span><span class="tb">T${String(node.tier).replace('T', '')}</span></div>
      <div class="l2">${node.skill} · ${node.area} · ${node.sec.toFixed(1)}秒/次 · 产量 ×${y.min}–${y.max} · 加速 ${accS(node.skill)}%</div>
      <div class="l3"><span class="p">${fmtMoney(c.price)}</span><span class="u">金/件</span><span class="d">日 ${fmt(c.perDay)}</span></div>
      ${(() => { const rv = revOf(y.name, c.perDay, 0); return rv ? `<div class="rev">售价 ${fmtMoney(rv.p)} → 日净 ${fmtMoney(rv.day)}金 · 分净 ${fmtMoney(rv.min)}/分</div>` : ''; })()}
      <div class="chips">单件 ${c.unit.toFixed(2)}s · 经验 +${node.xp}</div>
    </div>`;
  }

  function renderMarket(g) {
    const q = state.q.trim();
    const left = mktLeft();
    const bar = mkt
      ? `<div class="mktbar">行情更新于 <b>${hhmmss(mkt.updatedAt || mkt.at)}</b> · 10 分钟请求一次${left > 0
          ? `，${Math.ceil(left / 60000)} 分钟后可刷新` : '，现在可刷新'}${mktBusy ? ' · 请求中…' : ''}
          <button class="mktbtn" id="fq-mktDock">${state.dock ? '收起侧栏' : '侧栏'}</button>
          <button class="mktbtn" id="fq-mktRefresh" ${left > 0 || mktBusy ? 'disabled' : ''}>刷新</button>
          <a class="mktbd" href="${MKT_URL}" target="_blank" rel="noreferrer">原始接口</a></div>`
      : `<div class="mktbar">${mktBusy ? '正在读取行情…' : (mktErr ? '读取失败：' + mktErr : '还没有行情数据')}
          <button class="mktbtn" id="fq-mktDock">${state.dock ? '收起侧栏' : '侧栏'}</button>
          <button class="mktbtn" id="fq-mktRefresh" ${mktBusy ? 'disabled' : ''}>读取行情</button>
          <a class="mktbd" href="${MKT_URL}" target="_blank" rel="noreferrer">原始接口</a></div>`;

    let rows = (mkt ? mkt.list.filter(x => x.l === 0) : []).filter(it =>
      (!q || it.n.includes(q)) &&
      (!state.mcat || mktCatOf(it.n) === state.mcat) &&
      (!state.tier || String(itTier(it.n)) === state.tier));
    rows = rows.map(it => ({ it, c: mktCalc(it) }));
    rows.sort((a, b) => (b.c.day - a.c.day) || ((b.it.s || 0) - (a.it.s || 0)) || a.it.n.localeCompare(b.it.n, 'zh'));

    const body = rows.map(({ it, c }) => {
      const tier = itTier(it.n);
      return `<tr class="${c.perDay ? 'ok' : ''}" data-mn="${encodeURIComponent(it.n)}">
        <td><span class="dot" style="background:${tierColor(tier)}"></span>${it.n}</td>
        <td>${it.b ? fmtMoney(it.b) : '—'}<span class="q">/${it.bq ? fmt(it.bq) : 0}</span></td>
        <td>${it.s ? fmtMoney(it.s) : '—'}<span class="q">/${it.sq ? fmt(it.sq) : 0}</span></td>
        <td>${it.t ? fmtMoney(it.t) : '—'}</td>
        <td>${it.g ? fmtMoney(it.g) : '—'}</td>
        <td class="${c.day ? 'rev' : 'none'}">${c.day ? fmtMoney(c.day) : '—'}</td>
      </tr>`;
    }).join('');

    const table = rows.length
      ? `<div class="mktscroll"><table class="mkttab">
          <thead><tr><th>物品</th><th>买价/量</th><th>卖价/量</th><th>成交</th><th>指导</th>
          <th>日${state.matMode === 'buy' ? '净' : ''}收益</th></tr></thead>
          <tbody>${body}</tbody></table></div>
          <div class="mktnote">按当前参数（${state.hours} 小时 · 加速 ${accNow()}% · ${state.matMode === 'buy' ? '材料外购，已扣材料成本' : '全自产'}）用「卖价」估算日收益，无价格时退用「成交」；点有收益的行可看详情。共 ${rows.length} 项。</div>`
      : `<div class="fq-empty">${mkt ? '这个分类下没有匹配的物品' : '点上面的「读取行情」获取市场价'}</div>`;

    const paste = (!isGamePage && (!mkt || mktErr))
      ? `<div class="mktpaste"><textarea id="fq-mktJson" placeholder="网页版受浏览器跨域限制，读不到游戏接口。把 https://fishidle.com/api/market/prices 的整段 JSON 粘到这里点「导入」，或在游戏页用油猴脚本（同源，可直接读）。"></textarea>
         <button class="mktbtn" id="fq-mktImport">导入</button></div>` : '';

    g.className = 'fq-grid mkt';
    g.innerHTML = bar + table + paste;

    const rb = $('#fq-mktRefresh');
    if (rb) rb.onclick = () => loadMarket(true);
    const db = $('#fq-mktDock');
    if (db) db.onclick = () => { setDock(!state.dock); render(); };
    const ib = $('#fq-mktImport');
    if (ib) ib.onclick = () => {
      try {
        const txt = $('#fq-mktJson').value.trim();
        const j = JSON.parse(txt);
        if (!j.items || !j.items.length) throw new Error('没有 items 字段');
        mktIngest(j); render();
      } catch (e) { alert('导入失败：' + e.message); }
    };
    g.querySelectorAll('tr[data-mn]').forEach(tr => tr.onclick = () => {
      const n = decodeURIComponent(tr.dataset.mn);
      if (recipes[n]) { state.open = n; openCraftDetail(n); return; }
      const gm = gather[n];
      if (gm) {
        const node = nodes.find(x => x.skill === gm.skill && x.area === gm.area);
        const y = node && node.yields.find(z => z.name === n);
        if (node && y) { state.open = null; openGatherDetail(node, y); }
      }
    });
  }

  /* ---------------- 行情侧栏：只读行情，吸附游戏右侧栏 / 计价器边缘 ---------------- */
  const dockEl = document.createElement('div');
  dockEl.className = 'fq-dock';
  dockEl.innerHTML = `
    <div class="dh"><b>行情榜</b><span class="st"></span>
      <button id="fq-dockRefresh">刷新</button><button id="fq-dockClose">关闭</button></div>
    <div class="dq"><input id="fq-dockQ" placeholder="搜物品名…"><button id="fq-dockAll" title="不按专业筛选">全部</button></div>
    <div class="dbody">
      <div class="dtiers" id="fq-dockTiers"></div>
      <div class="dmain">
        <div class="dc prow" id="fq-dockCats"></div>
        <div class="dc prow" id="fq-dockCats2"></div>
        <div class="dc subs" id="fq-dockSubs"></div>
        <div class="dhead"><span>名称</span><span>当前购买</span><span>当前出售</span><span>成交</span></div>
        <div class="dl"></div>
      </div>
    </div>
    <div class="drs n" data-drs="n"></div><div class="drs s" data-drs="s"></div>
    <div class="drs w" data-drs="w"></div><div class="drs e" data-drs="e"></div>
    <div class="drs nw" data-drs="nw"></div><div class="drs ne" data-drs="ne"></div>
    <div class="drs sw" data-drs="sw"></div><div class="drs se" data-drs="se"></div>`;
  root.appendChild(dockEl);
  const dockQ = dockEl.querySelector('#fq-dockQ');
  const DOCK_GATHER = [['sk:采矿', '采矿'], ['sk:伐木', '伐木'], ['sk:采集', '采集'], ['sk:钓鱼', '钓鱼']];
  const DOCK_CRAFT = [['Artisan', '工匠'], ['Smithing', '锻造'], ['Tailoring', '裁缝'], ['Cooking', '烹饪']];
  const DOCK_ALL = DOCK_GATHER.concat(DOCK_CRAFT).map(x => x[0]);

  function dockProfOf(n) {
    const r = recipes[n] && recipes[n][0];
    if (r && r.profession) return r.profession;
    const g = gather[n];
    if (g && g.skill) return 'sk:' + g.skill;
    return 'other';
  }

  function dockRows() {
    const q = String(state.dq || '').trim();
    let rows = (mkt ? mkt.list.filter(x => x.l === 0) : []).filter(it => {
      if (q && !it.n.includes(q)) return false;
      if (state.dcat && dockProfOf(it.n) !== state.dcat) return false;
      if (state.dsub && mktSubOf(it.n) !== state.dsub) return false;
      if (state.dtier) {
        const t = itTier(it.n);
        if (state.dtier === 'none') { if (t !== undefined && t !== null && t !== '') return false; }
        else if (String(t) !== state.dtier) return false;
      }
      return true;
    });
    rows.sort((a, b) => ((b.s || b.t || 0) - (a.s || a.t || 0)) || a.n.localeCompare(b.n, 'zh'));
    return rows;
  }
  /* 脱离吸附（自由窗口）时：按日净收益排序，和原行情榜一致 */
  function dockRowsWide() {
    const rows = dockRows();
    rows.sort((a, b) => (mktCalc(b).day - mktCalc(a).day) || ((b.s || b.t || 0) - (a.s || a.t || 0)) || a.n.localeCompare(b.n, 'zh'));
    return rows;
  }

  function renderProfRow(el, list, base) {
    el.innerHTML = list.map(([k, label]) => {
      const n = k ? base.filter(x => dockProfOf(x.n) === k).length : base.length;
      return `<button data-dcat="${k}" class="${state.dcat === k ? 'on' : ''}">${label}${n ? ' ' + n : ''}</button>`;
    }).join('');
    el.querySelectorAll('button').forEach(b =>
      b.onclick = () => { state.dcat = b.dataset.dcat; state.dsub = ''; LS.set('fq_state', state); renderDock(); });
  }

  function renderDockCats() {
    const base = mkt ? mkt.list.filter(x => x.l === 0) : [];
    if (state.dcat && DOCK_ALL.indexOf(state.dcat) < 0) state.dcat = '';
    renderProfRow(dockEl.querySelector('#fq-dockCats'), DOCK_GATHER, base);
    renderProfRow(dockEl.querySelector('#fq-dockCats2'), DOCK_CRAFT, base);
    const allBtn = dockEl.querySelector('#fq-dockAll');
    allBtn.classList.toggle('on', !state.dcat);
    allBtn.textContent = '全部 ' + base.length;

    const subEl = dockEl.querySelector('#fq-dockSubs');
    const isCraft = DOCK_CRAFT.some(([k]) => k === state.dcat);
    if (!isCraft) { subEl.style.display = 'none'; subEl.innerHTML = ''; }
    else {
      const inCat = base.filter(x => dockProfOf(x.n) === state.dcat);
      const cnt = {};
      for (const it of inCat) { const k = mktSubOf(it.n); cnt[k] = (cnt[k] || 0) + 1; }
      const keys = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || a.localeCompare(b, 'zh'));
      subEl.style.display = '';
      subEl.innerHTML = [['', '全部 ' + inCat.length]].concat(keys.map(k => [k, k + ' ' + cnt[k]]))
        .map(([k, label]) => `<button data-dsub="${k}" class="${state.dsub === k ? 'on' : ''}">${label}</button>`).join('');
      subEl.querySelectorAll('button').forEach(b =>
        b.onclick = () => { state.dsub = b.dataset.dsub; LS.set('fq_state', state); renderDock(); });
    }

    const tierCnt = {};
    let noTier = 0;
    for (const it of base) {
      const t = itTier(it.n);
      if (t === undefined || t === null || t === '') noTier++;
      else tierCnt[t] = (tierCnt[t] || 0) + 1;
    }
    const T = [['', '全'], ['1', 'T1'], ['2', 'T2'], ['3', 'T3'], ['4', 'T4'],
               ['5', 'T5'], ['6', 'T6'], ['7', 'T7'], ['8', 'T8'], ['none', '无']];
    const tcol = dockEl.querySelector('#fq-dockTiers');
    tcol.innerHTML = T.map(([k, label]) => {
      const n = k === '' ? base.length : (k === 'none' ? noTier : (tierCnt[k] || 0));
      return `<button data-dtier="${k}" class="${state.dtier === k ? 'on' : ''}" title="${label} · ${n} 个">${label}</button>`;
    }).join('');
    tcol.querySelectorAll('button').forEach(b =>
      b.onclick = () => { state.dtier = b.dataset.dtier; LS.set('fq_state', state); renderDock(); });
  }
  function renderDock() {
    if (!state.dock) return;
    const left = mktLeft();
    dockEl.querySelector('.st').textContent = mkt
      ? `${left > 0 ? Math.ceil(left / 60000) + ' 分后可刷' : '可刷新'}`
      : '';
    dockEl.querySelector('.st').title = mkt ? `更新 ${hhmmss(mkt.updatedAt || mkt.at)}` : '';
    const rf = dockEl.querySelector('#fq-dockRefresh');
    rf.disabled = mktBusy || (mkt ? left > 0 : false);
    const wide = dockWide();
    dockEl.classList.toggle('wide', wide);
    dockEl.querySelector('.dhead').innerHTML = wide
      ? '<span>物品</span><span>买价/量</span><span>卖价/量</span><span>成交</span><span>指导</span><span>日净收益</span>'
      : '<span>名称</span><span>当前购买</span><span>当前出售</span><span>成交</span>';
    renderDockCats();
    const listEl = dockEl.querySelector('.dl');
    if (!mkt) {
      listEl.innerHTML = `<div class="dempty">${mktBusy ? '正在读取行情…' : (mktErr ? '读取失败：' + mktErr : '还没有行情数据，点右上「刷新」读一次（10 分钟缓存）')}</div>`
        + (isGamePage ? '' : `<div style="padding:0 10px 12px;text-align:center"><button class="mktbtn" id="fq-dockPaste">粘贴行情 JSON 导入</button></div>`);
      const pb = dockEl.querySelector('#fq-dockPaste');
      if (pb) pb.onclick = () => {
        const txt = (prompt('把 https://fishidle.com/api/market/prices 的整段 JSON 粘进来：') || '').trim();
        if (!txt) return;
        try {
          const j = JSON.parse(txt);
          if (!j.items || !j.items.length) throw new Error('没有 items 字段');
          mktIngest(j); renderDock(); render();
        } catch (e) { alert('导入失败：' + e.message); }
      };
      return;
    }
    const rows = wide ? dockRowsWide() : dockRows();
    if (wide) {
      listEl.innerHTML = rows.length ? rows.map(it => {
        const tier = itTier(it.n);
        const c = mktCalc(it);
        return `<div class="fq-drow" title="${it.n}">
          <span class="n"><i style="display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:5px;vertical-align:1px;background:${tierColor(tier)}"></i>${it.n}</span>
          <span class="b">${it.b ? fmtMoney(it.b) : '—'}${it.bq ? `<em class="q">/${fmt(it.bq)}</em>` : ''}</span>
          <span class="s">${it.s ? fmtMoney(it.s) : '—'}${it.sq ? `<em class="q">/${fmt(it.sq)}</em>` : ''}</span>
          <span class="t">${it.t ? fmtMoney(it.t) : '—'}</span>
          <span class="g">${it.g ? fmtMoney(it.g) : '—'}</span>
          <span class="d">${c.day ? fmtMoney(c.day) : '—'}</span>
        </div>`;
      }).join('') : `<div class="dempty">没有匹配的物品</div>`;
      return;
    }
    listEl.innerHTML = rows.length ? rows.map(it => {
      const tier = itTier(it.n);
      return `<div class="fq-drow" title="${it.n}">
        <span class="n"><i style="display:inline-block;width:7px;height:7px;border-radius:2px;margin-right:5px;vertical-align:1px;background:${tierColor(tier)}"></i>${it.n}</span>
        <span class="b">${it.b ? fmtMoney(it.b) : '—'}${it.bq ? `<em class="q">×${fmtMoney(it.bq)}</em>` : ''}</span>
        <span class="s">${it.s ? fmtMoney(it.s) : '—'}${it.sq ? `<em class="q">×${fmtMoney(it.sq)}</em>` : ''}</span>
        <span class="t">${it.t ? fmtMoney(it.t) : '—'}</span>
      </div>`;
    }).join('') : `<div class="dempty">没有匹配的物品</div>`;
  }

  /* —— 吸附：跟随游戏右侧栏，或贴在计价器边缘；窗口缩放时重新计算 —— */
  function gameSideRect() {
    // 游戏左右各有一条 .game-layout__sidebar，取右侧那条（靠近视口右边）
    const cands = [...document.querySelectorAll('.game-layout__sidebar, .game-layout__sidebar-body, .equip-panel')];
    let best = null;
    for (const el of cands) {
      const r = el.getBoundingClientRect();
      if (r.width < 180 || r.height < 150) continue;
      const score = (r.left + r.width) - window.innerWidth * 0.6;   // 越靠右分数越高
      if (!best || score > best.score) best = { score, r };
    }
    return best ? best.r : null;
  }
  function sideWidth() {
    const g = gameSideRect();
    return Math.max(260, Math.round(g ? g.width : 330));
  }
  function dockApply() {
    if (!state.dock) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    let x, y, w, h;
    if (state.dmode === 'game') {
      const g = gameSideRect();
      if (!g) return;
      w = Math.max(260, Math.min(Math.round(g.width), vw));
      h = Math.max(240, Math.min(Math.round(g.height), vh));
      x = Math.max(0, Math.min(vw - w, Math.round(g.left)));
      y = Math.max(0, Math.min(vh - h, Math.round(g.top)));
    } else if (state.dmode === 'panel' && panel.style.display !== 'none') {
      const pr = panel.getBoundingClientRect();
      w = Math.max(260, Math.min(sideWidth(), vw - 8));
      h = Math.max(240, Math.min(Math.round(pr.height), vh - 8));
      x = Math.max(4, Math.min(vw - w - 4, Math.round(pr.right) + 2));
      y = Math.max(4, Math.min(vh - h - 4, Math.round(pr.top)));
    } else {
      const pr = LS.get('fq_dockpos', null) || { x: vw - 340, y: 70 };
      const sz = LS.get('fq_docksize', null) || null;
      const r0 = dockEl.getBoundingClientRect();
      w = Math.max(260, Math.min(Math.round(sz && sz.w ? sz.w : (r0.width || sideWidth())), vw - 8));
      h = Math.max(220, Math.min(Math.round(sz && sz.h ? sz.h : (r0.height || 600)), vh - 8));
      x = Math.max(4, Math.min(vw - w - 4, pr.x));
      y = Math.max(4, Math.min(vh - h - 4, pr.y));
    }
    dockEl.classList.toggle('free', state.dmode === 'free');
    dockEl.style.width = w + 'px';
    dockEl.style.height = h + 'px';
    dockEl.style.left = x + 'px';
    dockEl.style.top = y + 'px';
    dockEl.style.right = 'auto';
    dockEl.style.bottom = 'auto';
    // 吸附/脱离切换时切换表头与列（自由窗口=原行情榜宽表）
    if (dockEl.classList.contains('show') && dockEl.classList.contains('wide') !== dockWide()) renderDock();
  }
  /* 只有「自由窗口且够宽（≥450px）」才显示行情榜宽表，窄了自动回到四列 */
  function dockWide() {
    if (state.dmode !== 'free') return false;
    const wd = parseFloat(dockEl.style.width) || dockEl.getBoundingClientRect().width || 0;
    return wd >= 450;
  }
  function setDock(on) {
    state.dock = on ? 1 : 0;
    LS.set('fq_state', state);
    dockEl.classList.toggle('show', !!on);
    const tb = $('#fq-mktDock');
    if (tb) { tb.classList.toggle('on', !!on); tb.textContent = on ? '收起行情榜' : '行情榜'; }
    if (on) {
      if (!state.dmode) state.dmode = 'game';
      loadMarket(false);
      dockApply();
      renderDock();
    }
  }
  dockEl.querySelector('#fq-dockClose').onclick = () => setDock(false);
  $('#fq-mktDock').onclick = () => { setDock(!state.dock); render(); };
  dockEl.querySelector('#fq-dockRefresh').onclick = () => loadMarket(true);
  dockQ.oninput = () => { state.dq = dockQ.value; LS.set('fq_state', state); renderDock(); };
  dockEl.querySelector('#fq-dockAll').onclick = () => {
    state.dcat = ''; state.dsub = ''; LS.set('fq_state', state); renderDock();
  };
  (function dockDrag() {
    const head = dockEl.querySelector('.dh');
    head.style.touchAction = 'none';
    head.addEventListener('pointerdown', ev => {
      if (ev.target.tagName === 'BUTTON') return;
      const r = dockEl.getBoundingClientRect();
      const sx = ev.clientX, sy = ev.clientY, ox = r.left, oy = r.top;
      const pos = { x: ox, y: oy, w: r.width, h: r.height };
      let moved = false;
      const mm = e => {
        if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 3) return;
        moved = true;
        pos.x = Math.max(4, Math.min(window.innerWidth - r.width - 4, ox + e.clientX - sx));
        pos.y = Math.max(4, Math.min(window.innerHeight - 60, oy + e.clientY - sy));
        dockEl.style.left = pos.x + 'px';
        dockEl.style.top = pos.y + 'px';
      };
      const mu = () => {
        document.removeEventListener('pointermove', mm);
        document.removeEventListener('pointerup', mu);
        if (!moved) return;
        // 松手后判断吸附目标
        const g = gameSideRect();
        const pr = panel.style.display !== 'none' ? panel.getBoundingClientRect() : null;
        const nearGame = g && Math.abs(pos.x - g.left) < 90;
        const nearPanel = pr && (Math.abs(pos.x - (pr.right + 2)) < 90 || Math.abs((pos.x + pos.w) - pr.right) < 90);
        if (nearGame) { state.dmode = 'game'; LS.set('fq_state', state); dockApply(); return; }
        if (nearPanel) { state.dmode = 'panel'; LS.set('fq_state', state); dockApply(); return; }
        state.dmode = 'free';
        LS.set('fq_state', state);
        LS.set('fq_dockpos', { x: pos.x, y: pos.y });
        LS.set('fq_docksize', { w: Math.round(r.width), h: Math.round(r.height) });
        dockApply();
      };
      document.addEventListener('pointermove', mm);
      document.addEventListener('pointerup', mu);
    });
  })();
  window.addEventListener('resize', () => { dockApply(); });

  /* —— 脱离吸附（free）后可八向自由拉伸；尺寸记在 fq_docksize —— */
  (function dockResize() {
    const EDGE = { n: ['t'], s: ['b'], w: ['l'], e: ['r'], nw: ['t', 'l'], ne: ['t', 'r'], sw: ['b', 'l'], se: ['b', 'r'] };
    dockEl.querySelectorAll('.drs').forEach(h => {
      h.style.touchAction = 'none';
      h.addEventListener('pointerdown', ev => {
        if (state.dmode !== 'free') return;      // 只有脱离吸附才可自由调整
        ev.preventDefault(); ev.stopPropagation();
        const r = dockEl.getBoundingClientRect();
        const sx = ev.clientX, sy = ev.clientY;
        const eds = EDGE[h.dataset.drs] || [];
        let x = r.left, y = r.top, w = r.width, hh = r.height;
        const vw = () => window.innerWidth, vh = () => window.innerHeight;
        const mv = e => {
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (eds.includes('r')) w = Math.max(260, Math.min(vw() - x - 4, r.width + dx));
          if (eds.includes('l')) { const nw = Math.max(260, Math.min(r.right - 4, r.width - dx)); x = r.right - nw; w = nw; }
          if (eds.includes('b')) hh = Math.max(220, Math.min(vh() - y - 4, r.height + dy));
          if (eds.includes('t')) { const nh = Math.max(220, Math.min(r.bottom - 4, r.height - dy)); y = r.bottom - nh; hh = nh; }
          dockEl.style.left = x + 'px'; dockEl.style.top = y + 'px';
          dockEl.style.width = w + 'px'; dockEl.style.height = hh + 'px';
        };
        const up = () => {
          document.removeEventListener('pointermove', mv);
          document.removeEventListener('pointerup', up);
          LS.set('fq_docksize', { w: Math.round(w), h: Math.round(hh) });
          LS.set('fq_dockpos', { x: Math.round(x), y: Math.round(y) });
          dockApply();
        };
        document.addEventListener('pointermove', mv);
        document.addEventListener('pointerup', up);
      });
    });
  })();

  function renderGrid() {
    const q = state.q.trim(), g = $('#fq-grid');
    if (state.mode === 'market') { renderMarket(g); return; }
    if (state.mode === 'growth') { renderGrowth(g); return; }
    if (state.mode === 'help') {
      g.className = 'fq-grid fq-grid-help';
      try { g.innerHTML = fqHelpPage(); } catch (e) { g.innerHTML = '<div class="fq-empty">说明加载中…</div>'; }
      return;
    }
    if (state.mode === 'opt') {
      g.className = 'fq-grid fq-grid-help';
      try { g.innerHTML = fqOptPage(); } catch (e) { g.innerHTML = '<div class="fq-empty">设置加载中…</div>'; }
      return;
    }
    g.className = 'fq-grid';
    if (state.mode === 'craft') {
      let list = Object.keys(recipes).filter(n => {
        const r = recipes[n][0];
        if (state.prof && r.profession !== state.prof) return false;
        if (state.cat && r.category !== state.cat) return false;
        if (state.tier && String(itTier(n)) !== state.tier) return false;
        if (q && !(n.includes(q) || (r.category || '').includes(q))) return false;
        return true;
      });
      list.sort((a, b) => (effTime(a) === Infinity ? 1 : 0) - (effTime(b) === Infinity ? 1 : 0) || a.localeCompare(b, 'zh'));
      g.innerHTML = list.length ? list.map(cardCraft).join('') : '<div class="fq-empty">这个类别下没有匹配的配方</div>';
    } else {
      const node = nodes.find(n => n.skill === state.skill && n.area === state.area);
      if (!node) { g.innerHTML = '<div class="fq-empty">未找到该区域</div>'; return; }
      let ys = node.yields.filter(y => !q || y.name.includes(q));
      g.innerHTML = ys.length ? ys.map(y => cardGather(node, y)).join('') : '<div class="fq-empty">该区域没有匹配的资源</div>';
    }
  }

  /* ---------------- 详情 ---------------- */
  function treeRows(name, depth, rows) {
    const r = recipes[name] && recipes[name][0];
    const g = gather[name];
    if (r) {
      const buyAll = state.matMode === 'buy' && !selfMats[name];
      rows.push({ d: depth, k: `${name} · 本工序 ${r.sec.toFixed(1)}s ÷ ${r.qty} · 加速 ${accC(r.category)}%`,
                  v: `${(r.sec / r.qty).toFixed(2)}s/件`, b: true });
      if (depth < 3) {
        for (const ing of r.ingredients) {
          const self = isSelfMade(ing.name);
          const ut = self ? effTime(ing.name) : null;
          rows.push({ d: depth + 1, k: `${ing.name} × ${ing.qty} ${self ? '' : '（外购）'}`,
                      v: self ? (ut === Infinity ? '缺来源' : `${ut.toFixed(2)}s → ${(ut * ing.qty).toFixed(1)}s`)
                              : (priceOf(ing.name) ? `${priceOf(ing.name)} 金/件` : '未填价（按0）') });
        }
        for (const ing of r.ingredients) if (recipes[ing.name] && isSelfMade(ing.name)) treeRows(ing.name, depth + 1, rows);
      }
    } else if (g) {
      const y = state.yieldMode === 'min' ? g.ymin : (g.ymin + g.ymax) / 2;
      rows.push({ d: depth, k: `${name} · 采集 ${g.skill}·${g.area} ${g.sec.toFixed(1)}s · 加速 ${accS(g.skill)}% ÷ ${y}`,
                  v: `${(g.sec / (1 + accS(g.skill) / 100) / y).toFixed(2)}s/件`, b: true });
    } else {
      rows.push({ d: depth, k: `${name} · 无时间来源（战斗掉落等）`, v: '缺来源' });
    }
  }

  function bindDrawerResize(d) {
    const g = d.querySelector('.fq-dgrip');
    if (!g) return;
    g.addEventListener('pointerdown', e => {
      e.preventDefault();
      const sy = e.clientY, sh = d.getBoundingClientRect().height;
      const par = d.parentNode;
      const maxH = Math.max(200, (par ? par.clientHeight : 800) - 34);
      const move = ev => {
        const h = Math.max(170, Math.min(maxH, sh + (sy - ev.clientY)));
        d.style.height = h + 'px';
        d.style.maxHeight = '100%';
        fitDrawer(d);
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        LS.set('fq_dsize', Math.round(d.getBoundingClientRect().height));
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
  }
  function fitDrawer(d) {
    const w = d.querySelector('.fq-dwrap');
    if (!w) return;
    const g = d.querySelector('.fq-dgrip');
    const avail = d.clientHeight - (g ? g.offsetHeight : 0) - 4;
    if (avail < 80) return;
    let z = 1;
    w.style.zoom = '1';
    for (let k = 0; k < 5; k++) {
      const need = w.getBoundingClientRect().height;
      if (!need) return;
      if (need <= avail + 1 || z <= 0.56) break;
      z = Math.max(0.55, z * (avail / need) * 0.996);
      w.style.zoom = z.toFixed(3);
    }
  }
  function showDrawer(html) {
    const d = $('#fq-drawer');
    d.className = 'fq-drawer show';
    d.innerHTML = '<div class="fq-dgrip" title="上下拖动调整高度"></div><div class="fq-dwrap">' + html + '</div>';
    const saved = LS.get('fq_dsize', 0) || 0;
    if (saved > 0) {
      const par = d.parentNode;
      const maxH = Math.max(200, (par ? par.clientHeight : 800) - 34);
      d.style.height = Math.min(Math.max(170, saved), maxH) + 'px';
      d.style.maxHeight = '100%';
    } else {
      d.style.height = ''; d.style.maxHeight = '';
    }
    bindDrawerResize(d);
    fitDrawer(d);
    setTimeout(() => fitDrawer(d), 30);
  }

  // 我的售价 -> 日收益 / 分均收益（实时联动）
  function refreshRevUI(perDay, mc, hasBuy) {
    const inp = $('#fq-myprice'), dayEl = $('#fq-revDay'), minEl = $('#fq-revMin'), netEl = $('#fq-net');
    if (!inp || !dayEl) return;
    const p = parseAmount(inp.value);
    if (!p || !perDay) {
      dayEl.textContent = '—'; minEl.textContent = '—';
      if (netEl) netEl.textContent = '';
      return;
    }
    const net = Math.max(0, p - (mc || 0));        // 与达标单价同口径：扣掉外购材料成本
    const day = net * perDay, min = state.hours ? day / (state.hours * 60) : 0;
    dayEl.textContent = fmtMoney(day) + ' 金';
    minEl.textContent = fmtMoney(min) + ' 金/分';
    if (netEl) netEl.textContent = '单件净利 ' + fmtMoney(net) + ' 金' + (hasBuy && !(mc > 0) ? '（材料价未填，按 0 计）' : '');
  }
  function bindMyPrice(name, perDay, mc) {
    const inp = $('#fq-myprice');
    if (!inp) return;
    const r0 = recipes[name] && recipes[name][0];
    const hasBuy = !!r0 && r0.ingredients.some(i => !isSelfMade(i.name));
    refreshRevUI(perDay, mc, hasBuy);
    inp.oninput = () => refreshRevUI(perDay, mc, hasBuy);
    inp.onchange = () => {
      const v = parseAmount(inp.value);
      if (v > 0) myStore[name] = v; else delete myStore[name];
      LS.set('fq_myprice', myStore);
      inp.value = v > 0 ? fmtMoney(v) : '';
      refreshRevUI(perDay, mc, hasBuy);
      renderGrid();                       // 卡片上的收益行同步更新
    };
    const ub = $('.fq-usemkt');
    if (ub) ub.onclick = () => {
      inp.value = fmtMoney(parseFloat(ub.dataset.p));
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    };
  }

  function openCraftDetail(name) {
    const c = rowCalc(name), r = c.r, rows = [];
    treeRows(name, 0, rows);
    let matBlock = '';
    if (state.matMode === 'buy') {
      matBlock = `<div class="fq-mats">直接材料：勾“自产”按工时算；不勾则按 <b>最近成交 → 最低挂单 → 市价估值</b> 的顺序扣成本，行尾标了取价来源` +
        r.ingredients.map(i => {
          const self = !!selfMats[i.name];
          return `<div class="fq-matrow">
            <label><input type="checkbox" class="fq-selfbox" data-m="${encodeURIComponent(i.name)}" ${self ? 'checked' : ''}>${i.name} × ${i.qty}</label>
            ${self ? '<span class="tag2">自产（按工时）</span>' : (() => {
              const mk = mktOf(i.name), mp = (mk && mk.t) || (mk && mk.s) || 0, bs = fqBuySrc(i.name);
              return `<input type="number" class="fq-mp" data-m="${encodeURIComponent(i.name)}" step="0.01" value="${bs.v || ''}" placeholder="成本 金/件">` +
                `<span class="tag2" title="成本取价口径：${FQ_BUY_TAG[bs.src]}">${FQ_BUY_TAG[bs.src] || '无价'}${bs.v > 0 ? ' ' + fmtMoney(bs.v) : ''}</span>` +
                (mp ? `<button class="fq-matmk" data-m="${encodeURIComponent(i.name)}" data-p="${mp}" title="填入交易行最近成交价（没有成交则用最低挂单）">用成交 ${fmtMoney(mp)}</button>` : '');
            })()}
          </div>`;
        }).join('') +
        `<div style="margin-top:6px">单件材料成本 <b style="color:#f5c451">${fmtMoney(c.mc)}</b> 金 · 自产部分已计入工时</div></div>`;
    }
    showDrawer(`
      <div class="fq-dh"><span class="t">${name}</span>
        <span style="color:#8fa0ae;font-size:11.5px">${PROF[r.profession]} · ${r.category} · 产出 ×${r.qty} · 经验 +${r.xp} · 加速 ${accC(r.category)}%</span>
        <button class="x" id="fq-closeDrawer">关闭</button></div>
      <div class="fq-dbody">
        <div class="fq-dcol">
          <div class="fq-tree">${rows.map(x => `<div class="row" style="padding-left:${x.d * 14}px"><span class="k">${x.k}</span><span class="v">${x.v}</span></div>`).join('')}</div>
          <div class="fq-kpi">
            <div><div class="k">单件耗时（含前置，已加速）</div><div class="v">${c.u === Infinity ? '∞' : c.u.toFixed(2) + ' s'}</div></div>
            <div><div class="k">本工序基础</div><div class="v">${r.sec.toFixed(1)} s</div></div>
            <div><div class="k">日产量（${state.hours}小时）</div><div class="v">${fmt(c.perDay)} 件</div></div>
            <div><div class="k">达标单价${state.matMode === 'buy' ? '（含材料成本）' : ''}</div><div class="v g">${fmtMoney(c.price)}</div></div>
            <div><div class="k">${state.matMode === 'buy' ? '日净收益（已扣材料）' : '日收益'}</div><div class="v g" id="fq-revDay">—</div></div>
            <div><div class="k">${state.matMode === 'buy' ? '分均净收益' : '分均收益'}</div><div class="v" id="fq-revMin">—</div></div>
          </div>
        </div>
        <div class="fq-dcol">
          <div class="fq-price">
            <span class="k">我的售价（金/件）</span>
            <input id="fq-myprice" type="text" inputmode="decimal" placeholder="${fmtMoney(c.price)}" value="${myOf(name) ? fmtMoney(myOf(name)) : ''}">
            <span class="hint">填了按你的价算收益，留空按目标收益</span>
            ${state.matMode === 'buy' ? `<span class="net" id="fq-net"></span>` : ''}
            ${(() => { const m = mktOf(name); const p = m && (m.s || m.t); return p ? `<button class="fq-usemkt" data-p="${p}">用市价 ${fmtMoney(p)}</button>` : ''; })()}
          </div>
          ${matBlock}
        </div>
      </div>`);
    $('#fq-closeDrawer').onclick = () => { $('#fq-drawer').className = 'fq-drawer'; state.open = null; };
    bindMyPrice(name, c.perDay, c.mc);
    $('#fq-drawer').querySelectorAll('.fq-mp').forEach(inp => inp.onchange = () => {
      priceStore[decodeURIComponent(inp.dataset.m)] = inp.value;
      LS.set('fq_prices', priceStore);
      refreshKeep();
    });
    $('#fq-drawer').querySelectorAll('.fq-matmk').forEach(bt => bt.onclick = () => {
      const inp = $('#fq-drawer').querySelector('.fq-mp[data-m="' + bt.dataset.m + '"]');
      if (!inp) return;
      inp.value = +(parseFloat(bt.dataset.p) || 0).toFixed(2);
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    });
    $('#fq-drawer').querySelectorAll('.fq-selfbox').forEach(bx => bx.onchange = () => {
      const m = decodeURIComponent(bx.dataset.m);
      if (bx.checked) selfMats[m] = 1; else delete selfMats[m];
      LS.set('fq_selfmats', selfMats);
      refreshKeep();
    });
  }

  function openGatherDetail(node, y) {
    const c = gatherCalc(node, y);
    showDrawer(`
      <div class="fq-dh"><span class="t">${y.name}</span>
        <span style="color:#8fa0ae;font-size:11.5px">${node.skill} · ${node.area} · T${String(node.tier).replace('T', '')} · 加速 ${accS(node.skill)}%</span>
        <button class="x" id="fq-closeDrawer">关闭</button></div>
      <div class="fq-dbody">
        <div class="fq-dcol">
          <div class="fq-tree">
            <div class="row"><span class="k">采集基础时间</span><span class="v">${node.sec.toFixed(1)} 秒/次</span></div>
            <div class="row"><span class="k">${node.skill} 加速 ${accS(node.skill)}% 后</span><span class="v">${(node.sec / (1 + accS(node.skill) / 100)).toFixed(2)} 秒/次</span></div>
            <div class="row"><span class="k">单次产量</span><span class="v">×${y.min}–${y.max}（按${state.yieldMode === 'min' ? '保底' : '平均'}）</span></div>
            <div class="row"><span class="k">单件耗时</span><span class="v">${c.unit.toFixed(3)} 秒</span></div>
            <div class="row"><span class="k">同区其他产出</span><span class="v">${node.yields.map(q => q.name).join('、')}</span></div>
          </div>
          <div class="fq-kpi">
            <div><div class="k">单件耗时</div><div class="v">${c.unit.toFixed(2)} s</div></div>
            <div><div class="k">日产量（${state.hours}小时）</div><div class="v">${fmt(c.perDay)} 件</div></div>
            <div><div class="k">达标单价</div><div class="v g">${fmtMoney(c.price)}</div></div>
            <div><div class="k">经验/次</div><div class="v">+${node.xp}</div></div>
            <div><div class="k">日收益</div><div class="v g" id="fq-revDay">—</div></div>
            <div><div class="k">分均收益</div><div class="v" id="fq-revMin">—</div></div>
          </div>
        </div>
        <div class="fq-dcol">
          <div class="fq-price">
            <span class="k">我的售价（金/件）</span>
            <input id="fq-myprice" type="text" inputmode="decimal" placeholder="${fmtMoney(c.price)}" value="${myOf(y.name) ? fmtMoney(myOf(y.name)) : ''}">
            <span class="hint">填了按你的价算收益，留空按目标收益</span>
            ${(() => { const m = mktOf(y.name); const p = m && (m.s || m.t); return p ? `<button class="fq-usemkt" data-p="${p}">用市价 ${fmtMoney(p)}</button>` : ''; })()}
          </div>
        </div>
      </div>`);
    $('#fq-closeDrawer').onclick = () => { $('#fq-drawer').className = 'fq-drawer'; state.open = null; };
    bindMyPrice(y.name, c.perDay, 0);
  }

  /* ---------------- 分类加速面板 ---------------- */
  function buildAccBox() {
    const cats = [...new Set(Object.values(recipes).map(rs => rs[0].category))].sort((a, b) => a.localeCompare(b, 'zh'));
    const row = (key, label, def) => {
      const v = accMap[key];
      return `<div class="fq-accrow"><span>${label}</span>
        <input type="number" step="1" class="fq-accinput" data-k="${key}" value="${typeof v === 'number' ? v : ''}" placeholder="${def}">
        <em>当前 ${def}%</em></div>`;
    };
    const prows = Object.keys(PROF).map(k => row('p:' + k, PROF[k], accP(k))).join('');
    $('#fq-accbox').innerHTML = `
      <div class="ah"><h3>加速设置</h3><button id="fq-accClose">关闭</button></div>
      <div class="hint">加速按专业/技能分别记录，没设置的默认 0。上面的输入框改的就是当前所选那一个；这里可以一次把各专业、各采集技能、以及更细的分类都调好。</div>
      <h3 style="font-size:11.5px;color:#93a0ad;margin:6px 0 4px">制作专业</h3>
      ${prows}
      <div class="fq-sep"></div>
      <h3 style="font-size:11.5px;color:#93a0ad;margin:6px 0 4px">采集技能</h3>
      ${SKILLS.map(k => row('s:' + k, k, accS(k))).join('')}
      <div class="fq-sep"></div>
      <h3 style="font-size:11.5px;color:#93a0ad;margin:6px 0 4px">制作类别（覆盖专业值）</h3>
      ${cats.map(c => row('c:' + c, c, accC(c))).join('')}
      <div class="fq-sep"></div>
      <button class="fq-btn" id="fq-accClear">全部清空（全部按 0%）</button>`;
    $('#fq-accbox').querySelectorAll('.fq-accinput').forEach(inp => inp.onchange = () => {
      const k = inp.dataset.k, v = inp.value.trim();
      if (v === '') delete accMap[k]; else accMap[k] = parseFloat(v) || 0;
      LS.set('fq_accmap', accMap);
      refreshKeep();
    });
    $('#fq-accClear').onclick = () => {
      for (const k in accMap) delete accMap[k];
      LS.set('fq_accmap', accMap);
      render();
    };
    $('#fq-accClose').onclick = () => closeAccBox();
  }

  /* ---------------- 渲染 ---------------- */
  function memoClear() { for (const k in memo) delete memo[k]; }

  /* ---------------- 成长（经验进度） ---------------- */
  // 游戏「帮助 → 经验表 → 生活技能」：1–200 级，本级升下一级所需经验（第 200 项用 0 占位）
  const LIFE_NEED = [180,180,180,180,276,276,276,276,299,437,598,759,966,1219,1936,2332,2816,3344,3916,4884,5632,6468,7392,8404,9504,10692,11968,13376,14828,19671,21646,23779,26070,28440,32785,35550,38473,41554,44793,48190,51666,55300,59092,62963,77112,87448,98600,110568,123352,144840,160344,176936,194480,212976,232696,253504,275264,298248,322320,465300,500720,537460,575960,615780,692120,737440,784520,833140,883520,935440,988900,1044120,1100660,1158960,1310648,1376734,1444550,1513750,1584680,1740380,1782246,1824112,1865632,1907498,1949018,1990192,2031366,2072194,2112676,2153158,2193294,2233430,2272874,2312318,2351416,2390168,2428574,2466634,2504348,2541716,2579084,2615760,2652090,2688074,2723712,2759004,2793950,2828550,2862804,2896712,2930274,2963490,2996014,3028538,3060370,3092202,3123342,3154482,3184930,3215378,3245134,3274890,3303954,3332672,3361390,3389416,3417442,3445122,3472110,3499098,3525740,3552036,3577986,3603590,3629194,3654106,3679018,3703584,3727804,3751678,3775552,3799080,3822262,3845098,3867934,3890424,3912568,3934712,3956164,3977962,3999068,4020174,4040934,4061694,4082108,4102176,4122244,4142312,4161688,4181410,4200440,4219470,4238500,4257184,4275868,4294206,4312198,4330536,4348182,4366174,4383474,4401120,4418420,4435374,4452328,4469282,4485890,4502498,4519106,4535368,4551630,4567546,4583462,4599378,4615294,4630864,4646088,4661658,4676882,4692106,4706984,4722208,4737086,4751618,4766496,4781028,4795214,4809746,4823932,0];
  const LIFE_CUM = [0];
  for (let i = 0; i < LIFE_NEED.length; i++) LIFE_CUM.push(LIFE_CUM[i] + (LIFE_NEED[i] || 0));
  const TIER_LV_LIST = [1, 10, 20, 35, 50, 65, 80];
  const G_SKILL_EN = { 采矿: 'Mining', 伐木: 'Logging', 采集: 'Gathering', 钓鱼: 'Fishing' };
  const GROW_KEYS = ['g:采矿', 'g:伐木', 'g:采集', 'g:钓鱼', 'c:Artisan', 'c:Smithing', 'c:Tailoring', 'c:Cooking'];
  const growthManual = LS.get('fq_growth', {});
  const tierNum = t => +String(t == null ? '' : t).replace(/[^0-9]/g, '') || 1;

  // 扩展内容脚本跑在隔离世界，读不到页面的 __vue_app__；由 bridge.js（world: MAIN）用 postMessage 递快照
  let fqBridgeSnap = null;
  try {
    window.addEventListener('message', e => {
      const d = e.data;
      if (d && d.__fqGrowthSnap) fqBridgeSnap = d.__fqGrowthSnap;
    });
  } catch (e) {}
  function gameStore() {
    if (fqBridgeSnap && fqBridgeSnap.skills) return fqBridgeSnap;
    try {
      const el = document.querySelector('#app');
      const app = el && el.__vue_app__;
      const pinia = app && app.config && app.config.globalProperties && app.config.globalProperties.$pinia;
      return (pinia && pinia._s && pinia._s.get('game')) || null;
    } catch (e) { return null; }
  }
  const gLabel = k => (k[0] === 'g' ? k.slice(2) : PROF[k.slice(2)]);
  const gIcon = k => (k[0] === 'g' ? SKILL_ICON[k.slice(2)] : PROF_ICON[k.slice(2)]);
  function gLevel(key) {
    const g = gameStore();
    if (g) {
      if (key[0] === 'g') {
        const s = (g.skills || []).find(x => x.skillType === G_SKILL_EN[key.slice(2)]);
        if (s && s.level) return { lv: s.level, xp: s.experience || 0, next: s.nextLevelExp || LIFE_NEED[s.level - 1] || 0, src: 'game' };
      } else {
        const c = g.craftingSkillLevels && g.craftingSkillLevels[key.slice(2)];
        if (c && c.level) return { lv: c.level, xp: c.experience || 0, next: c.nextLevelExp || LIFE_NEED[c.level - 1] || 0, src: 'game' };
      }
    }
    const m = growthManual[key];
    if (m && m.lv) {
      const lv = Math.max(1, Math.min(200, m.lv));
      return { lv, xp: m.xp || 0, next: LIFE_NEED[lv - 1] || 0, src: 'manual' };
    }
    return { lv: 0, xp: 0, next: 0, src: 'none' };
  }
  const gSmooth = t => { t = Math.max(0, Math.min(1, t)); return 3 * t * t - 2 * t * t * t; };
  const gSlow = lv => (lv <= 70 ? 1 : lv >= 150 ? 0.425 : 1 + (0.425 - 1) * gSmooth((lv - 70) / 80));
  // 单次经验 = 基础 × 等级差惩罚（等级 − 阶位×29）× 70 级后缓速，见游戏「f(x) 经验算法」
  function gXp(base, tier, lv) {
    let v = (base || 0) * fqXpMult(tier);
    const over = lv - (tier || 1) * 29;
    if (over > 0) v = Math.max(1, Math.round(v * Math.max(1 / Math.pow(1 + 0.04 * over, 2.3), 0.001)));
    return Math.max(1, Math.round(v * gSlow(lv)));
  }
  function gXpInfo(base, tier, lv) {
    const raw = (base || 0) * fqXpMult(tier);
    const over = lv - (tier || 1) * 29;
    let pen = 1;
    if (over > 0) pen = Math.max(1 / Math.pow(1 + 0.04 * over, 2.3), 0.001);
    const slow = gSlow(lv);
    return { val: Math.max(1, Math.round(Math.max(1, Math.round(raw * pen)) * slow)), pen, slow, over };
  }
  function gMaxTier(lv) { let m = 1; for (let i = 0; i < TIER_LV_LIST.length; i++) if (lv >= TIER_LV_LIST[i]) m = i + 1; return m; }
  function gActs(key, lv) {
    const maxT = gMaxTier(lv), out = [];
    if (key[0] === 'g') {
      const sk = key.slice(2), acc = accS(sk);
      for (const n of nodes) {
        if (n.skill !== sk) continue;
        const tier = tierNum(n.tier);
        if (tier > maxT) continue;
        const sec = n.sec / (1 + acc / 100);
        const xp = gXp(n.xp, tier, lv);
        out.push({ name: n.area, sub: n.tier + (acc ? ' · 加速' + acc + '%' : ''), sec, xp, rate: xp / sec * 3600 });
      }
    } else {
      const pf = key.slice(2);
      for (const nm of Object.keys(recipes)) {
        const r = recipes[nm][0];
        if (r.profession !== pf) continue;
        const tier = tierNum(itTier(nm));
        if (tier > maxT) continue;
        const acc = accC(r.category);
        const sec = r.sec / (1 + acc / 100);
        const xp = gXp(r.xp, tier, lv);
        out.push({ name: nm, sub: (r.category || '') + (acc ? ' · 加速' + acc + '%' : ''), sec, xp, rate: xp / sec * 3600 });
      }
    }
    out.sort((a, b) => b.rate - a.rate);
    return out;
  }
  const gTarget = lv => {
    const t = state.gtarget;
    if (t === '' || t === 'next') return Math.min(200, lv + 1);
    const n = +t;
    return (!n || n <= lv) ? Math.min(200, lv + 1) : Math.min(200, n);
  };
  const gNextTier = lv => { for (const x of TIER_LV_LIST) if (x > lv) return x; return 200; };
  function gDur(sec) {
    if (!isFinite(sec) || sec < 0) return '—';
    sec = Math.round(sec);
    const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    if (d) return d + '天' + h + '小时';
    if (h) return h + '小时' + m + '分';
    if (m) return m + '分' + s + '秒';
    return s + '秒';
  }
  /* ---------------- 游戏侧栏内嵌成长行 ---------------- */
  const INLINE_KEY = {
    '采矿': 'g:采矿', '伐木': 'g:伐木', '采集': 'g:采集', '钓鱼': 'g:钓鱼',
    '工匠': 'c:Artisan', '锻造': 'c:Smithing', '裁缝': 'c:Tailoring', '烹饪': 'c:Cooking',
  };
  const gDurShort = sec => {
    if (!isFinite(sec) || sec <= 0) return '—';
    sec = Math.round(sec);
    const d = Math.floor(sec / 86400), h = Math.floor(sec % 86400 / 3600), m = Math.round(sec % 3600 / 60);
    if (d) return d + 'd' + h + 'h';
    if (h) return h + 'h' + (m ? m + 'm' : '');
    if (m) return m + 'm';
    return sec + 's';
  };
  function inlineActiveKey() {
    let ca = null;
    const g = gameStore();
    if (g) ca = g.currentActivity || (g.activity && g.activity.current) || null;
    const probe = [];
    if (ca && typeof ca === 'object') {
      for (const k of ['skillType', 'skill', 'profession', 'name', 'label', 'type', 'skillName']) {
        const v = ca[k];
        if (typeof v === 'string' && v) probe.push(v);
      }
    }
    if (probe.length) {
      const str = probe.join(' ');
      for (const cn of Object.keys(INLINE_KEY)) if (str.indexOf(cn) >= 0) return INLINE_KEY[cn];
      const low = str.toLowerCase();
      for (const key of Object.keys(INLINE_KEY)) {
        if (key[0] !== 'g') continue;
        const en = String(G_SKILL_EN[key.slice(2)] || '').toLowerCase();
        if (en && low.indexOf(en) >= 0) return key;
      }
    }
    // DOM 兜底：当前行动那条上同时有「秒/次」和技能名
    const cands = document.querySelectorAll('[class*="activity"],[class*="current"],.action-bar');
    for (const el of cands) {
      const t = el.innerText || '';
      if (t.indexOf('秒/次') < 0 && t.indexOf('秒 / 次') < 0) continue;
      for (const cn of Object.keys(INLINE_KEY)) if (t.indexOf(cn) >= 0) return INLINE_KEY[cn];
    }
    return '';
  }
  function actBarHost() {
    // 1) 用「停止」按钮定位那一条
    const btns = document.querySelectorAll('button');
    for (const b of btns) {
      const t = (b.textContent || '').trim();
      if (t.indexOf('停止') < 0) continue;
      const r = b.getBoundingClientRect();
      if (!r.height || r.top > 200) continue;
      let host = b.parentElement;
      for (let i = 0; i < 4 && host; i++) {
        if ((host.innerText || '').indexOf('秒/次') >= 0) return host;
        host = host.parentElement;
      }
      return b.parentElement;
    }
    // 2) 兜底：顶部区域里最内层含「秒/次」的节点，用它的父级当整条
    const roots = [document.querySelector('header'), document.body];
    for (const root of roots) {
      if (!root) continue;
      const cands = [...root.querySelectorAll('*')].filter(el => {
        if ((el.innerText || '').indexOf('秒/次') < 0) return false;
        const r = el.getBoundingClientRect();
        return r.height > 0 && r.top < 200;
      });
      if (!cands.length) continue;
      let deep = cands[cands.length - 1];
      for (const el of cands) if (deep.contains(el) && el !== deep) deep = el;
      return deep.parentElement || deep;
    }
    return null;
  }
  // 从行动条里抠出「当前真正在做的动作」：名字 + 实际秒/次
  function barInfo() {
    const host = actBarHost();
    if (!host) return null;
    const txt = (host.innerText || '').replace(/\s+/g, ' ');
    const m = txt.match(/(\d+(?:\.\d+)?)\s*秒\s*\/\s*次/);
    const sec = m ? parseFloat(m[1]) : 0;
    let act = null;
    let bestNode = null;
    for (const n of nodes) {
      if (n.area && txt.indexOf(n.area) >= 0 && (!bestNode || n.area.length > bestNode.area.length)) bestNode = n;
    }
    if (bestNode) {
      const n = bestNode;
      act = { name: n.area, base: n.xp, tier: tierNum(n.tier), key: 'g:' + n.skill, sec: n.sec, kind: 'gather' };
    }
    if (!act) {
      let bestNm = null;
      for (const nm of Object.keys(recipes)) {
        if (txt.indexOf(nm) >= 0 && (!bestNm || nm.length > bestNm.length)) bestNm = nm;
      }
      if (bestNm) {
        const r = recipes[bestNm][0];
        act = { name: bestNm, base: r.xp, tier: tierNum(itTier(bestNm)), key: 'c:' + r.profession, sec: r.sec, kind: 'craft' };
      }
    }
    return { host, txt, sec, act };
  }

  /* ================= r9：实测加速 / 药水 · 辅料摊销 / 经验加成 ================= */
  const FQ_ITEMNAME = {"1":"\u666e\u901a\u539f\u6728","2":"\u6866\u6728","3":"\u67ab\u6728","4":"\u67da\u6728","5":"\u7d2b\u6749\u6728","6":"\u9b54\u6cd5\u6728","7":"\u53e4\u6811\u539f\u6728","11":"\u94dc\u77ff\u77f3","12":"\u94c1\u77ff\u77f3","13":"\u9521\u77ff\u77f3","14":"\u94f6\u77ff\u77f3","15":"\u91d1\u77ff\u77f3","16":"\u79d8\u94f6\u77ff\u77f3","17":"\u661f\u9668\u77ff\u77f3","21":"\u68c9\u82b1","22":"\u5c0f\u9ea6","23":"\u9e21\u86cb","24":"\u91ce\u8349","26":"\u4e9a\u9ebb","27":"\u8584\u8377","28":"\u84b2\u516c\u82f1","29":"\u6d46\u679c","31":"\u8695\u8327","32":"\u91ce\u679c","33":"\u8611\u83c7","34":"\u6811\u8102","36":"\u8718\u86db\u4e1d","37":"\u7075\u829d","38":"\u8702\u871c","39":"\u677e\u679c","41":"\u6708\u5149\u4e9a\u9ebb","42":"\u9ad8\u5c71\u8349\u836f","43":"\u7fbd\u6bdb","44":"\u98ce\u6676\u77f3","46":"\u661f\u5149\u8695\u8327","47":"\u6708\u5149\u82b1","48":"\u7cbe\u7075\u8349","49":"\u5e7b\u5f69\u8776\u7fc5","51":"\u53e4\u795e\u4e1d","52":"\u53e4\u6811\u679c\u5b9e","53":"\u6df7\u6c8c\u5b62\u5b50","54":"\u9f99\u9cde\u82d4","56":"\u5c0f\u9cab\u9c7c","57":"\u6eaa\u867e","58":"\u6cb3\u868c","60":"\u9ca4\u9c7c","61":"\u8349\u9c7c","62":"\u6ce5\u9cc5","63":"\u87ba\u86f3","65":"\u9c88\u9c7c","66":"\u94f6\u9c7c","67":"\u6e56\u867e","68":"\u7530\u87ba","70":"\u9cdc\u9c7c","71":"\u9cb6\u9c7c","72":"\u9ec4\u9cdd","73":"\u6cb3\u87f9","75":"\u9c9f\u9c7c","76":"\u6d77\u9c88","77":"\u6587\u86e4","78":"\u8df3\u8df3\u9c7c","80":"\u91d1\u67aa\u9c7c","81":"\u9f99\u867e","82":"\u6247\u8d1d","83":"\u58a8\u9c7c","85":"\u84dd\u9ccd\u91d1\u67aa\u9c7c","86":"\u73cd\u73e0\u8d1d","87":"\u6d77\u9f99","88":"\u6df1\u6d77\u7ae0\u9c7c","90":"\u5154\u76ae","91":"\u72fc\u76ae","92":"\u864e\u76ae","93":"\u718a\u76ae","94":"\u96bc\u76ae","95":"\u5e7b\u9e7f\u76ae","96":"\u9f99\u9cde\u76ae","107":"\u6765\u8def\u4e0d\u660e\u7684\u5b9d\u77f3","108":"\u534a\u7194\u7684\u519b\u5fbd","109":"\u8fd8\u5e26\u4f59\u6e29\u7684\u5c16\u7259","110":"\u6563\u53d1\u5fae\u5149\u7684\u6c34\u6676","111":"\u672a\u7184\u7684\u788e\u5149","112":"\u672a\u51b7\u7684\u65a9\u75d5","113":"\u85e4\u7edc\u6b8b\u73af","114":"\u77ff\u8109\u788e\u6838","115":"\u5e74\u8f6e\u65ad\u7247","118":"\u9000\u6f6e\u9057\u9cde","119":"\u65e0\u5bf9\u69ab\u82af","120":"\u4e0d\u7184\u7089\u82af","121":"\u7275\u68a6\u7ebf\u5934","122":"\u521d\u5473\u7126\u6676","123":"\u60ac\u74f6\u4e4b\u6ef4","124":"\u672a\u7adf\u7075\u5370","125":"\u54e5\u5e03\u6797\u7684\u5e78\u8fd0\u94b1","126":"\u51dd\u96fe\u4e4b\u773c","127":"\u672a\u846c\u4e4b\u9aa8","128":"\u864e\u738b\u65ad\u722a","129":"\u5ca9\u5fc3\u56de\u58f0","130":"\u6b8b\u7f3a\u7684\u5492\u9875","131":"\u98ce\u5de2\u7fce\u7fbd","132":"\u51dd\u7130\u77ff\u5fc3","133":"\u9519\u4f4d\u82b1\u79cd","134":"\u6f6e\u58f0\u5723\u5370","135":"\u6b8b\u9f99\u9006\u9cde","136":"\u5760\u661f\u4f59\u70ec","137":"\u88c2\u9699\u6b8b\u54cd","138":"\u738b\u5ea7\u788e\u5195","140":"\u8109\u5fc3\u6676","141":"\u6e0a\u6838\u6676","142":"\u5e74\u8f6e\u7425\u73c0","143":"\u6839\u8109\u4e4b\u9b42","144":"\u661f\u5b62\u56e2","145":"\u4e16\u754c\u82bd","146":"\u6df1\u6d77\u73e0\u6bcd","147":"\u6e0a\u6f6e\u4e4b\u6cea","801":"\u9f99\u810a\u5821\u5792\u94a5\u5319\u788e\u7247","802":"\u8fdc\u5f81\u661f\u5c18","803":"\u94f8\u661f\u7532\u7247","804":"\u97e7\u661f\u76ae\u886c","805":"\u661f\u7eb9\u7ec7\u7247","806":"\u5b8c\u6574\u661f\u6838\u788e\u7247","807":"\u9f99\u810a\u7532\u6838","808":"\u8ffd\u730e\u7cbe\u534e","809":"\u5723\u5951\u6b8b\u7247","810":"\u5760\u661f\u94f8\u9020\u6240\u94a5\u5319\u788e\u7247","10001":"\u666e\u901a\u6728\u68cd","10002":"\u6866\u6728\u68cd","10003":"\u67ab\u6728\u68cd","10004":"\u67da\u6728\u68cd","10005":"\u7d2b\u6749\u6728\u68cd","10006":"\u9b54\u6cd5\u6728\u68cd","10007":"\u53e4\u6811\u6728\u68cd","10008":"\u666e\u901a\u6728\u677f","10009":"\u6866\u6728\u677f","10010":"\u67ab\u6728\u677f","10011":"\u67da\u6728\u677f","10012":"\u7d2b\u6749\u6728\u677f","10013":"\u9b54\u6cd5\u6728\u677f","10014":"\u53e4\u6811\u6728\u677f","10015":"\u94dc\u952d","10016":"\u94c1\u952d","10017":"\u9521\u952d","10018":"\u94f6\u952d","10019":"\u91d1\u952d","10020":"\u79d8\u94f6\u952d","10021":"\u661f\u9668\u952d","10022":"\u68c9\u7ebf","10023":"\u4e9a\u9ebb\u7ebf","10024":"\u8695\u4e1d","10025":"\u86db\u7f51\u7ebf","10026":"\u6708\u5149\u7ebf","10027":"\u661f\u4e1d","10028":"\u53e4\u795e\u7ebf","10029":"\u68c9\u5e03","10030":"\u4e9a\u9ebb\u5e03","10031":"\u4e1d\u7ef8","10032":"\u86db\u7f51\u5e03","10033":"\u6708\u5149\u5e03","10034":"\u661f\u5149\u7ef8","10035":"\u53e4\u795e\u5e03","10036":"\u6728\u65a7","10037":"\u94dc\u65a7","10038":"\u94c1\u65a7","10039":"\u7cbe\u94a2\u65a7","10040":"\u91d1\u65a7","10041":"\u79d8\u94f6\u65a7","10042":"\u661f\u9668\u65a7","10043":"\u6728\u9550","10044":"\u94dc\u9550","10045":"\u94c1\u9550","10046":"\u7cbe\u94a2\u9550","10047":"\u91d1\u9550","10048":"\u79d8\u94f6\u9550","10049":"\u661f\u9668\u9550","10050":"\u6728\u5236\u9c7c\u7aff","10051":"\u94dc\u5236\u9c7c\u7aff","10052":"\u7cbe\u5de7\u9c7c\u7aff","10053":"\u590d\u5408\u9c7c\u7aff","10054":"\u6708\u5149\u9c7c\u7aff","10055":"\u661f\u5149\u9c7c\u7aff","10056":"\u795e\u672f\u9c7c\u7aff","10057":"\u6728\u5236\u9570\u5200","10058":"\u94dc\u9570\u5200","10059":"\u94c1\u9570\u5200","10060":"\u94f6\u9570\u5200","10061":"\u91d1\u9570\u5200","10062":"\u79d8\u94f6\u9570\u5200","10063":"\u661f\u9668\u9570\u5200","10078":"\u94dc\u5de8\u5251","10079":"\u94c1\u5de8\u5251","10080":"\u9521\u5de8\u5251","10081":"\u94f6\u5de8\u5251","10082":"\u91d1\u5de8\u5251","10083":"\u79d8\u94f6\u5de8\u5251","10084":"\u661f\u9668\u5de8\u5251","10085":"\u94dc\u5de8\u9524","10086":"\u94c1\u5de8\u9524","10087":"\u9521\u5de8\u9524","10088":"\u94f6\u5de8\u9524","10089":"\u91d1\u5de8\u9524","10090":"\u79d8\u94f6\u5de8\u9524","10091":"\u661f\u9668\u5de8\u9524","10092":"\u94dc\u5de8\u65a7","10093":"\u94c1\u5de8\u65a7","10094":"\u9521\u5de8\u65a7","10095":"\u94f6\u5de8\u65a7","10096":"\u91d1\u5de8\u65a7","10097":"\u79d8\u94f6\u5de8\u65a7","10098":"\u661f\u9668\u5de8\u65a7","10099":"\u94dc\u6218\u5251","10100":"\u94c1\u6218\u5251","10101":"\u9521\u6218\u5251","10102":"\u94f6\u6218\u5251","10103":"\u91d1\u6218\u5251","10104":"\u79d8\u94f6\u6218\u5251","10105":"\u661f\u9668\u6218\u5251","10106":"\u94dc\u6218\u9524","10107":"\u94c1\u6218\u9524","10108":"\u9521\u6218\u9524","10109":"\u94f6\u6218\u9524","10110":"\u91d1\u6218\u9524","10111":"\u79d8\u94f6\u6218\u9524","10112":"\u661f\u9668\u6218\u9524","10113":"\u94dc\u6218\u65a7","10114":"\u94c1\u6218\u65a7","10115":"\u9521\u6218\u65a7","10116":"\u94f6\u6218\u65a7","10117":"\u91d1\u6218\u65a7","10118":"\u79d8\u94f6\u6218\u65a7","10119":"\u661f\u9668\u6218\u65a7","10120":"\u666e\u901a\u6728\u5f13","10121":"\u6866\u6728\u5f13","10122":"\u67ab\u6728\u5f13","10123":"\u67da\u6728\u5f13","10124":"\u7d2b\u6749\u6728\u5f13","10125":"\u9b54\u6cd5\u6728\u5f13","10126":"\u53e4\u6811\u6728\u5f13","10127":"\u666e\u901a\u6728\u5f29","10128":"\u6866\u6728\u5f29","10129":"\u67ab\u6728\u5f29","10130":"\u67da\u6728\u5f29","10131":"\u7d2b\u6749\u6728\u5f29","10132":"\u9b54\u6cd5\u6728\u5f29","10133":"\u53e4\u6811\u6728\u5f29","10134":"\u94dc\u5315\u9996","10135":"\u94c1\u5315\u9996","10136":"\u9521\u5315\u9996","10137":"\u94f6\u5315\u9996","10138":"\u91d1\u5315\u9996","10139":"\u79d8\u94f6\u5315\u9996","10140":"\u661f\u9668\u5315\u9996","10141":"\u666e\u901a\u6728\u6cd5\u6756","10142":"\u6866\u6728\u6cd5\u6756","10143":"\u67ab\u6728\u6cd5\u6756","10144":"\u67da\u6728\u6cd5\u6756","10145":"\u7d2b\u6749\u6728\u6cd5\u6756","10146":"\u9b54\u6cd5\u6728\u6cd5\u6756","10147":"\u53e4\u6811\u6728\u6cd5\u6756","10148":"\u666e\u901a\u6728\u9b54\u6756","10149":"\u6866\u6728\u9b54\u6756","10150":"\u67ab\u6728\u9b54\u6756","10151":"\u67da\u6728\u9b54\u6756","10152":"\u7d2b\u6749\u6728\u9b54\u6756","10153":"\u9b54\u6cd5\u6728\u9b54\u6756","10154":"\u53e4\u6811\u6728\u9b54\u6756","10155":"\u94dc\u76fe","10156":"\u94c1\u76fe","10157":"\u9521\u76fe","10158":"\u94f6\u76fe","10159":"\u91d1\u76fe","10160":"\u79d8\u94f6\u76fe","10161":"\u661f\u9668\u76fe","10162":"\u68c9\u5e03\u9b54\u5178","10163":"\u4e9a\u9ebb\u5e03\u9b54\u5178","10164":"\u4e1d\u7ef8\u9b54\u5178","10165":"\u86db\u7f51\u5e03\u9b54\u5178","10166":"\u6708\u5149\u5e03\u9b54\u5178","10167":"\u661f\u5149\u7ef8\u9b54\u5178","10168":"\u53e4\u795e\u5e03\u9b54\u5178","10169":"\u94dc\u5934\u76d4","10170":"\u94c1\u5934\u76d4","10171":"\u9521\u5934\u76d4","10172":"\u94f6\u5934\u76d4","10173":"\u91d1\u5934\u76d4","10174":"\u79d8\u94f6\u5934\u76d4","10175":"\u661f\u9668\u5934\u76d4","10176":"\u94dc\u6218\u9774","10177":"\u94c1\u6218\u9774","10178":"\u9521\u6218\u9774","10179":"\u94f6\u6218\u9774","10180":"\u91d1\u6218\u9774","10181":"\u79d8\u94f6\u6218\u9774","10182":"\u661f\u9668\u6218\u9774","10183":"\u94dc\u80f8\u7532","10184":"\u94c1\u80f8\u7532","10185":"\u9521\u80f8\u7532","10186":"\u94f6\u80f8\u7532","10187":"\u91d1\u80f8\u7532","10188":"\u79d8\u94f6\u80f8\u7532","10189":"\u661f\u9668\u80f8\u7532","10190":"\u94dc\u62a4\u624b","10191":"\u94c1\u62a4\u624b","10192":"\u9521\u62a4\u624b","10193":"\u94f6\u62a4\u624b","10194":"\u91d1\u62a4\u624b","10195":"\u79d8\u94f6\u62a4\u624b","10196":"\u661f\u9668\u62a4\u624b","10197":"\u94dc\u62a4\u817f","10198":"\u94c1\u62a4\u817f","10199":"\u9521\u62a4\u817f","10200":"\u94f6\u62a4\u817f","10201":"\u91d1\u62a4\u817f","10202":"\u79d8\u94f6\u62a4\u817f","10203":"\u661f\u9668\u62a4\u817f","10204":"\u5154\u76ae\u76ae\u5e3d","10205":"\u72fc\u76ae\u76ae\u5e3d","10206":"\u864e\u76ae\u76ae\u5e3d","10207":"\u718a\u76ae\u76ae\u5e3d","10208":"\u96bc\u76ae\u76ae\u5e3d","10209":"\u5e7b\u9e7f\u76ae\u76ae\u5e3d","10210":"\u9f99\u9cde\u76ae\u76ae\u5e3d","10211":"\u5154\u76ae\u76ae\u9774","10212":"\u72fc\u76ae\u76ae\u9774","10213":"\u864e\u76ae\u76ae\u9774","10214":"\u718a\u76ae\u76ae\u9774","10215":"\u96bc\u76ae\u76ae\u9774","10216":"\u5e7b\u9e7f\u76ae\u76ae\u9774","10217":"\u9f99\u9cde\u76ae\u76ae\u9774","10218":"\u5154\u76ae\u76ae\u7532\u8863","10219":"\u72fc\u76ae\u76ae\u7532\u8863","10220":"\u864e\u76ae\u76ae\u7532\u8863","10221":"\u718a\u76ae\u76ae\u7532\u8863","10222":"\u96bc\u76ae\u76ae\u7532\u8863","10223":"\u5e7b\u9e7f\u76ae\u76ae\u7532\u8863","10224":"\u9f99\u9cde\u76ae\u76ae\u7532\u8863","10225":"\u5154\u76ae\u62a4\u8155","10226":"\u72fc\u76ae\u62a4\u8155","10227":"\u864e\u76ae\u62a4\u8155","10228":"\u718a\u76ae\u62a4\u8155","10229":"\u96bc\u76ae\u62a4\u8155","10230":"\u5e7b\u9e7f\u76ae\u62a4\u8155","10231":"\u9f99\u9cde\u76ae\u62a4\u8155","10232":"\u5154\u76ae\u76ae\u7532\u88e4","10233":"\u72fc\u76ae\u76ae\u7532\u88e4","10234":"\u864e\u76ae\u76ae\u7532\u88e4","10235":"\u718a\u76ae\u76ae\u7532\u88e4","10236":"\u96bc\u76ae\u76ae\u7532\u88e4","10237":"\u5e7b\u9e7f\u76ae\u76ae\u7532\u88e4","10238":"\u9f99\u9cde\u76ae\u76ae\u7532\u88e4","10239":"\u68c9\u5e03\u6cd5\u5e3d","10240":"\u4e9a\u9ebb\u5e03\u6cd5\u5e3d","10241":"\u4e1d\u7ef8\u6cd5\u5e3d","10242":"\u86db\u7f51\u5e03\u6cd5\u5e3d","10243":"\u6708\u5149\u5e03\u6cd5\u5e3d","10244":"\u661f\u5149\u7ef8\u6cd5\u5e3d","10245":"\u53e4\u795e\u5e03\u6cd5\u5e3d","10246":"\u68c9\u5e03\u5e03\u978b","10247":"\u4e9a\u9ebb\u5e03\u5e03\u978b","10248":"\u4e1d\u7ef8\u5e03\u978b","10249":"\u86db\u7f51\u5e03\u5e03\u978b","10250":"\u6708\u5149\u5e03\u5e03\u978b","10251":"\u661f\u5149\u7ef8\u5e03\u978b","10252":"\u53e4\u795e\u5e03\u5e03\u978b","10253":"\u68c9\u5e03\u957f\u888d","10254":"\u4e9a\u9ebb\u5e03\u957f\u888d","10255":"\u4e1d\u7ef8\u957f\u888d","10256":"\u86db\u7f51\u5e03\u957f\u888d","10257":"\u6708\u5149\u5e03\u957f\u888d","10258":"\u661f\u5149\u7ef8\u957f\u888d","10259":"\u53e4\u795e\u5e03\u957f\u888d","10260":"\u68c9\u5e03\u62a4\u8155","10261":"\u4e9a\u9ebb\u5e03\u62a4\u8155","10262":"\u4e1d\u7ef8\u62a4\u8155","10263":"\u86db\u7f51\u5e03\u62a4\u8155","10264":"\u6708\u5149\u5e03\u62a4\u8155","10265":"\u661f\u5149\u7ef8\u62a4\u8155","10266":"\u53e4\u795e\u5e03\u62a4\u8155","10267":"\u68c9\u5e03\u88d9\u6446","10268":"\u4e9a\u9ebb\u5e03\u88d9\u6446","10269":"\u4e1d\u7ef8\u88d9\u6446","10270":"\u86db\u7f51\u5e03\u88d9\u6446","10271":"\u6708\u5149\u5e03\u88d9\u6446","10272":"\u661f\u5149\u7ef8\u88d9\u6446","10273":"\u53e4\u795e\u5e03\u88d9\u6446","10365":"\u65b0\u624b\u5de8\u5251","10366":"\u65b0\u624b\u5f13","10367":"\u65b0\u624b\u6cd5\u6756","10368":"\u65b0\u624b\u5de8\u9524","10369":"\u65b0\u624b\u5de8\u65a7","10370":"\u65b0\u624b\u6218\u5251","10371":"\u65b0\u624b\u6218\u9524","10372":"\u65b0\u624b\u6218\u65a7","10373":"\u65b0\u624b\u76fe\u724c","10374":"\u65b0\u624b\u5f29","10375":"\u65b0\u624b\u5315\u9996","10376":"\u65b0\u624b\u9b54\u6756","10377":"\u65b0\u624b\u9b54\u5178","10400":"\u6728\u51ff","10401":"\u94dc\u51ff","10402":"\u94c1\u51ff","10403":"\u7cbe\u94a2\u51ff","10404":"\u91d1\u51ff","10405":"\u79d8\u94f6\u51ff","10406":"\u661f\u9668\u51ff","10407":"\u6728\u9524","10408":"\u94dc\u9524","10409":"\u94c1\u9524","10410":"\u7cbe\u94a2\u9524","10411":"\u91d1\u9524","10412":"\u79d8\u94f6\u9524","10413":"\u661f\u9668\u9524","10414":"\u6728\u67c4\u526a\u5200","10415":"\u94dc\u526a\u5200","10416":"\u94c1\u526a\u5200","10417":"\u7cbe\u94a2\u526a\u5200","10418":"\u91d1\u526a\u5200","10419":"\u79d8\u94f6\u526a\u5200","10420":"\u661f\u9668\u526a\u5200","10421":"\u6728\u9505\u94f2","10422":"\u94dc\u9505\u94f2","10423":"\u94c1\u9505\u94f2","10424":"\u7cbe\u94a2\u9505\u94f2","10425":"\u91d1\u9505\u94f2","10426":"\u79d8\u94f6\u9505\u94f2","10427":"\u661f\u9668\u9505\u94f2","10430":"\u661f\u8fb0\u65a7","10431":"\u661f\u8fb0\u9550","10432":"\u661f\u8fb0\u9c7c\u7aff","10433":"\u661f\u8fb0\u9570\u5200","10434":"\u661f\u8fb0\u51ff","10435":"\u661f\u8fb0\u9524","10436":"\u661f\u8fb0\u526a\u5200","10437":"\u661f\u8fb0\u9505\u94f2","10438":"\u661f\u8fb0\u5769\u57da\u94b3","10439":"\u661f\u8fb0\u5f3a\u5316\u9524","20001":"\u521d\u7ea7\u9cab\u9c7c\u70e4\u9c7c","20002":"\u9ca4\u9c7c\u70e4\u9c7c","20003":"\u5f3a\u6548\u6e56\u867e\u70e4\u9c7c","20004":"\u9ad8\u7ea7\u9cb6\u9c7c\u70e4\u9c7c","20005":"\u7279\u7ea7\u9ec4\u9cdd\u70e4\u9c7c","20006":"\u5927\u5e08\u6d77\u9c88\u70e4\u9c7c","20007":"\u4f20\u8bf4\u91d1\u67aa\u9c7c\u70e4\u9c7c","20008":"\u65b0\u624b\u867e\u523a\u8eab","20009":"\u65b0\u624b\u868c\u7fb9","20011":"\u521d\u7ea7\u867e\u523a\u8eab","20012":"\u8349\u9c7c\u523a\u8eab","20013":"\u5f3a\u6548\u9c88\u9c7c\u523a\u8eab","20014":"\u9ad8\u7ea7\u9cb6\u9c7c\u523a\u8eab","20015":"\u7279\u7ea7\u6cb3\u87f9\u523a\u8eab","20016":"\u5927\u5e08\u6587\u86e4\u523a\u8eab","20017":"\u4f20\u8bf4\u9f99\u867e\u523a\u8eab","20021":"\u521d\u7ea7\u868c\u4e38","20022":"\u6ce5\u9cc5\u4e38","20023":"\u5f3a\u6548\u94f6\u9c7c\u4e38","20024":"\u9ad8\u7ea7\u9cdc\u9c7c\u4e38","20025":"\u7279\u7ea7\u9c9f\u9c7c\u4e38","20026":"\u5927\u5e08\u8df3\u8df3\u9c7c\u4e38","20027":"\u4f20\u8bf4\u6247\u8d1d\u4e38","20031":"\u521d\u7ea7\u868c\u7fb9","20032":"\u6ce5\u9cc5\u7fb9","20033":"\u5f3a\u6548\u94f6\u9c7c\u7fb9","20034":"\u9ad8\u7ea7\u9cdc\u9c7c\u7fb9","20035":"\u7279\u7ea7\u9c9f\u9c7c\u7fb9","20036":"\u5927\u5e08\u8df3\u8df3\u9c7c\u7fb9","20037":"\u4f20\u8bf4\u6247\u8d1d\u7fb9","21001":"\u521d\u7ea7\u6781\u901f\u9999\u714e","21002":"\u6781\u901f\u9999\u714e","21003":"\u5f3a\u6548\u6781\u901f\u9999\u714e","21004":"\u9ad8\u7ea7\u6781\u901f\u9999\u714e","21005":"\u7279\u7ea7\u6781\u901f\u9999\u714e","21006":"\u5927\u5e08\u6781\u901f\u9999\u714e","21007":"\u4f20\u8bf4\u6781\u901f\u9999\u714e","21008":"\u521d\u7ea7\u66b4\u51fb\u9999\u714e","21009":"\u66b4\u51fb\u9999\u714e","21010":"\u5f3a\u6548\u66b4\u51fb\u9999\u714e","21011":"\u9ad8\u7ea7\u66b4\u51fb\u9999\u714e","21012":"\u7279\u7ea7\u66b4\u51fb\u9999\u714e","21013":"\u5927\u5e08\u66b4\u51fb\u9999\u714e","21014":"\u4f20\u8bf4\u66b4\u51fb\u9999\u714e","21015":"\u521d\u7ea7\u7cbe\u51c6\u9999\u714e","21016":"\u7cbe\u51c6\u9999\u714e","21017":"\u5f3a\u6548\u7cbe\u51c6\u9999\u714e","21018":"\u9ad8\u7ea7\u7cbe\u51c6\u9999\u714e","21019":"\u7279\u7ea7\u7cbe\u51c6\u9999\u714e","21020":"\u5927\u5e08\u7cbe\u51c6\u9999\u714e","21021":"\u4f20\u8bf4\u7cbe\u51c6\u9999\u714e","21036":"\u521d\u7ea7\u62a4\u7532\u7099\u70e4","21037":"\u62a4\u7532\u7099\u70e4","21038":"\u5f3a\u6548\u62a4\u7532\u7099\u70e4","21039":"\u9ad8\u7ea7\u62a4\u7532\u7099\u70e4","21040":"\u7279\u7ea7\u62a4\u7532\u7099\u70e4","21041":"\u5927\u5e08\u62a4\u7532\u7099\u70e4","21042":"\u4f20\u8bf4\u62a4\u7532\u7099\u70e4","21043":"\u521d\u7ea7\u62b5\u6297\u7099\u70e4","21044":"\u62b5\u6297\u7099\u70e4","21045":"\u5f3a\u6548\u62b5\u6297\u7099\u70e4","21046":"\u9ad8\u7ea7\u62b5\u6297\u7099\u70e4","21047":"\u7279\u7ea7\u62b5\u6297\u7099\u70e4","21048":"\u5927\u5e08\u62b5\u6297\u7099\u70e4","21049":"\u4f20\u8bf4\u62b5\u6297\u7099\u70e4","21050":"\u521d\u7ea7\u95ea\u907f\u7099\u70e4","21051":"\u95ea\u907f\u7099\u70e4","21052":"\u5f3a\u6548\u95ea\u907f\u7099\u70e4","21053":"\u9ad8\u7ea7\u95ea\u907f\u7099\u70e4","21054":"\u7279\u7ea7\u95ea\u907f\u7099\u70e4","21055":"\u5927\u5e08\u95ea\u907f\u7099\u70e4","21056":"\u4f20\u8bf4\u95ea\u907f\u7099\u70e4","21057":"\u521d\u7ea7\u5f3a\u80fd\u9999\u714e","21058":"\u5f3a\u80fd\u9999\u714e","21059":"\u5f3a\u6548\u5f3a\u80fd\u9999\u714e","21060":"\u9ad8\u7ea7\u5f3a\u80fd\u9999\u714e","21061":"\u7279\u7ea7\u5f3a\u80fd\u9999\u714e","21062":"\u5927\u5e08\u5f3a\u80fd\u9999\u714e","21063":"\u4f20\u8bf4\u5f3a\u80fd\u9999\u714e","21064":"\u521d\u7ea7\u751f\u547d\u7099\u70e4","21065":"\u751f\u547d\u7099\u70e4","21066":"\u5f3a\u6548\u751f\u547d\u7099\u70e4","21067":"\u9ad8\u7ea7\u751f\u547d\u7099\u70e4","21068":"\u7279\u7ea7\u751f\u547d\u7099\u70e4","21069":"\u5927\u5e08\u751f\u547d\u7099\u70e4","21070":"\u4f20\u8bf4\u751f\u547d\u7099\u70e4","21071":"\u6728\u5769\u57da\u94b3","21072":"\u94dc\u5769\u57da\u94b3","21073":"\u94c1\u5769\u57da\u94b3","21074":"\u7cbe\u94a2\u5769\u57da\u94b3","21075":"\u91d1\u5769\u57da\u94b3","21076":"\u79d8\u94f6\u5769\u57da\u94b3","21077":"\u661f\u9668\u5769\u57da\u94b3","21081":"\u7b80\u6613\u5f3a\u5316\u9524","21082":"\u5f3a\u5316\u9524","21083":"\u7cbe\u5236\u5f3a\u5316\u9524","21084":"\u9ad8\u7ea7\u5f3a\u5316\u9524","21085":"\u5927\u5e08\u5f3a\u5316\u9524","21086":"\u4f20\u5947\u5f3a\u5316\u9524","21087":"\u795e\u8bdd\u5f3a\u5316\u9524","21088":"\u521d\u7ea7\u5e78\u8fd0\u6e05\u84b8","21089":"\u5e78\u8fd0\u6e05\u84b8","21090":"\u5f3a\u6548\u5e78\u8fd0\u6e05\u84b8","21091":"\u9ad8\u7ea7\u5e78\u8fd0\u6e05\u84b8","21092":"\u7279\u7ea7\u5e78\u8fd0\u6e05\u84b8","21093":"\u5927\u5e08\u5e78\u8fd0\u6e05\u84b8","21094":"\u4f20\u8bf4\u5e78\u8fd0\u6e05\u84b8","21095":"\u521d\u7ea7\u5386\u7ec3\u6e05\u84b8","21096":"\u5386\u7ec3\u6e05\u84b8","21097":"\u5f3a\u6548\u5386\u7ec3\u6e05\u84b8","21098":"\u9ad8\u7ea7\u5386\u7ec3\u6e05\u84b8","21099":"\u7279\u7ea7\u5386\u7ec3\u6e05\u84b8","21100":"\u5927\u5e08\u5386\u7ec3\u6e05\u84b8","21101":"\u4f20\u8bf4\u5386\u7ec3\u6e05\u84b8","21201":"\u94dc\u6ce8\u7075\u6838","21202":"\u94c1\u6ce8\u7075\u6838","21203":"\u9521\u6ce8\u7075\u6838","21204":"\u94f6\u6ce8\u7075\u6838","21205":"\u91d1\u6ce8\u7075\u6838","21206":"\u79d8\u94f6\u6ce8\u7075\u6838","21207":"\u661f\u9668\u6ce8\u7075\u6838","21208":"\u661f\u8fb0\u6ce8\u7075\u6838","22001":"\u521d\u7ea7\u9c7c\u5e72","22002":"\u9c7c\u5e72","22003":"\u5f3a\u6548\u9c7c\u5e72","22004":"\u9ad8\u7ea7\u9c7c\u5e72","22005":"\u7279\u7ea7\u9c7c\u5e72","22006":"\u5927\u5e08\u9c7c\u5e72","22007":"\u4f20\u8bf4\u9c7c\u5e72","22011":"\u521d\u7ea7\u9c7c\u997c","22012":"\u9c7c\u997c","22013":"\u5f3a\u6548\u9c7c\u997c","22014":"\u9ad8\u7ea7\u9c7c\u997c","22015":"\u7279\u7ea7\u9c7c\u997c","22016":"\u5927\u5e08\u9c7c\u997c","22017":"\u4f20\u8bf4\u9c7c\u997c","22022":"\u9c7c\u9732","22023":"\u5f3a\u6548\u9c7c\u9732","22024":"\u9ad8\u7ea7\u9c7c\u9732","22025":"\u7279\u7ea7\u9c7c\u9732","22026":"\u5927\u5e08\u9c7c\u9732","22027":"\u4f20\u8bf4\u9c7c\u9732","22031":"\u521d\u7ea7\u9c7c\u6cb9","22032":"\u9c7c\u6cb9","22033":"\u5f3a\u6548\u9c7c\u6cb9","22034":"\u9ad8\u7ea7\u9c7c\u6cb9","22035":"\u7279\u7ea7\u9c7c\u6cb9","22036":"\u5927\u5e08\u9c7c\u6cb9","22037":"\u4f20\u8bf4\u9c7c\u6cb9","23001":"\u53a8\u5e08\u5e3d","23002":"\u53a8\u5e08\u56f4\u88d9","23003":"\u53a8\u5e08\u624b\u5957","23004":"\u53a8\u5e08\u957f\u88e4","23005":"\u53a8\u5e08\u6728\u5c50","23006":"\u6e14\u592b\u6597\u7b20","23007":"\u6e14\u592b\u84d1\u8863","23008":"\u6e14\u592b\u624b\u5957","23009":"\u6e14\u592b\u6d89\u6c34\u88e4","23010":"\u6e14\u592b\u8349\u978b","23011":"\u4f10\u6728\u5de5\u5934\u5dfe","23012":"\u4f10\u6728\u5de5\u80cc\u5fc3","23013":"\u4f10\u6728\u5de5\u624b\u5957","23014":"\u4f10\u6728\u5de5\u5de5\u88c5\u88e4","23015":"\u4f10\u6728\u5de5\u6728\u9774","23016":"\u77ff\u5de5\u5e3d","23017":"\u77ff\u5de5\u80cc\u5fc3","23018":"\u77ff\u5de5\u624b\u5957","23019":"\u77ff\u5de5\u62a4\u817f","23020":"\u77ff\u5de5\u9489\u9774","23021":"\u91c7\u96c6\u8349\u5e3d","23022":"\u91c7\u96c6\u7f69\u886b","23023":"\u91c7\u96c6\u624b\u5957","23024":"\u91c7\u96c6\u88d9\u88e4","23025":"\u91c7\u96c6\u8f6f\u9774","23026":"\u5de5\u5320\u4fbf\u5e3d","23027":"\u5de5\u5320\u56f4\u88d9","23028":"\u5de5\u5320\u624b\u5957","23029":"\u5de5\u5320\u5de5\u88c5\u88e4","23030":"\u5de5\u5320\u5305\u5934\u9774","23031":"\u953b\u9020\u5934\u5dfe","23032":"\u953b\u9020\u76ae\u56f4\u88d9","23033":"\u953b\u9020\u624b\u5957","23034":"\u953b\u9020\u76ae\u88e4","23035":"\u953b\u9020\u76ae\u9774","23036":"\u88c1\u7f1d\u9488\u63d2\u5e3d","23037":"\u88c1\u7f1d\u91cf\u4f53\u80cc\u5fc3","23038":"\u88c1\u7f1d\u9876\u9488\u624b\u5957","23039":"\u88c1\u7f1d\u526a\u88c1\u88e4","23040":"\u88c1\u7f1d\u6728\u5e95\u978b","23041":"\u70bc\u91d1\u515c\u5e3d","23042":"\u70bc\u91d1\u957f\u888d","23043":"\u70bc\u91d1\u624b\u5957","23044":"\u70bc\u91d1\u957f\u88e4","23045":"\u70bc\u91d1\u8f6f\u9774","23046":"\u5f3a\u5316\u62a4\u989d","23047":"\u5f3a\u5316\u56f4\u88d9","23048":"\u5f3a\u5316\u624b\u5957","23049":"\u5f3a\u5316\u62a4\u817f","23050":"\u5f3a\u5316\u91cd\u9774","24001":"\u7194\u5fbd\u540a\u5760","24002":"\u6765\u8def\u4e0d\u660e\u7684\u5b9d\u77f3\u6212","24003":"\u4f59\u6e29\u5c16\u7259\u5760","24004":"\u5fae\u5149\u6c34\u6676\u5760","24005":"\u672a\u7184\u788e\u5149\u5723\u5fbd","24006":"\u65a9\u950b\u5fbd\u8bb0","24007":"\u8d77\u6e90\u9879\u94fe","25001":"\u666e\u901a\u7cbe\u82f1\u65d7\u6746","25002":"\u6866\u6728\u7cbe\u82f1\u65d7\u6746","25003":"\u67ab\u6728\u7cbe\u82f1\u65d7\u6746","25004":"\u67da\u6728\u7cbe\u82f1\u65d7\u6746","25005":"\u7d2b\u6749\u7cbe\u82f1\u65d7\u6746","25006":"\u9b54\u6cd5\u7cbe\u82f1\u65d7\u6746","25007":"\u53e4\u6811\u7cbe\u82f1\u65d7\u6746","25011":"\u666e\u901a\u5bc6\u5ea6\u65d7\u6746","25012":"\u6866\u6728\u5bc6\u5ea6\u65d7\u6746","25013":"\u67ab\u6728\u5bc6\u5ea6\u65d7\u6746","25014":"\u67da\u6728\u5bc6\u5ea6\u65d7\u6746","25015":"\u7d2b\u6749\u5bc6\u5ea6\u65d7\u6746","25016":"\u9b54\u6cd5\u5bc6\u5ea6\u65d7\u6746","25017":"\u53e4\u6811\u5bc6\u5ea6\u65d7\u6746","25021":"\u666e\u901a\u75be\u730e\u65d7\u6746","25022":"\u6866\u6728\u75be\u730e\u65d7\u6746","25023":"\u67ab\u6728\u75be\u730e\u65d7\u6746","25024":"\u67da\u6728\u75be\u730e\u65d7\u6746","25025":"\u7d2b\u6749\u75be\u730e\u65d7\u6746","25026":"\u9b54\u6cd5\u75be\u730e\u65d7\u6746","25027":"\u53e4\u6811\u75be\u730e\u65d7\u6746","25101":"\u68c9\u5e03\u63a0\u73cd\u65d7\u9762","25102":"\u4e9a\u9ebb\u63a0\u73cd\u65d7\u9762","25103":"\u4e1d\u7ef8\u63a0\u73cd\u65d7\u9762","25104":"\u86db\u7f51\u63a0\u73cd\u65d7\u9762","25105":"\u6708\u5149\u63a0\u73cd\u65d7\u9762","25106":"\u661f\u5149\u63a0\u73cd\u65d7\u9762","25107":"\u53e4\u795e\u63a0\u73cd\u65d7\u9762","25111":"\u68c9\u5e03\u8d27\u6b96\u65d7\u9762","25112":"\u4e9a\u9ebb\u8d27\u6b96\u65d7\u9762","25113":"\u4e1d\u7ef8\u8d27\u6b96\u65d7\u9762","25114":"\u86db\u7f51\u8d27\u6b96\u65d7\u9762","25115":"\u6708\u5149\u8d27\u6b96\u65d7\u9762","25116":"\u661f\u5149\u8d27\u6b96\u65d7\u9762","25117":"\u53e4\u795e\u8d27\u6b96\u65d7\u9762","25121":"\u68c9\u5e03\u4e13\u7814\u65d7\u9762","25122":"\u4e9a\u9ebb\u4e13\u7814\u65d7\u9762","25123":"\u4e1d\u7ef8\u4e13\u7814\u65d7\u9762","25124":"\u86db\u7f51\u4e13\u7814\u65d7\u9762","25125":"\u6708\u5149\u4e13\u7814\u65d7\u9762","25126":"\u661f\u5149\u4e13\u7814\u65d7\u9762","25127":"\u53e4\u795e\u4e13\u7814\u65d7\u9762","27000":"\u661f\u94f8\u677f\u7532\u62a4\u624b","27001":"\u661f\u94f8\u677f\u7532\u6218\u9774","27002":"\u661f\u8f68\u76ae\u7532\u62a4\u624b","27003":"\u661f\u8f68\u76ae\u7532\u6218\u9774","27004":"\u661f\u8f89\u6cd5\u624b","27005":"\u661f\u8f89\u6cd5\u9774","27006":"\u72c2\u950b\u5934\u76d4","27007":"\u72c2\u950b\u80f8\u7532","27008":"\u72c2\u950b\u817f\u7532","27009":"\u72c2\u950b\u5de8\u5251","27010":"\u72c2\u950b\u5de8\u9524","27011":"\u72c2\u950b\u5de8\u65a7","27012":"\u5821\u5792\u5934\u76d4","27013":"\u5821\u5792\u80f8\u7532","27014":"\u5821\u5792\u817f\u7532","27015":"\u5821\u5792\u6218\u5251","27016":"\u5821\u5792\u6218\u9524","27017":"\u5821\u5792\u6218\u65a7","27018":"\u5821\u5792\u58c1\u76fe","27019":"\u6697\u5f71\u9762\u7f69","27020":"\u6697\u5f71\u8f6f\u7532","27021":"\u6697\u5f71\u817f\u7532","27022":"\u6697\u5f71\u5315\u9996","27023":"\u8fdc\u5f81\u730e\u76d4","27024":"\u8fdc\u5f81\u730e\u8863","27025":"\u8fdc\u5f81\u817f\u7532","27026":"\u8fdc\u5f81\u957f\u5f13","27027":"\u8fdc\u5f81\u5f29","27028":"\u711a\u754c\u51a0\u5195","27029":"\u711a\u754c\u6cd5\u888d","27030":"\u711a\u754c\u957f\u88e4","27031":"\u711a\u754c\u9b54\u6756","27032":"\u711a\u754c\u9b54\u5178","27033":"\u6781\u5bd2\u51a0\u5195","27034":"\u6781\u5bd2\u6cd5\u888d","27035":"\u6781\u5bd2\u957f\u88e4","27036":"\u6781\u5bd2\u9b54\u6756","27037":"\u6781\u5bd2\u9b54\u5178","27038":"\u5723\u5149\u51a0\u5195","27039":"\u5723\u5149\u6cd5\u888d","27040":"\u5723\u5149\u957f\u88e4","27041":"\u5723\u5149\u6cd5\u6756","27042":"\u72c2\u950b\u5de8\u5251","27043":"\u72c2\u950b\u5de8\u9524","27044":"\u72c2\u950b\u5de8\u65a7","27045":"\u5821\u5792\u6218\u5251","27046":"\u5821\u5792\u6218\u9524","27047":"\u5821\u5792\u6218\u65a7","27048":"\u5821\u5792\u58c1\u76fe","27049":"\u6697\u5f71\u5315\u9996","27050":"\u8fdc\u5f81\u957f\u5f13","27051":"\u8fdc\u5f81\u5f29","27052":"\u711a\u754c\u9b54\u6756","27053":"\u711a\u754c\u9b54\u5178","27054":"\u6781\u5bd2\u9b54\u6756","27055":"\u6781\u5bd2\u9b54\u5178","27056":"\u5723\u5149\u6cd5\u6756","60001":"\u9f99\u810a\u5821\u5792\u94a5\u5319","60002":"\u5760\u661f\u94f8\u9020\u6240\u94a5\u5319","60003":"\u9f99\u810a\u5821\u5792\u666e\u901a\u5b9d\u7bb1","60004":"\u9f99\u810a\u5821\u5792\u7cbe\u82f1\u5b9d\u7bb1","60005":"\u5760\u661f\u94f8\u9020\u6240\u666e\u901a\u5b9d\u7bb1","60006":"\u5760\u661f\u94f8\u9020\u6240\u7cbe\u82f1\u5b9d\u7bb1","60011":"\u661f\u94f8\u677f\u7532\u80a9\u7532","60012":"\u661f\u8f68\u76ae\u7532\u80a9\u7532","60013":"\u661f\u8f89\u5e03\u7532\u80a9\u9970","60014":"\u9f99\u810a\u5821\u5792\u80a9\u7532","60015":"\u7834\u9635\u72c2\u950b\u80a9\u7532","60016":"\u6697\u5951\u8ffd\u9b42\u80a9\u7532","60017":"\u661f\u8f68\u8ffd\u730e\u80a9\u7532","60018":"\u971c\u536b\u56de\u54cd\u80a9\u9970","60019":"\u711a\u661f\u63a5\u7eed\u80a9\u9970","60020":"\u5723\u5951\u4f59\u8f89\u80a9\u9970","61001":"\u652f\u62a4\u6881","61002":"\u6954\u94c1","61003":"\u6e14\u7f51","61004":"\u9c7c\u80a5","61005":"\u6dec\u70bc\u7cbe\u534e","61006":"\u9ad8\u9636\u6dec\u70bc\u7cbe\u534e","61009":"\u6728\u70ad","890001":"\u8584\u9cde\u6212\u6307","890002":"\u53e0\u9cde\u6212\u6307","890003":"\u7384\u9cde\u6212\u6307","890004":"\u86df\u9cde\u6212\u6307","890005":"\u9f99\u9cde\u6212\u6307","900001":"\u6280\u80fd\u4e66\uff1a\u76fe\u724c\u91cd\u51fb","900002":"\u6280\u80fd\u4e66\uff1a\u6218\u543c\u6311\u8845","900003":"\u6280\u80fd\u4e66\uff1a\u8346\u68d8\u6012\u706b","900004":"\u6280\u80fd\u4e66\uff1a\u788e\u7532\u6012\u543c","900005":"\u6280\u80fd\u4e66\uff1a\u9707\u5730\u51b2\u51fb","900006":"\u6280\u80fd\u4e66\uff1a\u76fe\u51fb\u9707\u6151","900007":"\u6280\u80fd\u4e66\uff1a\u94c1\u58c1\u9632\u5fa1","900008":"\u6280\u80fd\u4e66\uff1a\u5a01\u538b\u6253\u51fb","900009":"\u6280\u80fd\u4e66\uff1a\u7edd\u5730\u575a\u5b88","900010":"\u6280\u80fd\u4e66\uff1a\u4e0d\u5c48\u4e4b\u5fd7","900011":"\u6280\u80fd\u4e66\uff1a\u55dc\u8840\u6253\u51fb","900012":"\u6280\u80fd\u4e66\uff1a\u788e\u9aa8\u91cd\u51fb","900013":"\u6280\u80fd\u4e66\uff1a\u6a2a\u626b\u5343\u519b","900014":"\u6280\u80fd\u4e66\uff1a\u6df1\u5ea6\u521b\u4f24","900016":"\u6280\u80fd\u4e66\uff1a\u72c2\u98ce\u65a9\u51fb","900017":"\u6280\u80fd\u4e66\uff1a\u72c2\u6012\u6cb8\u817e","900018":"\u6280\u80fd\u4e66\uff1a\u7ec8\u7ed3\u6253\u51fb","900019":"\u6280\u80fd\u4e66\uff1a\u5de8\u529b\u731b\u51fb","900020":"\u6280\u80fd\u4e66\uff1a\u788e\u7532\u98ce\u66b4","900021":"\u6280\u80fd\u4e66\uff1a\u6218\u795e\u964d\u4e34","900022":"\u6280\u80fd\u4e66\uff1a\u8fde\u5c04","900023":"\u6280\u80fd\u4e66\uff1a\u84c4\u529b\u5c04\u51fb","900024":"\u6280\u80fd\u4e66\uff1a\u5206\u88c2\u7bad\u77e2","900025":"\u6280\u80fd\u4e66\uff1a\u8770\u86c7\u9489\u523a","900026":"\u6280\u80fd\u4e66\uff1a\u7206\u88c2\u5c04\u51fb","900027":"\u6280\u80fd\u4e66\uff1a\u66b4\u9732\u7834\u7efd","900028":"\u6280\u80fd\u4e66\uff1a\u53cd\u5236\u64a4\u5c04","900029":"\u6280\u80fd\u4e66\uff1a\u72c2\u5c04","900030":"\u6280\u80fd\u4e66\uff1a\u7bad\u96e8\u9f50\u53d1","900031":"\u6280\u80fd\u4e66\uff1a\u7a7f\u5fc3\u4e00\u7bad","900032":"\u6280\u80fd\u4e66\uff1a\u72e9\u730e\u65f6\u523b","900033":"\u6280\u80fd\u4e66\uff1a\u5feb\u523a","900034":"\u6280\u80fd\u4e66\uff1a\u6ce8\u6bd2","900035":"\u6280\u80fd\u4e66\uff1a\u6bd2\u5203\u523a\u7a7f","900036":"\u6280\u80fd\u4e66\uff1a\u653e\u8840","900037":"\u6280\u80fd\u4e66\uff1a\u811a\u8e22\u81f4\u76f2","900038":"\u6280\u80fd\u4e66\uff1a\u6697\u88ad","900039":"\u6280\u80fd\u4e66\uff1a\u6dec\u6bd2","900040":"\u6280\u80fd\u4e66\uff1a\u4f3a\u673a\u53cd\u5236","900042":"\u6280\u80fd\u4e66\uff1a\u6697\u5f71\u5f3a\u5316","900043":"\u6280\u80fd\u4e66\uff1a\u5bd2\u51b0\u7bad","900044":"\u6280\u80fd\u4e66\uff1a\u51b0\u9525","900045":"\u6280\u80fd\u4e66\uff1a\u706b\u7403","900046":"\u6280\u80fd\u4e66\uff1a\u707c\u7130\u53cd\u5236","900047":"\u6280\u80fd\u4e66\uff1a\u51b0\u5c01\u73af","900048":"\u6280\u80fd\u4e66\uff1a\u51b0\u96f9\u98ce\u66b4","900049":"\u6280\u80fd\u4e66\uff1a\u708e\u7206\u672f","900050":"\u6280\u80fd\u4e66\uff1a\u706b\u7130\u79cd\u5b50","900051":"\u6280\u80fd\u4e66\uff1a\u70c8\u7130\u6d2a\u6d41","900052":"\u6280\u80fd\u4e66\uff1a\u971c\u51bb\u7206\u53d1","900053":"\u6280\u80fd\u4e66\uff1a\u5f15\u71c3","900055":"\u6280\u80fd\u4e66\uff1a\u6781\u5bd2\u9886\u57df","900056":"\u6280\u80fd\u4e66\uff1a\u706b\u7130\u6d69\u52ab","900057":"\u6280\u80fd\u4e66\uff1a\u5feb\u901f\u6cbb\u7597","900058":"\u6280\u80fd\u4e66\uff1a\u51c0\u5316\u6062\u590d","900059":"\u6280\u80fd\u4e66\uff1a\u795e\u5723\u60e9\u6212","900060":"\u6280\u80fd\u4e66\uff1a\u5b88\u62a4\u4e4b\u76fe","900062":"\u6280\u80fd\u4e66\uff1a\u5723\u5149\u70d9\u5370","900063":"\u6280\u80fd\u4e66\uff1a\u5927\u6cbb\u7597\u672f","900066":"\u6280\u80fd\u4e66\uff1a\u5723\u5149\u65a5\u8d23","900068":"\u6280\u80fd\u4e66\uff1a\u5723\u5149\u5e87\u62a4","900070":"\u6280\u80fd\u4e66\uff1a\u8840\u6027\u56de\u590d","900071":"\u6280\u80fd\u4e66\uff1a\u6218\u6597\u6012\u543c","900072":"\u6280\u80fd\u4e66\uff1a\u72c2\u66b4\u4e4b\u8840","900073":"\u6280\u80fd\u4e66\uff1a\u6b7b\u6218\u4e0d\u9000","900074":"\u6280\u80fd\u4e66\uff1a\u6c72\u8840\u51fb","900075":"\u6280\u80fd\u4e66\uff1a\u7075\u5de7\u95ea\u907f","900076":"\u6280\u80fd\u4e66\uff1a\u5f71\u9041","900077":"\u6280\u80fd\u4e66\uff1a\u55dc\u8840\u672c\u80fd","900078":"\u6280\u80fd\u4e66\uff1a\u5bd2\u51b0\u62a4\u4f53","900079":"\u6280\u80fd\u4e66\uff1a\u7edd\u5bf9\u96f6\u5ea6","900080":"\u6280\u80fd\u4e66\uff1a\u711a\u4e16\u70c8\u9633","900081":"\u6280\u80fd\u4e66\uff1a\u590d\u751f\u672f","900082":"\u6280\u80fd\u4e66\uff1a\u5723\u5149\u82e6\u4fee","900083":"\u6280\u80fd\u4e66\uff1a\u7fa4\u4f53\u6cbb\u6108","900084":"\u6280\u80fd\u4e66\uff1a\u6cbb\u7597\u4e4b\u6cc9","900085":"\u6280\u80fd\u4e66\uff1a\u5723\u5149\u65b0\u661f","900101":"\u6280\u80fd\u4e66\uff1a\u6025\u901f\u5149\u73af","900102":"\u6280\u80fd\u4e66\uff1a\u66b4\u51fb\u5149\u73af","900103":"\u6280\u80fd\u4e66\uff1a\u7269\u7406\u5149\u73af","900104":"\u6280\u80fd\u4e66\uff1a\u9b54\u6cd5\u5149\u73af","900105":"\u6280\u80fd\u4e66\uff1a\u575a\u97e7\u5149\u73af","900106":"\u6280\u80fd\u4e66\uff1a\u7cbe\u51c6\u5149\u73af","900107":"\u6280\u80fd\u4e66\uff1a\u5438\u8840\u5149\u73af","900108":"\u6280\u80fd\u4e66\uff1a\u9632\u62a4\u5149\u73af"};
  const FQ_POT_TBL = {
    speed: { label: '鱼饼', ids: [22011, 22012, 22013, 22014, 22015, 22016, 22017], bonus: [.10, .12, .14, .16, .18, .20, .25] },
    yield: { label: '鱼干', ids: [22001, 22002, 22003, 22004, 22005, 22006, 22007], bonus: [.05, .08, .11, .14, .17, .20, .25] },
    xp:    { label: '鱼油', ids: [22031, 22032, 22033, 22034, 22035, 22036, 22037], bonus: [.05, .05, .05, .05, .05, .05, .05] },
    // 鱼露只有 2~7 阶（没有 1 阶），首位丢个 0 占位，让「下标+1」还等于阶位
    level: { label: '鱼露', ids: [0, 22022, 22023, 22024, 22025, 22026, 22027], bonus: [0, 0, 0, 0, 0, 0, 0] },
    // 幸运清蒸（生活端也能喝）：21088~21094，1~7 阶
    loot:  { label: '清蒸', ids: [21088, 21089, 21090, 21091, 21092, 21093, 21094], bonus: [0, 0, 0, 0, 0, 0, 0] }
  };
  // 药水槽里会喝的五类：加速、产量、经验、等级（鱼露）、幸运（清蒸）
  const FQ_POT_KINDS = ['speed', 'yield', 'xp', 'level', 'loot'];
  // 一瓶药水喝下去能顶多久：游戏前端打包的 catalog 里 effectDuration 还是 300，
// 但服务端 buff 已经改成 360 秒（6 分钟），以实际为准——默认 360，运行时再按「剩余秒数跳回满值」自动校正
  const FQ_POT_DUR = 360;
  const fqPotDur = () => {
    // ① 桥接从游戏对象里读到的真实时长（有就用，最准）② 自动学习到的满值 ③ 默认 360
    let v = 0;
    try { const l = fqLive(); ((l && l.pots) || []).forEach(p => { const d = +p.duration || 0; if (d >= 60 && d <= 7200 && d > v) v = d; }); } catch (e) {}
    if (!v) v = +FQ_R9.potDur || 0;
    return (v >= 60 && v <= 7200) ? v : FQ_POT_DUR;
  };
  let fqPotDurSeen = {};
  // 一格药水总共还能顶多久：这瓶剩的秒数 + 后面整瓶 × 单瓶时长
  function fqPotLeftSec(p) {
    if (!p) return 0;
    const c = +p.count || 0, l = Math.max(0, +p.left || 0);
    return c > 0 ? l + Math.max(0, c - 1) * fqPotDur() : l;
  }
  // 时长说人话：不足 1 小时报分钟，不足 1 天报小时，再长就「X 天 Y 小时」
  function fqSpan(sec) {
    sec = Math.max(0, Math.round(+sec || 0));
    if (sec < 3600) return Math.max(1, Math.round(sec / 60)) + ' 分';
    if (sec < 86400) {
      const h = sec / 3600;
      return (Math.abs(h - Math.round(h)) < .05 ? String(Math.round(h)) : h.toFixed(1)) + ' 小时';
    }
    const d = Math.floor(sec / 86400), h = Math.round((sec - d * 86400) / 3600);
    return d + ' 天' + (h >= 1 ? ' ' + (h === 24 ? 23 : h) + ' 小时' : '');
  }
  // 按系统时间往后推，报「几月几号几点」用完
  function fqWhen(sec) {
    const t = new Date(Date.now() + Math.max(0, +sec || 0) * 1000);
    const p2 = n => ('0' + n).slice(-2);
    return (t.getMonth() + 1) + '-' + p2(t.getDate()) + ' ' + p2(t.getHours()) + ':' + p2(t.getMinutes());
  }
  function fqLearnPotDur() {
    const l = fqLive(), ps = (l && l.pots) || [];
    let best = +FQ_R9.potDur || 0;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i] || {}, id = +p.itemId || 0, left = Math.round(+p.remaining || 0);
      if (!id || left <= 0) continue;
      const prev = fqPotDurSeen[id] || 0;
      if (prev > 0 && left > prev + 20 && left >= 240 && left <= 7200 && left > best) best = left;   // 明显跳回满值＝刚补一瓶
      fqPotDurSeen[id] = left;
    }
    if (best !== (+FQ_R9.potDur || 0)) { FQ_R9.potDur = best; r9Save(); }
  }
  // 药水配方（成品名 -> 所需烹饪等级 + 材料），用来算「自己做的成本」；数据抓自游戏配置
  const FQ_POT_RCP = {"\u521d\u7ea7\u5e78\u8fd0\u6e05\u84b8":{"lv":1,"mat":[["\u6cb3\u868c",2],["\u5c0f\u9ea6",1],["\u91ce\u8349",1]]},"\u5e78\u8fd0\u6e05\u84b8":{"lv":10,"mat":[["\u9ca4\u9c7c",2],["\u5c0f\u9ea6",1],["\u84b2\u516c\u82f1",1]]},"\u5f3a\u6548\u5e78\u8fd0\u6e05\u84b8":{"lv":20,"mat":[["\u9c88\u9c7c",2],["\u5c0f\u9ea6",1],["\u91ce\u679c",1]]},"\u9ad8\u7ea7\u5e78\u8fd0\u6e05\u84b8":{"lv":35,"mat":[["\u9cdc\u9c7c",2],["\u5c0f\u9ea6",2],["\u7075\u829d",1]]},"\u7279\u7ea7\u5e78\u8fd0\u6e05\u84b8":{"lv":50,"mat":[["\u9c9f\u9c7c",2],["\u5c0f\u9ea6",2],["\u9ad8\u5c71\u8349\u836f",1]]},"\u5927\u5e08\u5e78\u8fd0\u6e05\u84b8":{"lv":65,"mat":[["\u91d1\u67aa\u9c7c",2],["\u5c0f\u9ea6",3],["\u6708\u5149\u82b1",2]]},"\u4f20\u8bf4\u5e78\u8fd0\u6e05\u84b8":{"lv":80,"mat":[["\u84dd\u9ccd\u91d1\u67aa\u9c7c",2],["\u5c0f\u9ea6",3],["\u9f99\u9cde\u82d4",2]]},"\u521d\u7ea7\u9c7c\u5e72":{"lv":1,"mat":[["\u6cb3\u868c",2],["\u5c0f\u9ea6",1],["\u91ce\u8349",1]]},"\u9c7c\u5e72":{"lv":10,"mat":[["\u87ba\u86f3",2],["\u5c0f\u9ea6",1],["\u8584\u8377",1]]},"\u5f3a\u6548\u9c7c\u5e72":{"lv":20,"mat":[["\u7530\u87ba",2],["\u5c0f\u9ea6",1],["\u8611\u83c7",1]]},"\u9ad8\u7ea7\u9c7c\u5e72":{"lv":35,"mat":[["\u6cb3\u87f9",2],["\u5c0f\u9ea6",2],["\u7075\u829d",1]]},"\u7279\u7ea7\u9c7c\u5e72":{"lv":50,"mat":[["\u8df3\u8df3\u9c7c",2],["\u5c0f\u9ea6",2],["\u9ad8\u5c71\u8349\u836f",1]]},"\u5927\u5e08\u9c7c\u5e72":{"lv":65,"mat":[["\u58a8\u9c7c",2],["\u5c0f\u9ea6",3],["\u7cbe\u7075\u8349",2]]},"\u4f20\u8bf4\u9c7c\u5e72":{"lv":80,"mat":[["\u6df1\u6d77\u7ae0\u9c7c",2],["\u5c0f\u9ea6",3],["\u53e4\u6811\u679c\u5b9e",2]]},"\u521d\u7ea7\u9c7c\u997c":{"lv":1,"mat":[["\u5c0f\u9cab\u9c7c",2],["\u9e21\u86cb",1],["\u91ce\u8349",1]]},"\u9c7c\u997c":{"lv":10,"mat":[["\u8349\u9c7c",2],["\u9e21\u86cb",1],["\u6d46\u679c",1]]},"\u5f3a\u6548\u9c7c\u997c":{"lv":20,"mat":[["\u94f6\u9c7c",2],["\u9e21\u86cb",1],["\u8611\u83c7",1]]},"\u9ad8\u7ea7\u9c7c\u997c":{"lv":35,"mat":[["\u9cb6\u9c7c",2],["\u9e21\u86cb",2],["\u677e\u679c",1]]},"\u7279\u7ea7\u9c7c\u997c":{"lv":50,"mat":[["\u6d77\u9c88",2],["\u9e21\u86cb",2],["\u677e\u679c",1]]},"\u5927\u5e08\u9c7c\u997c":{"lv":65,"mat":[["\u9f99\u867e",2],["\u9e21\u86cb",3],["\u7cbe\u7075\u8349",2]]},"\u4f20\u8bf4\u9c7c\u997c":{"lv":80,"mat":[["\u73cd\u73e0\u8d1d",2],["\u9e21\u86cb",3],["\u9f99\u9cde\u82d4",2]]},"\u9c7c\u9732":{"lv":1,"mat":[["\u9ca4\u9c7c",2],["\u5c0f\u9ea6",1],["\u84b2\u516c\u82f1",1]]},"\u5f3a\u6548\u9c7c\u9732":{"lv":10,"mat":[["\u9c88\u9c7c",2],["\u5c0f\u9ea6",1],["\u91ce\u679c",1]]},"\u9ad8\u7ea7\u9c7c\u9732":{"lv":20,"mat":[["\u9cdc\u9c7c",2],["\u5c0f\u9ea6",2],["\u7075\u829d",1]]},"\u7279\u7ea7\u9c7c\u9732":{"lv":35,"mat":[["\u9c9f\u9c7c",2],["\u5c0f\u9ea6",2],["\u9ad8\u5c71\u8349\u836f",1]]},"\u5927\u5e08\u9c7c\u9732":{"lv":50,"mat":[["\u91d1\u67aa\u9c7c",2],["\u5c0f\u9ea6",3],["\u6708\u5149\u82b1",2]]},"\u4f20\u8bf4\u9c7c\u9732":{"lv":65,"mat":[["\u84dd\u9ccd\u91d1\u67aa\u9c7c",2],["\u5c0f\u9ea6",3],["\u9f99\u9cde\u82d4",2]]},"\u521d\u7ea7\u9c7c\u6cb9":{"lv":1,"mat":[["\u6eaa\u867e",2],["\u5c0f\u9ea6",1],["\u91ce\u8349",1]]},"\u9c7c\u6cb9":{"lv":10,"mat":[["\u6ce5\u9cc5",2],["\u5c0f\u9ea6",1],["\u84b2\u516c\u82f1",1]]},"\u5f3a\u6548\u9c7c\u6cb9":{"lv":20,"mat":[["\u6e56\u867e",2],["\u5c0f\u9ea6",1],["\u91ce\u679c",1]]},"\u9ad8\u7ea7\u9c7c\u6cb9":{"lv":35,"mat":[["\u9ec4\u9cdd",2],["\u5c0f\u9ea6",2],["\u677e\u679c",1]]},"\u7279\u7ea7\u9c7c\u6cb9":{"lv":50,"mat":[["\u6587\u86e4",2],["\u5c0f\u9ea6",2],["\u677e\u679c",1]]},"\u5927\u5e08\u9c7c\u6cb9":{"lv":65,"mat":[["\u6247\u8d1d",2],["\u5c0f\u9ea6",3],["\u6708\u5149\u82b1",2]]},"\u4f20\u8bf4\u9c7c\u6cb9":{"lv":80,"mat":[["\u6d77\u9f99",2],["\u5c0f\u9ea6",3],["\u9f99\u9cde\u82d4",2]]}};
  // 行情快照（药水与药水材料）：[市值, 最低挂单, 最近成交]，离线网页版拿不到接口时兜底
  const FQ_MKT_SNAP = {"小麦":[30,0,45],"鸡蛋":[35,0,40],"野草":[15,0,14],"薄荷":[40,40,15],"蒲公英":[5,0,6],"浆果":[70,70,70],"野果":[40,40,40],"蘑菇":[11,0,11],"灵芝":[35,0,35],"松果":[50,0,50],"高山草药":[79,98,98],"月光花":[240,240,240],"精灵草":[230,0,220],"龙鳞苔":[600,0,600],"小鲫鱼":[13,0,12],"溪虾":[15,0,25],"河蚌":[13,0,20],"鲤鱼":[10,0,10],"草鱼":[18,0,18],"泥鳅":[40,0,40],"螺蛳":[30,30,15],"鲈鱼":[20,0,25],"银鱼":[25,0,25],"湖虾":[30,0,30],"田螺":[20,0,10],"鳜鱼":[50,0,50],"鲶鱼":[60,0,60],"黄鳝":[55,0,55],"河蟹":[110,110,110],"鲟鱼":[130,130,150],"海鲈":[110,130,110],"文蛤":[140,150,150],"跳跳鱼":[110,150,110],"金枪鱼":[200,0,180],"龙虾":[220,600,215],"扇贝":[150,150,150],"墨鱼":[205,0,205],"蓝鳍金枪鱼":[360,360,360],"珍珠贝":[360,550,360],"海龙":[600,600,600],"深海章鱼":[600,600,600],"初级幸运清蒸":[0,3050,1],"幸运清蒸":[85,0,85],"强效幸运清蒸":[285,0,285],"高级幸运清蒸":[470,470,470],"特级幸运清蒸":[600,600,555],"大师幸运清蒸":[1200,1400,1300],"鱼干":[30,0,35],"强效鱼干":[70,0,55],"高级鱼干":[150,0,155],"特级鱼干":[550,0,550],"大师鱼干":[1300,0,1300],"传说鱼干":[2650,0,2500],"初级鱼饼":[25,0,25],"鱼饼":[30,0,30],"强效鱼饼":[100,0,80],"高级鱼饼":[200,0,200],"特级鱼饼":[590,650,505],"大师鱼饼":[1300,0,900],"传说鱼饼":[2500,0,2500],"鱼露":[0,0,20],"强效鱼露":[92,0,92],"高级鱼露":[185,185,190],"特级鱼露":[600,600,595],"大师鱼露":[1200,1200,1200],"传说鱼露":[2800,2800,2800],"初级鱼油":[0,0,1],"鱼油":[25,0,25],"强效鱼油":[70,0,70],"高级鱼油":[195,195,195],"特级鱼油":[500,0,500],"大师鱼油":[1300,0,1250],"传说鱼油":[2500,0,2500]};
  const FQ_R9 = Object.assign({ tier: { speed: 6, yield: 6, xp: 6 }, xpManual: 0, autoSpeed: true, autoCost: true }, LS.get('fq_r9', {}));
  if (!FQ_R9.tier || typeof FQ_R9.tier !== 'object') FQ_R9.tier = { speed: 6, yield: 6, xp: 6 };
  const r9Save = () => LS.set('fq_r9', FQ_R9);
  const fqLive = () => (fqBridgeSnap && fqBridgeSnap.live) || null;
  const fqLiveAct = () => { const l = fqLive(); return (l && l.act) || null; };
  const fqItemName = id => FQ_ITEMNAME[id] || '';
  const fqDecay = (itemTier, maxTier) => (itemTier > maxTier ? Math.max(.1, 1 - .15 * (itemTier - maxTier)) : 1);
  function fqPotTierOf(kind, itemId) { const t = FQ_POT_TBL[kind]; if (!t) return 0; const i = t.ids.indexOf(+itemId); return i < 0 ? 0 : i + 1; }
  function fqPotsLive() {
    try { fqLearnPotDur(); } catch (e) {}
    const l = fqLive(), out = {};
    ((l && l.pots) || []).forEach(p => {
      if (!p || !p.itemId) return;
      for (const k of FQ_POT_KINDS) {
        const tr = fqPotTierOf(k, p.itemId);
        if (tr && !out[k]) out[k] = { tier: tr, left: +p.remaining || 0, auto: true };
      }
    });
    if (!out.speed) {   // 槽位读不到时，用生活速度档案里的 speedBuffs 反推鱼饼阶级（加成值唯一）
      const sp = (l && l.speed && l.speed.professions) || [];
      let best = 0;
      sp.forEach(p => (p.speedBuffs || []).forEach(b => {
        for (let i = 0; i < FQ_POT_TBL.speed.bonus.length; i++) {
          if (Math.abs(FQ_POT_TBL.speed.bonus[i] - b.bonus) < 0.005 && i + 1 >= (+b.maxTier || 0) && i + 1 > best) best = i + 1;
        }
      }));
      if (best) out.speed = { tier: best, left: 0, auto: true };
    }
    // 再兜一层：当前活动的加速明细里带着药水 itemId（行动条 ×2.92 拆出来的每一项），照样能定阶位
    try {
      const bs = (fqLiveAct() && fqLiveAct().bonuses) || [];
      bs.forEach(b => {
        const id = +b.itemId || 0;
        if (!id) return;
        for (const k of FQ_POT_KINDS) {
          const tr = fqPotTierOf(k, id);
          if (tr && !out[k]) out[k] = { tier: tr, left: 0, auto: true };
        }
      });
    } catch (e) {}
    return out;
  }
  let fqPotsCache = { t: 0, d: null };
  function fqPots() {
    const now = Date.now();
    if (fqPotsCache.d && now - fqPotsCache.t < 800) return fqPotsCache.d;   // 定价里会反复问同一份，800ms 内复用
    const live = fqPotsLive(), tl = fqTiles(), res = {};
    for (const k of FQ_POT_KINDS) {
      const t = tl[k] || null, lv = live[k] || null;
      if (!t && !lv) continue;                  // 格子里没有、内存里也没有 = 这类药水当前没在用
      // 阶位先信游戏 store（itemId 最准），再看格子图标/提示，最后才是手设
      const real = (lv && lv.tier) || (t && t.tier) || 0;
      if (real && +FQ_R9.tier[k] !== real) { FQ_R9.tier[k] = real; r9Save(); }   // 读到真值就记下来，下次兜底用它
      const tr = real || (+FQ_R9.tier[k] || 0);
      if (tr > 0) res[k] = { tier: tr, left: (lv && lv.left) || 0, auto: !!real };
    }
    fqPotsCache = { t: now, d: res };
    return res;
  }
  function fqPotBonus(kind, itemTier) { const p = fqPots()[kind]; return p ? FQ_POT_TBL[kind].bonus[p.tier - 1] * fqDecay(itemTier || 1, p.tier) : 0; }
  function fqXpMult(itemTier) { return Math.max(.01, 1 + fqPotBonus('xp', itemTier) + (+FQ_R9.xpManual || 0) / 100); }
  // 深海补给格子上直接读：单价 + ×瓶数 + 名称（不依赖 store 字段）
  let fqTileCache = { t: 0, d: {} };
  function fqNum(s) {
    s = String(s == null ? '' : s).replace(/[,\s]/g, '');
    const m = s.match(/^(\d*\.?\d+)([KM]?)$/);
    if (!m) return 0;
    let v = parseFloat(m[1]);
    if (m[2] === 'K') v *= 1e3; else if (m[2] === 'M') v *= 1e6;
    return v;
  }
  // 从格子里认物品 id：先看图片名，再看 title/alt 之类里的「传说鱼干」完整名（格子本身只写「鱼干」，看不出阶位）
  let fqNameIdCache = null;
  function fqNameId(nm) {
    if (!fqNameIdCache) {
      fqNameIdCache = {};
      Object.keys(FQ_ITEMNAME).forEach(id => { const n = FQ_ITEMNAME[id]; if (n) fqNameIdCache[n] = +id; });
    }
    return fqNameIdCache[nm] || 0;
  }
  function fqTileIconId(el, kind) {
    // 只认「这一格自己那一类」的物品 id；读到别的类的 id 一律不采纳，避免把隔壁格子的图标算过来
    const ok = id => !!fqPotTierOf(kind, id);
    const scopes = [];
    try { if (el) { scopes.push(el); if (el.parentElement) scopes.push(el.parentElement); } } catch (e) {}
    for (let i = 0; i < scopes.length; i++) {
      const n = scopes[i];
      try {
        const r = n.getBoundingClientRect ? n.getBoundingClientRect() : null;
        if (r && (r.width > 340 || r.height > 170)) continue;   // 太大＝整条药水槽，别串到隔壁格子
        const im = n.querySelector && n.querySelector('img');
        if (im) {
          const s = (im.getAttribute('src') || im.src || '');
          const m = s.match(/(2[123]\d{3})/);
          if (m && ok(+m[1])) return +m[1];
        }
        const h = n.innerHTML || '';
        const m2 = h.match(/(2[123]\d{3})\.(?:png|webp|jpg|svg)/) || h.match(/items?\/(2[123]\d{3})/);
        if (m2 && ok(+m2[1])) return +m2[1];
        const attrs = ['title', 'aria-label', 'alt', 'data-item-id'];
        for (let a = 0; a < attrs.length; a++) {
          const v = n.getAttribute ? (n.getAttribute(attrs[a]) || '') : '';
          if (!v) continue;
          const mm = v.match(/(2[123]\d{3})/);
          if (mm && ok(+mm[1])) return +mm[1];
          const id2 = fqNameId(String(v).replace(/\s+/g, ''));
          if (id2 && ok(id2)) return id2;
        }
      } catch (e) {}
    }
    return 0;
  }
  function fqTiles() {
    const now = Date.now();
    if (now - fqTileCache.t < 3000) return fqTileCache.d;
    const d = {};
    // ① 最稳的一条：直接读游戏自己的药水槽结构
    //    .potion-slot-wrap > .potion-slot > .slot-active > (.potion-icon img[src=potionspeed|potionyield|potionlevel|potionxp],
    //    .slot-tier 文本 T1~T7, .current-bottle-time 剩余秒, .remaining-bottles ×瓶数), .slot-label 鱼饼/鱼露/鱼干
    try {
      const wraps = document.querySelectorAll('.potion-slot-wrap');
      for (let i = 0; i < wraps.length; i++) {
        const w = wraps[i];
        const img = w.querySelector('img');
        const src = img ? String(img.getAttribute('src') || '') : '';
        const lbEl = w.querySelector('.slot-label');
        const label = lbEl ? String(lbEl.textContent || '').trim() : '';
        let kind = '';
        if (/potionlevel|potionmastery/i.test(src)) kind = 'level';
        else if (/potionyield/i.test(src)) kind = 'yield';
        else if (/potionxp/i.test(src)) kind = 'xp';
        else if (/potionloot|potionluck/i.test(src)) kind = 'loot';
        else if (/potion(speed|haste)/i.test(src)) kind = 'speed';
        if (!kind && label) kind = { '鱼饼': 'speed', '鱼干': 'yield', '鱼油': 'xp', '鱼露': 'level' }[label] || (/幸运清蒸/.test(label) ? 'loot' : '');
        if (!kind) continue;
        let tier = 0;
        const te = w.querySelector('.slot-tier');
        if (te) { const m = String(te.textContent || '').match(/T\s*(\d)/i); if (m) tier = +m[1]; }
        if (!tier) { const cm = String(w.className || '').match(/tier-frame--t(\d)/i); if (cm) tier = +cm[1]; }
        const le = w.querySelector('.current-bottle-time');
        const ce = w.querySelector('.remaining-bottles');
        const left = le ? fqNum(String(le.textContent || '').replace(/[^\d.,KM]/g, '')) : 0;
        const count = ce ? fqNum(String(ce.textContent || '').replace(/[×x]/g, '').replace(/[^\d.,KM]/g, '')) : 0;
        if (!(left > 0) && !(count > 0)) continue;          // 空槽不算
        d[kind] = { left: left, count: count, price: 0, tier: tier, itemId: 0, raw: label || kind };
      }
    } catch (e) {}
    if (Object.keys(d).length) { fqTileCache = { t: now, d: d }; return d; }
    // ② 兜底：按「两串数字 + 药水名」的文字排版认（游戏改版、结构对不上时还能用）
    const cand = {};
    try {
      const all = document.querySelectorAll('div,span,button,li,a,p,section');
      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        if (el.childElementCount > 12) continue;
        const t = String(el.innerText || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 40) continue;
        // 先按名字归类：「幸运清蒸」单独算一类（历练清蒸是战斗经验，生活端用不上，不理）
        let kind = '', nm = -1;
        if (/幸运清蒸/.test(t)) { kind = 'loot'; nm = t.indexOf('幸运清蒸'); }
        else {
          nm = t.search(/鱼饼|鱼干|鱼油|鱼露/);
          if (nm >= 0) kind = { '鱼饼': 'speed', '鱼干': 'yield', '鱼油': 'xp', '鱼露': 'level' }[t.substr(nm, 2)] || '';
        }
        if (!kind) continue;
        const pre = t.slice(0, nm);
        const m = pre.match(/(\d[\d.,]*\s*[KM]?)\s*[×x\/·:]\s*(\d[\d.,]*\s*[KM]?)\s*[^\d]{0,6}$/)
               || pre.match(/(\d[\d.,]*\s*[KM]?)\s+(\d[\d.,]*\s*[KM]?)\s*[^\d]{0,6}$/);
        if (!m) continue;
        const cur = cand[kind];
        if (cur && cur.len <= t.length) continue;          // 同一类只留最贴身（文本最短）的那一格
        const iid = fqTileIconId(el, kind);
        // 格子上的两个数不是「单价 ×数量」：左边是当前这瓶还剩几秒，右边是还剩几瓶（对着系统 tooltip 核过）
        cand[kind] = { len: t.length, left: fqNum(m[1]), count: fqNum(m[2]), price: 0,
                       tier: iid ? fqPotTierOf(kind, iid) : 0, itemId: iid, raw: t };
      }
    } catch (e) {}
    Object.keys(cand).forEach(k => { const c = cand[k]; delete c.len; d[k] = c; });
    fqTileCache = { t: now, d: d };
    return d;
  }
  // 离线收益卡片：打开过就采一次，读不到就沿用上次缓存
  let fqLogCache = { t: 0, list: [] };
  function fqLogs() {
    const now = Date.now();
    if (now - fqLogCache.t < 1500) return fqLogCache.list;
    const list = [];
    try {
      const all = document.querySelectorAll('div,section,li');
      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        const t = String(el.innerText || '');
        if (t.indexOf('有效挂机') < 0 || t.length > 700) continue;
        if (t.split('有效挂机').length > 2) continue;          // 只要单张卡，不要外层容器
        const dur = t.match(/有效挂机\s*([\d.]+)\s*(分钟|小时)/);
        const act = t.match(/活动\s*(\S+)/);
        const xp = t.match(/([\u4e00-\u9fa5]{2,6}经验)\s*\+\s*([\d.,]+\s*[KMB]?)/);
        const it = t.match(/物品\s*([^\n×]{1,14}?)\s*×\s*([\d.,]+\s*[KMB]?)/);
        if (!dur || !it) continue;
        const sec = parseFloat(dur[1]) * (dur[2] === '小时' ? 3600 : 60);
        const row = {
          sec: sec, act: act ? act[1] : '', item: (it[1] || '').trim(),
          qty: fqNum(it[2]), xp: xp ? fqNum(xp[2]) : 0,
        };
        if (!(row.sec >= 1800) || !(row.qty > 0)) continue;   // 不到 30 分钟的样本直接丢掉，别拿来算单价
        let dup = false;
        for (let k = 0; k < list.length; k++) if (list[k].item === row.item && list[k].sec === row.sec) dup = true;
        if (!dup) list.push(row);
        if (list.length >= 8) break;
      }
    } catch (e) {}
    if (list.length) fqLogCache = { t: now, list: list };
    else fqLogCache.t = now;
    return fqLogCache.list;
  }
  function fqMeasured(name) {
    if (!name) return null;
    const l = fqLogs();
    let i;
    for (i = 0; i < l.length; i++) if (l[i].item === name) return l[i];
    for (i = 0; i < l.length; i++) {          // 名称包含也算（卡片可能带前后缀）
      const a = l[i].item || '';
      if (a.length > 2 && name.length > 2 && (a.indexOf(name) >= 0 || name.indexOf(a) >= 0)) return l[i];
    }
    return null;
  }
  // 用离线收益实测的经验/耗时反推「每次多少经验」，读不到才用配方卡面值 × 经验加成
  function fqMeasuredXp(name, sec, base, tier) {
    const m = fqMeasured(name);
    if (m && m.xp > 0 && sec > 0) {
      const crafts = Math.max(1, Math.round(m.sec / sec));
      return m.xp / crafts;
    }
    return base > 0 ? base * fqXpMult(tier) : 0;
  }
  /* ---- 在线产量读数：抓「加速与产量明细」里的 实际时间 / 期望产出（悬停出现时读） ---- */
  const FQ_BOOT = Date.now();
  const FQ_YLD_TTL = 900000;                 // 读数 15 分钟后过期，过期自动退回基础产量
  const FQ_YLD = (() => { try { return JSON.parse(localStorage.getItem('fq_yld') || '{}') || {}; } catch (e) { return {}; } })();
  let fqYldScanT = 0;
  function fqYldSave() { try { localStorage.setItem('fq_yld', JSON.stringify(FQ_YLD)); } catch (e) {} }
  function fqYldScan() {
    if (FQ_OPT.yld === 0) return;
    const now = Date.now();
    if (now - fqYldScanT < 8000 || document.hidden) return;
    fqYldScanT = now;
    const a = fqLiveAct();
    if (!a || !a.name) return;
    let el = null;
    const all = document.querySelectorAll('div');
    const lim = Math.max(0, all.length - 900);
    for (let i = all.length - 1; i >= lim; i--) {
      const x = all[i], tc = x.textContent || '';
      if (tc.length < 40 || tc.length > 1600) continue;
      if (tc.indexOf('期望产出') < 0 && tc.indexOf('Expected yield') < 0) continue;
      el = x; break;
    }
    if (!el) return;
    const t = String(el.textContent || '').replace(/\s+/g, ' ');
    const ms = t.match(/实际时间\s*([\d.]+)/) || t.match(/Actual time[^\d]{0,8}([\d.]+)/i);
    const my = t.match(/期望产出\s*([\d.]+)/) || t.match(/Expected yield[^\d]{0,8}([\d.]+)/i);
    if (!ms || !my) return;
    const sec = parseFloat(ms[1]), y = parseFloat(my[1]);
    if (!(sec > 0) || !(y > 0)) return;
    const cur = FQ_YLD[a.name];
    if (cur && Math.abs(cur.sec - sec) < 1e-6 && Math.abs(cur.y - y) < 1e-6) { cur.t = now; return; }
    FQ_YLD[a.name] = { t: now, sec: sec, y: y };
    fqYldSave();
    try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
  }
  function fqYieldLive(name) {                 // 只有没关开关、且 15 分钟内读过才算数
    if (!name || FQ_OPT.yld === 0) return null;
    const r = FQ_YLD[name];
    if (!r || !(r.sec > 0) || !(r.y > 0) || Date.now() - r.t > FQ_YLD_TTL) return null;
    return r;
  }
  function fqUnitGather(g, name) {             // 采集单件秒数：在线读数 > 离线样本 > 基础产量
    const lv = fqYieldLive(name);
    if (lv) return { u: lv.sec / lv.y, src: 'live' };
    const mm = fqMeasured(name);
    if (mm && mm.qty > 0 && mm.sec > 0) return { u: mm.sec / mm.qty, src: 'off' };
    const y = state.yieldMode === 'min' ? g.ymin : (g.ymin + g.ymax) / 2;
    return { u: g.sec / (1 + accS(g.skill) / 100) / Math.max(y, 0.01), src: 'base' };
  }
  // 行情：直接调游戏公开接口 /api/market/prices（10 分钟一次），给辅料/药水取价
  let FQ_MKT = { t: 0, byId: {}, byName: {}, byNameLvl: {}, byLast: {}, byLastLvl: {}, askId: {}, askName: {}, tmed: {}, snapDone: 0, matCache: {} };
  // 接口没回来 / 离线网页版：先用内置快照把药水与材料价垫上，真实行情到了会被整体覆盖
  function fqMktSnap() {
    if (FQ_MKT.snapDone) return;
    FQ_MKT.snapDone = 1;
    const rev = {};
    Object.keys(FQ_ITEMNAME).forEach(id => { rev[FQ_ITEMNAME[id]] = +id; });
    Object.keys(FQ_MKT_SNAP).forEach(nm => {
      const a = FQ_MKT_SNAP[nm] || [0, 0, 0], id = rev[nm];
      const mv = a[0] || 0, ask = a[1] || 0, last = a[2] || 0, base = mv || ask || last;
      if (base && !FQ_MKT.byName[nm]) FQ_MKT.byName[nm] = base;
      if (ask) { if (!FQ_MKT.askName[nm]) FQ_MKT.askName[nm] = ask; }
      if (id) {
        if (base && !FQ_MKT.byId[id]) FQ_MKT.byId[id] = base;
        if (ask && !FQ_MKT.askId[id]) FQ_MKT.askId[id] = ask;
      }
      if (last && !FQ_MKT.byLast[nm]) FQ_MKT.byLast[nm] = last;
    });
  }
  function fqLoadMkt() {
    if (Date.now() - FQ_MKT.t < 600000) return;
    FQ_MKT.t = Date.now();
    try {
      fetch('/api/market/prices', { credentials: 'omit' })
        .then(r => r.json())
        .then(d => {
          const items = (d && d.items) || [], byId = {}, byName = {}, byNameLvl = {}, byLast = {}, byLastLvl = {}, askId = {}, askName = {};
          items.forEach(x => {
            const p = x.marketValue || x.bestBuyPrice || x.bestSellPrice || x.lastTradePrice || 0;
            const lt = x.lastTradePrice || 0;
            const lv = +x.enhancementLevel || 0;
            if (!lv && x.bestSellPrice > 0) { askId[x.itemId] = x.bestSellPrice; askName[x.name] = x.bestSellPrice; }   // 最低挂单价＝我现在买入要付的价
            if (lv > 0) {                                    // 强化过的装备单独记，别污染基础款
              if (p) byNameLvl[x.name + '|' + lv] = p;
              if (lt) byLastLvl[x.name + '|' + lv] = lt;
              return;
            }
            if (lt) byLast[x.name] = lt;
            if (!p) return;
            byId[x.itemId] = p; byName[x.name] = p;
          });
          FQ_MKT.byId = byId; FQ_MKT.byName = byName; FQ_MKT.byNameLvl = byNameLvl;
          FQ_MKT.byLast = byLast; FQ_MKT.byLastLvl = byLastLvl; FQ_MKT.askId = askId; FQ_MKT.askName = askName;
          FQ_MKT.matCache = {};   // 材料中位价要跟着新行情重算
          // 同阶中位价：某材料行情完全没成交时，用同阶物品的中位价兜底估价
          try {
            const buckets = {};
            Object.keys(byName).forEach(nm => {
              let t = 0; try { t = itTier(nm) || 0; } catch (e) {}
              if (!t) return;
              (buckets[t] = buckets[t] || []).push(byName[nm]);
            });
            const tmed = {};
            Object.keys(buckets).forEach(t => {
              const a = buckets[t].sort((x, y) => x - y);
              tmed[t] = a[Math.floor(a.length / 2)] || 0;
            });
            FQ_MKT.tmed = tmed;
          } catch (e) {}
          try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
          renderInline();
        }).catch(() => { FQ_MKT.t = 0; });
    } catch (e) { FQ_MKT.t = 0; }
  }
  const fqPriceId = id => FQ_MKT.byId[id] || 0;
  const fqPriceName = nm => FQ_MKT.byName[nm] || priceOf(nm) || 0;
  /* 药水一瓶的成本，两种口径：
     · 自己是厨子且烹饪等级够这个配方 → 按「自己做的成本」＝材料行情价 × 用量
     · 烹饪等级不够 / 材料查不到价 → 按市场买入价（最低挂单，其次最近成交，最后行情价） */
  function fqCookLv() { try { return (gLevel('c:Cooking') || {}).lv || 0; } catch (e) { return 0; } }
  function fqPotRcp(kind) {
    const p = fqPots()[kind];
    if (!p) return null;
    return FQ_POT_RCP[fqItemName(FQ_POT_TBL[kind].ids[p.tier - 1])] || null;
  }
  function fqPotOwnCost(kind) {
    const rc = fqPotRcp(kind);
    if (!rc) return 0;
    const prs = rc.mat.map(m => fqPriceName(m[0]));
    let c = 0;
    for (let i = 0; i < rc.mat.length; i++) {
      const pr = prs[i] > 0 ? prs[i] : fqMatMed(rc.mat[i][0]);   // 没成交的采集材料按同阶中位价估
      if (!(pr > 0)) return 0;
      c += pr * rc.mat[i][1];
    }
    return c;
  }
  // 药水材料的中位价：给「挂单/成交都没有」的冷门材料兜个量级（先看同阶材料，再看全部材料）
  function fqMatMed(nm) {
    const cache = FQ_MKT.matCache || (FQ_MKT.matCache = {});
    if (cache[nm] != null) return cache[nm];
    let t = 0;
    try { t = itTier(nm) || 0; } catch (e) {}
    const all = [], same = [], seen = {};
    Object.keys(FQ_POT_RCP).forEach(k => (FQ_POT_RCP[k].mat || []).forEach(m => {
      if (seen[m[0]]) return;
      seen[m[0]] = 1;
      const p = FQ_MKT.byName[m[0]] || 0;
      if (!(p > 0)) return;
      all.push(p);
      if (t) { let tt = 0; try { tt = itTier(m[0]) || 0; } catch (e) {} if (tt === t) same.push(p); }
    }));
    const pick = a => { a.sort((x, y) => x - y); return a[Math.floor(a.length / 2)] || 0; };
    const v = pick(same) || pick(all);
    cache[nm] = v;
    return v;
  }
  function fqPotMkCost(kind) {
    const p = fqPots()[kind];
    if (!p) return 0;
    const id = FQ_POT_TBL[kind].ids[p.tier - 1], nm = fqItemName(id);
    const mine = (nm && FQ_MYBUY[nm] && FQ_MYBUY[nm].p > 0) ? FQ_MYBUY[nm].p : 0;   // 自己最近一次买这瓶的价
    return mine || FQ_MKT.byLast[nm] || FQ_MKT.askId[id] || fqPriceId(id) || (nm ? priceOf(nm) : 0) || 0;
  }
  // 返回 { v: 每瓶成本, own: 1 自制 / 0 市价 }，卡片和定价都用这一份口径
  function fqPotCostInfo(kind) {
    try { fqMktSnap(); } catch (e) {}
    if (!fqPots()[kind]) return { v: 0, own: 0 };   // 槽位/格子都没有＝这一瓶没在用，不收钱
    const rc = fqPotRcp(kind), own = fqPotOwnCost(kind), lv = fqCookLv();
    // 等级读不到（lv=0）时按「会做」算：材料价能凑齐就默认是自己做的，别把市价塞给厨子
    if (rc && own > 0 && (!lv || lv >= (+rc.lv || 1))) return { v: own, own: 1 };
    return { v: fqPotMkCost(kind), own: 0 };
  }
  const fqPotCost = kind => fqPotCostInfo(kind).v;
  // 辅料：槽里是「鱼 + 配菜」一对，每次各用 1 个，T4+ 料理按 10% 概率多出 1 份（期望产量 +10%）
  function fqAuxItems() {
    const l = fqLive(), pr = l && l.aux && (l.aux.priority || []);
    if (!pr || !pr.length) return [];
    return pr.slice(0, 1).map(id => {
      const nm = fqItemName(+id);
      return { id: +id, name: nm, price: (nm ? priceOf(nm) : 0) || fqPriceId(+id) };   // 与材料同一套取价口径
    });
  }
  function fqAux() {
    const it = fqAuxItems();
    if (!it.length) return null;
    return { id: it[0].id, name: it[0].name, price: it[0].price || 0 };
  }
  function fqUpkeep(r) {
    if (!r || !FQ_R9.autoCost) return 0;
    const tier = (itTier(r.name) || 1);
    const sec = r.sec / (1 + (accC(r.category) || 0) / 100);
    let c = 0;
    const aux = fqAux();
    if (aux && tier >= 4) c += aux.price || 0;
    const pp = FQ_POT_KINDS.reduce((s2, k) => s2 + fqPotCost(k), 0);
    c += pp * sec / fqPotDur();   // 一瓶顶多久：按 fqPotDur()（默认 360 秒，会自动校正）
    return c;
  }
  function fqAuxYield(tier) {
    const aux = fqAux();
    return (aux && tier >= 4) ? .10 : 0;   // T4+ 料理：10% 概率多做 1 份
  }
  /* ---- 各专业/技能的实测加速采样（做哪件就记哪件，取最近 9 次中位数） ---- */
  const FQ_SKILL_CN = { Gathering: '采集', Logging: '伐木', Mining: '采矿', Fishing: '钓鱼' };
  let FQ_MEAS = (() => { try { return JSON.parse(localStorage.getItem('fq_meas') || '{}') || {}; } catch (e) { return {}; } })();
  function fqMeasSave() { try { localStorage.setItem('fq_meas', JSON.stringify(FQ_MEAS)); } catch (e) {} }
  function fqMeasPush(key, factor) {
    if (!(factor > 1.0005) || factor > 20) return;
    const f = Math.round(factor * 1000) / 1000;
    const arr = FQ_MEAS[key] || (FQ_MEAS[key] = []);
    if (arr.length && Math.abs(arr[arr.length - 1] - f) < 0.002) return;   // 没变化就不重复记
    arr.push(f);
    while (arr.length > 9) arr.shift();
    fqMeasSave();
  }
  function fqMeasMedian(key) {
    const a = FQ_MEAS[key];
    if (!a || !a.length) return 0;
    const b = a.slice().sort((x, y) => x - y);
    return b[Math.floor(b.length / 2)];
  }
  function fqSampleSpeed() {
    if (FQ_OPT.sample === 0) return;
    const a = fqLiveAct();
    if (!a || !(a.tickIntervalSeconds > 0)) return;
    let base = a.baseIntervalSeconds;
    if (!(base > 0)) {                                  // 兜底：用当前物品的配方基础工时
      const rs = recipes[a.name || ''];
      if (rs && rs[0] && rs[0].sec > 0) base = rs[0].sec;
    }
    if (!(base > 0)) return;
    const key = a.craftingProfession ? 'p:' + a.craftingProfession
      : (a.skillType ? 's:' + (FQ_SKILL_CN[a.skillType] || a.skillType) : '');
    if (!key) return;
    fqMeasPush(key, base / a.tickIntervalSeconds);
  }
  function fqMeasTable() {
    const keys = Object.keys(FQ_MEAS).filter(k => (FQ_MEAS[k] || []).length);
    if (!keys.length) return '<div style="opacity:.55">还没有采样（做几件不同专业的东西就会自动记下来）</div>';
    return '<div style="display:grid;grid-template-columns:1fr auto auto;gap:2px 10px;margin:3px 0 2px">' +
      keys.map(k => {
        const f = fqMeasMedian(k);
        const label = k.slice(2);
        const nm = k[0] === 'p' ? ('专业 ' + label) : ('技能 ' + label);
        return '<span>' + nm + '</span><span style="font-variant-numeric:tabular-nums">×' + f.toFixed(2) + '</span>' +
          '<span style="opacity:.45">' + (FQ_MEAS[k] || []).length + ' 次</span>';
      }).join('') + '</div>';
  }
  /* ---------------- 功能开关（面板右上「设置」） ---------------- */
  const FQ_OPT_DEF = { sell: 1, growth: 1, capsule: 1, livebar: 1, liveFull: 0, revLine: 1, sample: 1, yld: 1, rmbar: 1, reso: 1 };
  const FQ_OPT = (() => {
    let v = {};
    try { v = JSON.parse(localStorage.getItem('fq_opt') || '{}') || {}; } catch (e) { v = {}; }
    return Object.assign({}, FQ_OPT_DEF, v);
  })();
  window.FQ_OPT = FQ_OPT;
  function fqOptSave() { try { localStorage.setItem('fq_opt', JSON.stringify(FQ_OPT)); } catch (e) {} }
  /* ---------------- 胶囊按专业配色 + 套装一致性提示 ---------------- */
  const FQ_CAP_COL = {
    '采矿': '#FFB020', '伐木': '#E6D24B', '采集': '#4ADE80', '钓鱼': '#58B6FF',
    '工匠': '#B07CFF', '锻造': '#FF6B4A', '裁缝': '#FF9ECD', '烹饪': '#FFA94D'
  };
  const FQ_CAP_KW = {
    '采矿': ['采矿', '矿工', '挖矿'],
    '伐木': ['伐木', '樵夫'],
    '采集': ['采集', '采药', '采摘', '收割'],
    '钓鱼': ['钓鱼', '渔'],
    '工匠': ['工匠'],
    '锻造': ['锻造', '铁匠'],
    '裁缝': ['裁缝', '缝纫'],
    '烹饪': ['烹饪', '厨师', '料理']
  };
  const FQ_WARN_COL = '#FF4D6D';
  const fqKeyCn = k => k[0] === 'g' ? k.slice(2) : (PROF[k.slice(2)] || k.slice(2));
  function fqProfOfName(lo) {
    if (!lo) return '';
    for (const p in FQ_CAP_KW) { if (FQ_CAP_KW[p].some(w => lo.indexOf(w) >= 0)) return p; }
    return '';
  }
  function fqCapMatch(key, lo) {
    if (!lo) return 0;                       // 没穿配装：不算不一致
    const cn = fqKeyCn(key), kw = FQ_CAP_KW[cn];
    if (!kw) return 0;
    return kw.some(w => lo.indexOf(w) >= 0) ? 1 : -1;
  }
  function fqCapColor(key) {          // 胶囊主色：永远跟着当前行动走
    if (CAP_CFG.autoColor === 0) return CAP_CFG.color || '#4ade80';
    return FQ_CAP_COL[fqKeyCn(key)] || CAP_CFG.color || '#4ade80';
  }
  function fqLoadoutColor(key, lo) {  // 只有套装对不上时，才给套装名单独上色
    if (CAP_CFG.autoColor === 0) return '';
    if (fqCapMatch(key, lo) >= 0) return '';
    const other = fqProfOfName(lo);
    return (other && FQ_CAP_COL[other]) || FQ_WARN_COL;
  }
  function fqCapTip(key, lo) {
    const cn = fqKeyCn(key);
    if (fqCapMatch(key, lo) >= 0) return '';
    return '\n⚠ 当前套装「' + lo + '」和 ' + cn + ' 对不上，颜色换成了套装自己的色；' +
      '套装名里带上「' + ((FQ_CAP_KW[cn] || [cn]).join(' / ')) + '」就能认出来';
  }
  /* ---------------- 使用说明页（左栏「帮助 · 使用说明」） ---------------- */
  const FQ_HELP_CSS = '<style>' +
    '#fq-grid.fq-grid-help{display:block;padding:12px 14px 24px;overflow-y:auto;background:#0c0f13}' +
    '#fq-grid.fq-grid-help .hp{max-width:720px;margin:0 auto;color:#c7d2de;font-size:12.5px;line-height:1.9}' +
    '#fq-grid.fq-grid-help .hp h3{margin:15px 0 5px;font-size:13px;color:#e8f0f9;font-weight:600;letter-spacing:.4px}' +
    '#fq-grid.fq-grid-help .hp h3:first-child{margin-top:0}' +
    '#fq-grid.fq-grid-help .hp ol,#fq-grid.fq-grid-help .hp ul{margin:4px 0;padding-left:18px}' +
    '#fq-grid.fq-grid-help .hp li{margin:3px 0;color:#aebbc9}' +
    '#fq-grid.fq-grid-help .hp b{color:#dce7f2;font-weight:600}' +
    '#fq-grid.fq-grid-help .hp .tip{padding:7px 10px;border-left:2px solid #3a4756;background:rgba(255,255,255,.03);' +
    'color:#96a4b2;font-size:12px;margin:7px 0;border-radius:0 6px 6px 0}' +
    '#fq-grid.fq-grid-help .hp code{padding:0 4px;border-radius:4px;background:rgba(255,255,255,.07);font-size:11.5px;color:#e2ebf5}' +
    '#fq-grid.fq-grid-help .hp .meas{display:grid;grid-template-columns:1fr auto auto;gap:2px 12px;margin:4px 0 6px;font-size:12px}' +
    '#fq-grid.fq-grid-help .hp .meas .d{opacity:.5}' +
    '@media (max-width:560px){#fq-grid.fq-grid-help{padding:10px 11px 28px}' +
    '#fq-grid.fq-grid-help .hp{font-size:12px;line-height:1.85}' +
    '#fq-grid.fq-grid-help .hp h3{font-size:12.5px}' +
    '#fq-grid.fq-grid-help .hp .meas{grid-template-columns:1fr auto;gap:2px 8px}}' +
    '#fq-grid.fq-grid-help .orow{display:flex;align-items:flex-start;gap:9px;padding:7px 0;border-bottom:1px dashed rgba(255,255,255,.06);cursor:pointer}' +
    '#fq-grid.fq-grid-help .orow:last-of-type{border-bottom:0}' +
    '#fq-grid.fq-grid-help .orow input{flex:none;width:16px;height:16px;margin:3px 0 0;accent-color:#4dd6b0;cursor:pointer}' +
    '#fq-grid.fq-grid-help .orow .ot{display:block;min-width:0}' +
    '#fq-grid.fq-grid-help .orow .ot b{display:block;color:#dce7f2;font-size:12.5px;font-weight:600}' +
    '#fq-grid.fq-grid-help .orow .ot i{display:block;font-style:normal;color:#8b98a6;font-size:11.5px;line-height:1.7}' +
    '#fq-grid.fq-grid-help .obtn{margin:4px 8px 0 0;padding:4px 11px;border-radius:7px;border:1px solid #38424d;' +
    'background:#1b232b;color:#9fb0c0;font-size:12px;cursor:pointer}' +
    '@media (max-width:560px){#fq-grid.fq-grid-help .orow input{width:18px;height:18px} }' +
    '</style>';
  function fqMeasGrid() {
    const keys = Object.keys(FQ_MEAS).filter(k => (FQ_MEAS[k] || []).length);
    if (!keys.length) return '<div class="tip">还没有采样。去游戏里做几件不同专业 / 采集的东西，这里会自动记下来。</div>';
    return '<div class="meas">' + keys.map(k => {
      const f = fqMeasMedian(k), label = k.slice(2);
      const nm = (k[0] === 'p' ? '专业 ' : '技能 ') + label;
      return '<span>' + nm + '</span><span><b>×' + f.toFixed(2) + '</b></span>' +
        '<span class="d">' + (FQ_MEAS[k] || []).length + ' 次</span>';
    }).join('') + '</div>';
  }
  function fqOptRow(id, label, desc, on) {
    return '<label class="orow"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '>' +
      '<span class="ot"><b>' + label + '</b><i>' + desc + '</i></span></label>';
  }
  function fqOptPage() {
    const o = FQ_OPT;
    const html = FQ_HELP_CSS + '<div class="hp">' +
      '<h3>模块开关</h3>' +
      fqOptRow('o-sell', '出售弹窗 · 建议参考价', '卖东西时在弹窗里给出保本 / 目标 / 抢单，并按你填的价反算日均', o.sell) +
      fqOptRow('o-growth', '制作弹窗 · 升级预估', '「开始制作 / 开始采集」弹窗里显示还需几次、大概多久', o.growth) +
      fqOptRow('o-cap', '行动条 · 升级胶囊', '贴着行动条的那颗小胶囊：目标等级、还需几次、折合时间', o.capsule) +
      fqOptRow('o-color', '胶囊 · 按专业自动配色', '胶囊主色跟当前行动走；套装对不上时只有胶囊里的套装名变套装色（警示红＝认不出套装名）；关掉就用你手动选的颜色', CAP_CFG.autoColor === 0 ? 0 : 1) +
      fqOptRow('o-live', '行动条 · 实测状态条', '胶囊旁那条灰字：实测秒数、总加速、药水摊销', o.livebar) +
      fqOptRow('o-reso', '行动条 · 共鸣胶囊', '实测条右边再挂一颗：当前专业带动的关联专业，各自升到下一级要多久（关联专业 ≥40 级才有共鸣）', o.reso) +
      fqOptRow('o-livefull', '实测状态条 · 显示完整明细', '默认只显示「6.1s/次 ×2.68 药 9/件」三个数，避免把游戏顶栏撑变形；打开后把每种药水的阶位和库存全列出来', o.liveFull) +
      fqOptRow('o-rmbar', '行动条 · 修复进度条不扫动', '浏览器开了「减少动效」时，游戏会把行动条动画时长压成 10 微秒，条一帧就满格。打开这个，脚本把游戏原本写的时长按原值写回去（只在检测到被压缩时才动手）', o.rmbar) +
      fqOptRow('o-rev', '卡片 · 售价 → 日净', '配方卡片底部那行「售价 xx → 日净 xx · 分净 xx」', o.revLine) +
      '<h3>计算口径</h3>' +
      fqOptRow('o-as', '自动套用实测加速', '当前在做的专业直接套游戏里的真实加速，不用手填', FQ_R9.autoSpeed) +
      fqOptRow('o-ac', '辅料 / 药水计入成本', '辅料按槽内首条计价，三瓶药水按每瓶 360 秒摊销', FQ_R9.autoCost) +
      fqOptRow('o-sa', '自动采样各专业加速', '做过就记，每项取最近 9 次中位数；关掉就只用你手填的值', o.sample) +
      fqOptRow('o-yld', '优先用游戏内产量读数', '读到「加速与产量明细」里的期望产出，或离线收益里的真实产出，就按它算单件耗时；15 分钟没新读数自动退回基础产量', o.yld) +
      '<h3>数据</h3>' +
      '<button id="o-meascal" type="button" class="obtn">清空加速采样</button>' +
      '<button id="o-measrun" type="button" class="obtn">清空手填材料价</button>' +
      '<button id="o-yldcal" type="button" class="obtn">清空产量读数</button>' +
      '<button id="o-mybcal" type="button" class="obtn">重新显示「记买入价」提醒</button>' +
      '<button id="o-mybclear" type="button" class="obtn">清空我的买入价记录</button>' +
      '<div class="tip">开关立刻生效，记在本机浏览器里（localStorage），换浏览器或清了缓存会回到默认全开。' +
      '顶部胶囊齿轮里的设置项和这里是同一套数据，改哪边都一样。</div>' +
      '<div class="tip">脚本 v' + FQ_VER + ' · 数据版本 ' + (DATA.meta.versions.recipes || '-') + '</div>' +
      '</div>';
    setTimeout(() => {
      const q = id => document.querySelector('#fq-grid #' + id);
      const bind = (id, fn) => { const el = q(id); if (el) el.onchange = ev => { fn(!!ev.target.checked); render(); }; };
      bind('o-sell', v => { FQ_OPT.sell = v ? 1 : 0; fqOptSave(); if (!v) document.querySelectorAll('#fq-sell').forEach(x => x.remove()); });
      bind('o-growth', v => { FQ_OPT.growth = v ? 1 : 0; fqOptSave(); if (!v) { const x = document.getElementById('fq-dlg-info'); if (x) x.remove(); } });
      bind('o-cap', v => { FQ_OPT.capsule = v ? 1 : 0; fqOptSave(); if (!v) { const c = document.querySelector('.fq-inlbar'); if (c) c.remove(); } else renderInline(); });
      bind('o-color', v => { CAP_CFG.autoColor = v ? 1 : 0; capSave(); try { renderInline(); } catch (e) {} });
      bind('o-live', v => { FQ_OPT.livebar = v ? 1 : 0; fqOptSave(); if (!v) document.querySelectorAll('.fq-livebar').forEach(x => x.remove()); else { try { renderInline(); } catch (e) {} } });
      bind('o-reso', v => { FQ_OPT.reso = v ? 1 : 0; fqOptSave(); if (!v) document.querySelectorAll('.fq-resobar').forEach(x => x.remove()); else { try { renderInline(); } catch (e) {} } });
      bind('o-livefull', v => { FQ_OPT.liveFull = v ? 1 : 0; fqOptSave(); try { renderInline(); } catch (e) {} });
      bind('o-rmbar', v => { FQ_OPT.rmbar = v ? 1 : 0; fqOptSave(); try { fqBarDurWatch(); } catch (e) {} });
      bind('o-rev', v => { FQ_OPT.revLine = v ? 1 : 0; fqOptSave(); });
      bind('o-sa', v => { FQ_OPT.sample = v ? 1 : 0; fqOptSave(); });
      bind('o-yld', v => { FQ_OPT.yld = v ? 1 : 0; fqOptSave(); try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {} });
      bind('o-as', v => { FQ_R9.autoSpeed = v; r9Save(); try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {} });
      bind('o-ac', v => { FQ_R9.autoCost = v; r9Save(); try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {} });
      const b1 = q('o-meascal');
      if (b1) b1.onclick = ev => {
        ev.preventDefault();
        FQ_MEAS = {}; fqMeasSave();
        try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
        b1.textContent = '已清空';
      };
      const b2 = q('o-measrun');
      if (b2) b2.onclick = ev => {
        ev.preventDefault();
        try { Object.keys(priceStore).forEach(k => delete priceStore[k]); LS.set('fq_prices', priceStore); } catch (e) {}
        try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
        b2.textContent = '已清空';
        render();
      };
      const b3 = q('o-yldcal');
      if (b3) b3.onclick = ev => {
        ev.preventDefault();
        Object.keys(FQ_YLD).forEach(k => delete FQ_YLD[k]);
        fqYldSave();
        try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
        b3.textContent = '已清空';
      };
      const b4 = q('o-mybcal');
      if (b4) b4.onclick = ev => {
        ev.preventDefault();
        try { localStorage.removeItem('fq_mybuy_hint_v3'); } catch (e) {}
        b4.textContent = '已重置，下次进游戏会再提一次';
      };
      const b5 = q('o-mybclear');
      if (b5) b5.onclick = ev => {
        ev.preventDefault();
        try { FQ_MYBUY = {}; localStorage.removeItem('fq_mybuy'); } catch (e) {}
        try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
        b5.textContent = '已清空';
        render();
      };
    }, 0);
    return html;
  }
  function fqHelpPage() {
    const html = FQ_HELP_CSS + '<div class="hp">' +

      '<h3>一、怎么用（三步）</h3>' +
      '<ol>' +
      '<li>左栏挑一个<b>专业</b>（工匠 / 锻造 / 裁缝 / 烹饪）或<b>采集技能</b>，中栏再挑类别或区域。</li>' +
      '<li>顶部填三个数：<b>目标日收益</b>（想一天净赚多少）、<b>有效小时</b>（一天实际干几小时）、<b>本专业加速%</b>（不填就按实测自动套）。</li>' +
      '<li>右边卡片上的金色数字，就是「这件该卖多少钱」；后面那个「日 xx」是这条配方按目标跑满一天的产量。</li>' +
      '</ol>' +
      '<div class="tip">想让数字准，关键是把「<b>全自产 / 材料外购</b>」选对：材料自己采就选全自产（只算工时），要去市场买就选材料外购（算买价）。行情里查不到的材料，点开卡片在详情里手填一个价。</div>' +

      '<h3>二、有些什么功能</h3>' +
      '<ul>' +
      '<li><b>目标反推单价</b>：给定日目标，直接算出每件保本价 / 目标价。</li>' +
      '<li><b>平均产量 / 保底产量</b>：采集和配方都有产量区间，保守就选保底。</li>' +
      '<li><b>加速</b>：按专业、技能、类别分别记；卡片上显示的是当前真正生效的那个百分比。</li>' +
      '<li><b>行情榜</b>：右上角按钮打开，10 分钟更新一次，可搜物品名。</li>' +
      '<li><b>成长页</b>：告诉你还差多少经验到下一级、按现在的速度要多久。</li>' +
      '<li><b>顶部胶囊</b>：挂在游戏界面上，显示专业、套装、目标等级和预计时间；点一下打开设置。</li>' +
      '<li><b>实测状态条</b>：默认贴在底部药水槽那一行右侧（药水槽没读到时才回顶栏），只写「秒/次 · 总加速 · 药水摊销」三个数，完整明细（每种药水的阶位、库存、剩余时间）收在悬停提示里；设置页可切回完整显示。</li>' +
      '<li><b>出售弹窗建议价</b>：卖东西时自动出现，给保本 / 目标 / 抢单三个价，还能按你填的价反算净利和折日均。</li>' +
      '<li><b>实测加速采样</b>：游戏里做过什么，就记下当时的真实倍率，下次直接用。</li>' +
      '<li><b>药水槽数据卡</b>：贴在药水槽那一行的数据卡，第一行给「共加速几倍 · 一小时做几次产物」，第二行给「日耗药水经济」和最早见底的那瓶还剩多久、几点用完；鼠标悬停（手机按住卡片 0.4 秒）能看每类药水剩几瓶、总共还能用多少小时、几点空。</li>' +
      '<li><b>共鸣胶囊</b>：实测条右边那颗，显示当前专业带动的关联专业到了几阶、每次拿多少共鸣经验、升到下一级还要多久。经验按「等级修正后、不含药水 / 祝福 / 渔舍加成」的基础经验算，跟游戏里「专业共鸣」的口径一致。</li>' +
      '<li><b>昼夜自动配色</b>：游戏切到日间模式时，顶部三颗胶囊和提示文字会自动压成同色相的深色，白底上照样看得清。</li>' +
      '<li><b>窗口与手机</b>：面板拖多窄都行，窄了自动变单列（专业 / 类别变成横向一排）；那几排筛选都能用鼠标滚轮左右滑；左上角「价」图标可以拖着走，松手不会误开面板；屏幕窄于 620px 自动全屏，字号只比桌面大一档。</li>' +
      '</ul>' +

      '<h3>三、数字怎么算出来的</h3>' +
      '<ul>' +
      '<li>单件工时 = <code>基础工时 ÷ (1 + 加速%) ÷ 产量</code></li>' +
      '<li>但优先用<b>游戏里的真实读数</b>：在线时读「加速与产量明细」的 <code>实际时间 ÷ 期望产出</code>；读不到就用<b>离线收益</b>的 <code>有效挂机 ÷ 产出件数</code>（不到 30 分钟的样本直接丢掉）；两样都没有才回落到基础产量。</li>' +
      '<li>日产量 = <code>有效小时 × 3600 ÷ 单件工时</code></li>' +
      '<li>每件目标价 = <code>目标日收益 ÷ 日产量 + 材料成本 + 药水辅料</code></li>' +
      '<li>材料成本取价顺序：<b>你手填的价 → 我自己最近一次买入价 → 交易行最近一次成交价 → 最低挂单价（现在买要付的）→ 市价估值 → 自己采的时间成本 → 同阶中位价 × 0.8 → 计 0 并标注</b>。卡片详情里每行材料后面都标了这一行用的是哪个口径（我的买入 / 成交 / 挂单 / 估值 / 工时 / 同阶估 / 无价），不会混着算。</li>' +
      '<li><b>「我的买入价」是怎么来的</b>：游戏「市场 → 我的挂单 / 历史」是你账号的私有数据，走实时连接下发，脚本拿不到连接内部；所以你在游戏里打开一次那个面板，脚本会自动把里面「买入」记录的价格抄下来记住（存在本机浏览器），之后材料成本优先按它算。没打开过的物品就退回交易行公开行情。还没记过时，顶栏会挂一条「记一下我的买入价」的提醒——开局两分钟后出现，一小时内最多提一次。</li>' +
      '<li>药水辅料 = <code>辅料首条市价 + 三瓶药水价 × 单件秒数 ÷ 360</code>（药水按每瓶 360 秒摊销）</li>' +
      '</ul>' +

      '<h3>四、出售弹窗里的三个价</h3>' +
      '<ul>' +
      '<li><b>保本</b> = (材料 + 药水辅料) ÷ 0.97 —— 扣掉 3% 手续费刚好不亏。</li>' +
      '<li><b>目标</b> = max((成本 + 这件该挣的钱) ÷ 0.97, 市价 × 0.98) —— 「这件该挣的钱」= 目标日收益 ÷ 86400 × 单件秒数，也就是这一件占掉的时间本该产出多少。</li>' +
      '<li><b>抢单</b> = 市价 × 0.95 —— 想快点出手就挂这个。</li>' +
      '<li><b>采集资源</b>没有材料：保本 = 自采工时按日目标折算 ÷ 0.97，建议 = 最近成交价（没有就市价），抢单不变。</li>' +
      '<li>下面那行会跟着你填的价格实时变：到手多少 / 折合日均多少 / 达成目标的百分之几。</li>' +
      '</ul>' +

      '<h3>五、各专业实测加速</h3>' +
      '<div class="tip">游戏同一时间只有一条行动条，脚本读不到你没做过的专业，所以只能「做过就记」。每项保留最近 9 次，取中位数。</div>' +
      fqMeasGrid() +
      '<button id="fq-hp-meascal" type="button" style="margin:2px 0 0;padding:3px 10px;border-radius:6px;' +
      'border:1px solid #38424d;background:#1b232b;color:#9fb0c0;font-size:12px;cursor:pointer">清空采样</button>' +

      '<h3>六、胶囊颜色与套装对应</h3>' +
      '<ul>' +
      '<li>胶囊颜色 = 当前在干的活：<b style="color:#FFB020">采矿 金</b>、<b style="color:#E6D24B">伐木 黄</b>、' +
      '<b style="color:#4ADE80">采集 绿</b>、<b style="color:#58B6FF">钓鱼 蓝</b>、<b style="color:#B07CFF">工匠 紫</b>、' +
      '<b style="color:#FF6B4A">锻造 红</b>、<b style="color:#FF9ECD">裁缝 粉</b>、<b style="color:#FFA94D">烹饪 橙</b>。</li>' +
      '<li>胶囊<b>主色永远是当前行动的颜色</b>。穿着的套装跟行动对不上时，只有胶囊里那个<b>套装名</b>单独变色：' +
      '变成套装自己专业的颜色（认不出是哪套就变警示红 <span style="color:#FF4D6D">#FF4D6D</span>）——' +
      '一段异色夹在同色文字里，就是「套装穿错了」的信号。</li>' +
      '</ul>' +
      '<div class="tip"><b>想让胶囊自动认套装，套装名里必须带专业关键词：</b><br>' +
      '伐木套要含「<b>伐木</b>」、矿工套要含「<b>矿工</b>」或「<b>采矿</b>」、采集套含「<b>采集 / 采药</b>」、' +
      '钓鱼套含「<b>钓鱼 / 渔</b>」、工匠套含「<b>工匠</b>」、锻造套含「<b>锻造 / 铁匠</b>」、' +
      '裁缝套含「<b>裁缝</b>」、烹饪套含「<b>烹饪 / 厨师 / 料理</b>」。名字不符合就会一直被当成「穿错」。</div>' +
      '<h3>七、几个限制，先说清楚</h3>' +
      '<ul>' +
      '<li>全部是本地计算，不联网、不上传，只读游戏自己已经加载的数据。</li>' +
      '<li>行情 10 分钟才刷一次，价格波动大的物品别踩着点挂。</li>' +
      '<li>产量带随机，日收益按平均或保底估，不可能 1 分不差。</li>' +
      '<li>产量读数要脚本自己读到才算数：在线读数 15 分钟过期，离线样本要你打开过「离线收益」页。读不到时会退回基础产量，界面上会标明用的是哪一种。</li>' +
      '<li>战斗掉落类材料没有稳定工时，会标「无法用时间换算」，这部分只能手填价。</li>' +
      '</ul>' +

      '<h3>八、更新说明（当前 v' + FQ_VER + '）</h3>' +
      '<ul>' +
      '<li><b>v1.15.40</b>：手机药水卡改成绝对定位塞进三格右侧空位，按剩余宽度自适应，末行轮播「哪瓶先空」。</li>' +
      '<li><b>v1.15.39</b>：买入价提醒改成一小时内最多一次（开局两分钟才出现），设置页可立刻重置。</li>' +
      '<li><b>v1.15.36</b>：顶栏加「记一下我的买入价」提醒；出售弹窗的保本行也标出材料取价口径。</li>' +
      '<li><b>v1.15.35</b>：成本可以用「我自己最近一次买入价」了——打开一次游戏的市场面板，脚本自动抄下买入记录并优先用它。</li>' +
      '<li><b>v1.15.34</b>：材料成本改取交易行最近一次成交价，其次最低挂单，行尾注明口径；手机补回共鸣胶囊。</li>' +
      '<li><b>v1.15.33</b>：手机端的药水卡压成三行短句，塞进三格右侧空白，去掉「共加速」。</li>' +
      '<li><b>v1.15.31</b>：药水卡的尺寸和字号加 !important 压住游戏规则，高度按内容写死，上下空白去掉。</li>' +
      '<li><b>v1.15.28</b>：这一栏改成只记大功能和修过的 bug。</li>' +
      '<li><b>v1.15.27</b>：胶囊悬停改用自绘浮层；药水卡缩小一档。</li>' +
      '<li><b>v1.15.26</b>：使用说明补齐新功能，新增本栏。</li>' +
      '<li><b>v1.15.25</b>：手机端字号调小一档。</li>' +
      '<li><b>v1.15.24</b>：修好面板拉窄后突然全屏、拖动浮标误开面板；筛选行可用滚轮横滑。</li>' +
      '<li><b>v1.15.23</b>：窄屏药水卡独占一行，长按看明细。</li>' +
      '<li><b>v1.15.22</b>：药水卡显示每类剩余时长和耗尽时刻。</li>' +
      '<li><b>v1.15.21</b>：日耗改称「日耗药水经济」；共鸣经验改用游戏基础经验口径。</li>' +
      '<li><b>v1.15.20</b>：药水卡文案微调。</li>' +
      '<li><b>v1.15.19</b>：顶栏胶囊等补上日间模式配色。</li>' +
      '</ul>' +
      '<div class="tip">只记新增功能和修复项，细节见 GitHub 仓库 README。</div>' +
      '</div>';
    setTimeout(() => {
      const b = document.querySelector('#fq-grid #fq-hp-meascal');
      if (b && !b._b) {
        b._b = 1;
        b.onclick = ev => {
          ev.preventDefault();
          FQ_MEAS = {}; fqMeasSave();
          try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
          const g = document.querySelector('#fq-grid');
          if (g) g.innerHTML = fqHelpPage();
        };
      }
    }, 0);
    return html;
  }
  function fqLiveAccP(pf) {
    if (!FQ_R9.autoSpeed) return null;
    const a = fqLiveAct();
    if (a && a.totalBonusPercent != null && a.craftingProfession === pf) return Math.round(a.totalBonusPercent * 100) / 100;
    const f = fqMeasMedian('p:' + pf);
    if (f > 1) return Math.round((f - 1) * 10000) / 100;
    return null;
  }
  function fqLiveAccS(sk) {
    if (!FQ_R9.autoSpeed) return null;
    const a = fqLiveAct();
    if (a && a.totalBonusPercent != null && FQ_SKILL_CN[a.skillType] === sk) return Math.round(a.totalBonusPercent * 100) / 100;
    const f = fqMeasMedian('s:' + sk);
    if (f > 1) return Math.round((f - 1) * 10000) / 100;
    return null;
  }
  const fqPct = v => { const x = v * 100; return (Math.abs(x - Math.round(x)) < .05 ? String(Math.round(x)) : x.toFixed(1)) + '%'; };
  const fqMMSS = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function fqLiveParts() {
    const a = fqLiveAct(), pots = fqPots(), out = [];
    if (a && a.tickIntervalSeconds > 0) {
      out.push('实测 ' + a.tickIntervalSeconds.toFixed(1) + 's/次');
      if (a.totalBonusPercent != null) out.push('加速 ×' + (1 + a.totalBonusPercent / 100).toFixed(2));
    }
    for (const k of FQ_POT_KINDS) {
      const p = pots[k];
      if (!p) continue;
      const b0 = FQ_POT_TBL[k].bonus[p.tier - 1] || 0;
      let s = FQ_POT_TBL[k].label + 'T' + p.tier + (b0 > 0 ? ' +' + fqPct(b0) : '');
      const tl = fqTiles()[k];
      if (tl && tl.count > 0) s += ' ' + fmt(tl.count) + '瓶';
      if (tl && tl.left > 0) s += '（这瓶剩' + Math.round(tl.left) + 's）';
      if (p.auto) { if (p.left > 0 && !(tl && tl.left > 0)) s += ' 剩' + fqMMSS(p.left); }
      else s += '（手设）';
      out.push(s);
    }
    const sec = (a && a.tickIntervalSeconds) || 0;
    if (sec > 0) {
      const pp = FQ_POT_KINDS.reduce((s2, k) => s2 + fqPotCost(k), 0);
      if (pp > 0) out.push('药水 ' + fmtMoney(pp * sec / fqPotDur()) + '/件');
    }
    return out;
  }
  /* ---- 找「当前活动的药水槽那一行」：只认「剩余秒 × 剩余瓶数 + 药水名」的格子，且必须贴在主内容区下半屏 ---- */
  let fqPHostEl = null, fqPHTiles = [], fqPHostT = 0;
  function fqPotHostAlive() {
    if (!fqPHostEl || !fqPHostEl.isConnected || !fqPHTiles.length) return false;
    const r = fqPHostEl.getBoundingClientRect();
    if (r.width < 180 || r.height < 20 || r.height > (fqNarrow() ? 340 : 170)) return false;   // 被游戏重排成怪形状就重找（手机上卡片会占一行，容器自然更高）
    let n = 0;
    for (let i = 0; i < fqPHTiles.length; i++) if (fqPHostEl.contains(fqPHTiles[i])) n++;
    return n >= Math.min(2, fqPHTiles.length);
  }
  function fqPotHost() {
    if (fqPotHostAlive()) return fqPHostEl;                 // 格子和容器都还在，直接复用
    fqPHostEl = null; fqPHTiles = [];
    const now = Date.now();
    if (now - fqPHostT < 1500) return null;                  // 刚扫过没找到，1.5 秒后再扫，别每帧翻 DOM
    fqPHostT = now;
    // ① 游戏自己的药水槽容器（.potion-slots-content 是横排那一行，卡片接在格子后面）
    try {
      const cont = document.querySelector('.potion-slots-content') || document.querySelector('.potion-slots-wrapper');
      if (cont) {
        const ws = cont.querySelectorAll('.potion-slot-wrap');
        if (ws.length) { fqPHostEl = cont; fqPHTiles = Array.prototype.slice.call(ws); return cont; }
      }
    } catch (e) {}
    const H = window.innerHeight, W = window.innerWidth, box = [];
    try {
      const all = document.querySelectorAll('div,span,li,a,button');
      for (let i = all.length - 1; i >= 0; i--) {
        const el = all[i];
        if (el.childElementCount > 6) continue;
        const t = String(el.textContent || '').replace(/\s+/g, '');
        if (t.length > 16) continue;
        if (!/(\d[\d.,]*[KM]?)[×x](\d[\d.,]*[KM]?)\D{0,4}(鱼饼|鱼干|鱼露|鱼油)$/.test(t)) continue;  // 只认药水格子本身（名字前可有「初级/传说」这类前缀）
        const r = el.getBoundingClientRect();
        if (r.width < 24 || r.height < 24 || r.height > (fqNarrow() ? 176 : 130)) continue;
        if (r.top < H * (fqNarrow() ? 0.32 : 0.5) || r.left > W * 0.62) continue;   // 只要主内容区下半屏，别被左栏/右栏的名字带跑
        box.push({ el: el, top: Math.round(r.top), h: r.height });
      }
      if (!box.length) return null;
      // 同一条水平线（top 差 ≤ 8px）里格子最多的那一行＝药水槽
      let row = null;
      for (let i = 0; i < box.length; i++) {
        const g = [];
        for (let j = 0; j < box.length; j++) if (Math.abs(box[j].top - box[i].top) <= 8) g.push(box[j]);
        if (!row || g.length > row.length) row = g;
      }
      if (!row || !row.length) return null;
      // 只挂着一瓶时也认，但得更靠底部，免得把交易行/背包里的同名单据当药水槽
      if (row.length === 1 && row[0].top < H * 0.6) return null;
      let hh = 0;
      for (let i = 0; i < row.length; i++) hh = Math.max(hh, row[i].h);
      let best = null, el = row[0].el;
      const need = Math.min(2, row.length);                    // 只有一瓶时，包住它自己就够
      for (let k = 0; k < 7 && el && el.parentElement; k++) {
        el = el.parentElement;
        let n = 0;
        for (let j = 0; j < row.length; j++) if (el.contains(row[j].el)) n++;
        if (n < need) continue;
        const r = el.getBoundingClientRect();
        if (r.height > hh * 2.4) break;                        // 再往上一变大盒子就停，别把整页当宿主
        if (!best || r.height < best.h) best = { el: el, h: r.height };
      }
      if (best) { fqPHostEl = best.el; fqPHTiles = row.map(b => b.el); }
    } catch (e) {}
    return fqPHostEl;
  }
  let fqTipEl = null, fqTipShowT = 0, fqTipHideT = 0;
  // 手机 / 窄窗：药水槽那一行放不下一张侧边卡，改成单独占一行
  function fqNarrow() {
    const w = window.innerWidth || 999;
    if (w < 620) return true;
    try { if (window.matchMedia && window.matchMedia('(pointer:coarse)').matches && w < 900) return true; } catch (e) {}
    return false;
  }
  // 日间 / 夜间：先看游戏那颗「主题：夜间（点击切换）」按钮在说哪个，读不到再看页面背景亮度
  function fqLightMode() {
    try {   // ① 最准：游戏自己在 <html data-theme="dark|light"> 上标着
      const dt = String(document.documentElement.getAttribute('data-theme') ||
        (document.body && document.body.getAttribute('data-theme')) || '').toLowerCase();
      if (dt === 'light' || dt === 'day') return true;
      if (dt === 'dark' || dt === 'night') return false;
    } catch (e) {}
    try {   // ② 再看那颗「主题：夜间（点击切换）」按钮现在说哪个
      const all = document.querySelectorAll('button[title],button[aria-label]');
      for (let i = 0; i < all.length; i++) {
        const s = String(all[i].getAttribute('title') || '') + String(all[i].getAttribute('aria-label') || '');
        if (s.indexOf('主题') < 0) continue;
        if (/夜间|黑暗|暗色|night/i.test(s)) return false;
        if (/白天|日间|亮色|明亮|light/i.test(s)) return true;
      }
    } catch (e) {}
    try {
      const els = [document.body, document.getElementById('app'), document.documentElement];
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const bg = String(getComputedStyle(el).backgroundColor || '');
        const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
        if (!m) continue;
        const a = m[4] == null ? 1 : parseFloat(m[4]);
        if (a < 0.25) continue;                       // 透明的大多只是壳子，继续往上找
        const L = (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255;
        return L > 0.55;
      }
    } catch (e) {}
    try {   // ③ 实在读不到底色，就看文字色：日间页文字偏深、夜间偏浅
      const col = String(getComputedStyle(document.body).color || '');
      const m2 = col.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m2) {
        const Lt = (0.299 * +m2[1] + 0.587 * +m2[2] + 0.114 * +m2[3]) / 255;
        return Lt < 0.5;
      }
    } catch (e) {}
    return false;
  }
  // 把一颗「深色背景上好看」的颜色，在日间模式下压暗成浅底也看得清的同色相版本
  function fqForBg(hex, light) {
    if (!light) return hex;
    const m = String(hex || '').match(/^#?([0-9a-f]{6})$/i);
    if (!m) return hex;
    const n = parseInt(m[1], 16);
    const r0 = (n >> 16) & 255, g0 = (n >> 8) & 255, b0 = n & 255;
    const mx = Math.max(r0, g0, b0), mn = Math.min(r0, g0, b0);
    let h = 0, s = 0;
    const l0 = (mx + mn) / 510;
    if (mx !== mn) {
      const d = mx - mn;
      s = l0 > .5 ? d / (510 - mx - mn) : d / (mx + mn);
      if (mx === r0) h = (g0 - b0) / d + (g0 < b0 ? 6 : 0);
      else if (mx === g0) h = (b0 - r0) / d + 2;
      else h = (r0 - g0) / d + 4;
      h /= 6;
    }
    const l = 0.33, ss = Math.max(0.55, s);
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < .5 ? l * (1 + ss) : l + ss - l * ss, p = 2 * l - q;
    const to = t => Math.round(hue2rgb(p, q, t) * 255);
    return '#' + [to(h + 1 / 3), to(h), to(h - 1 / 3)].map(v => ('0' + v.toString(16)).slice(-2)).join('');
  }
  /* ---- 我自己的买入价 ----
     游戏「我的挂单 / 历史」是登录态私有数据，走 SignalR 实时连接，脚本拿不到连接内部；
     所以在你自己打开那个面板时把列表抄一遍记下来，成本优先按「我最近一次买入」算。 */
  const FQ_MYBUY_KEY = 'fq_mybuy';
  var FQ_MYBUY = {};
  try { FQ_MYBUY = JSON.parse(localStorage.getItem(FQ_MYBUY_KEY) || '{}') || {}; } catch (e) { FQ_MYBUY = {}; }
  function fqGoldNum(s) {
    const m = String(s || '').trim().match(/^([\d.]+)\s*([KMB])?$/i);
    if (!m) return 0;
    const v = parseFloat(m[1]);
    if (!(v > 0)) return 0;
    const u = (m[2] || '').toUpperCase();
    return v * (u === 'B' ? 1e9 : u === 'M' ? 1e6 : u === 'K' ? 1e3 : 1);
  }
  function fqMyBuySave() { try { localStorage.setItem(FQ_MYBUY_KEY, JSON.stringify(FQ_MYBUY)); } catch (e) {} }
  // 扫「我的挂单」面板：internalText 每个可视行就是一条记录，形如
  //   买入 初味焦晶 4M 1/1 60 天    /    买入 海龙 600 1K 已成交
  function fqMyBuyScan() {
    let root = null, best = 1e9;
    const cands = document.querySelectorAll('div,section,main');
    for (let i = 0; i < cands.length; i++) {
      const el = cands[i], t = String(el.innerText || '');
      if (t.indexOf('我的挂单') < 0) continue;
      if (t.length >= best || t.length > 8000) continue;
      best = t.length; root = el;                          // 取最靠内层（文本最短）的那个
    }
    if (!root) return 0;
    const lines = String(root.innerText || '').split('\n');
    // 价格 ＝ 类型后面第一个「纯数字 / 4M / 2.85M」的片段；名字是它前面那些片段
    // （「厨师手套 +10」这种名字里的 +10 不算价）
    const parse = one => {
      const tk = one.replace(/\s+/g, ' ').trim().split(' ');
      if (!/^(买入|買入)$/.test(tk[0])) return null;
      let pi = -1;
      for (let i = 1; i < tk.length; i++) { if (fqGoldNum(tk[i]) > 0) { pi = i; break; } }
      if (pi < 2) return null;
      const nm = tk.slice(1, pi).join(' ').replace(/\s*[×xX]\s*\d+$/, '').trim();
      if (!nm || nm.length > 24) return null;
      return { nm: nm, p: fqGoldNum(tk[pi]) };
    };
    let n = 0;
    for (let i = 0; i < lines.length; i++) {
      const head = lines[i].replace(/\s+/g, ' ').trim();
      if (!/^(买入|買入)/.test(head)) continue;
      let hit = parse(head);
      // 有的表把每列渲染成独立 block（一行一个格子）：把后面几行接上再解析
      let merged = head;
      for (let k = 1; !hit && k <= 4 && i + k < lines.length; k++) {
        merged += ' ' + lines[i + k].replace(/\s+/g, ' ').trim();
        hit = parse(merged);
      }
      if (!hit || !(hit.p > 0)) continue;
      const rec = FQ_MYBUY[hit.nm];
      if (!rec || !(rec.p > 0)) { FQ_MYBUY[hit.nm] = { p: hit.p, at: Date.now() }; n++; }
    }
    if (n) fqMyBuySave();
    return n;
  }
  let FQ_MYBUY_CLICK = 0;
  try {
    document.addEventListener('click', ev => {
      const tg = ev.target && ev.target.closest ? ev.target.closest('button,[role=tab],a,span,li') : null;
      const s = tg ? String(tg.innerText || '').slice(0, 24) : '';
      if (!/我的挂单|市场|交易/.test(s)) return;
      const now = Date.now();
      if (now - FQ_MYBUY_CLICK < 600) return;
      FQ_MYBUY_CLICK = now;
      setTimeout(() => { try { fqMyBuyScan(); } catch (e) {} }, 700);
      setTimeout(() => { try { fqMyBuyScan(); } catch (e) {} }, 1900);
    }, true);
  } catch (e) {}
  function fqRenderLiveChip(topHost) {
    const cur = document.querySelectorAll('.fq-livebar');
    if (fqTipEl && fqTipEl._for && !fqTipEl._for.isConnected) fqTipHideNow();   // 卡片被游戏刷掉时，浮层也跟着收
    if (FQ_OPT.livebar === 0) { for (const c of cur) c.remove(); return; }
    const parts = fqLiveParts();
    if (!parts.length) { for (const c of cur) c.remove(); return; }
    // 位置：只贴在「当前活动的药水槽那一行」右侧；找不到就不显示，绝不挂到顶栏或别处
    const host = fqPotHost();
    if (!host) { for (const c of cur) c.remove(); return; }
    // 手机上一行放不下三格 + 一张卡：允许换行，卡片自己占满下面一整行
    try {
      const nar0 = fqNarrow();
      // 手机上也保持一行：三格药水在左，卡片绝对定位到这一行的右侧空位（不参与换行，也不怕游戏重置 flex-wrap）
      if (nar0) {
        host.style.position = 'relative';
        host.style.overflow = 'visible';               // 药水槽自己可能 overflow:hidden，绝对定位的卡会被切掉
      } else {
        host.style.flexWrap = '';
        host.style.overflow = '';
      }
    } catch (e) {}
    const a0 = fqLiveAct();
    const sec0 = (a0 && a0.tickIntervalSeconds > 0) ? a0.tickIntervalSeconds : 0;
    if (!(sec0 > 0)) { for (const c of cur) c.remove(); return; }   // 没在采集/制作时这一格没意义，收起来
    const mode = 'card';
    let chip = null;
    for (const c of cur) { if (c.parentElement === host && c._mode === mode) chip = c; else c.remove(); }
    if (!chip) {
      chip = document.createElement('span');
      chip.className = 'fq-livebar';
      chip._mode = mode;
      chip.onclick = ev => {
        ev.preventDefault(); ev.stopPropagation();
        if (chip._fqBlock) { chip._fqBlock = 0; return; }   // 长按看过明细，这一下不算点击
        openSettings(); fqSettingsAppend();
      };
      host.appendChild(chip);
    }
    // 手机上没法悬停：按住卡片 0.4 秒弹明细，松手后浮层留着，点浮层收掉
    if (!chip._fqTouch) {
      chip._fqTouch = 1;
      let tt = 0, lt = 0;
      chip.addEventListener('touchstart', () => {
        tt = Date.now(); clearTimeout(lt);
        lt = setTimeout(() => { chip._fqBlock = 1; if (chip._full) fqTipShow(chip, chip._full); }, 400);
      }, { passive: true });
      chip.addEventListener('touchmove', () => clearTimeout(lt), { passive: true });
      chip.addEventListener('touchend', () => {
        clearTimeout(lt);
        if (Date.now() - tt > 380) { chip._fqBlock = 1; setTimeout(() => { chip._fqBlock = 0; }, 700); }
      }, { passive: true });
    }
    const mul0 = (a0 && a0.totalBonusPercent != null) ? 1 + a0.totalBonusPercent / 100 : 0;
    const pp0 = sec0 > 0 ? FQ_POT_KINDS.reduce((s, k) => s + fqPotCost(k), 0) : 0;
    // 五瓶药水各自的「每瓶成本」与口径（自制 or 市价），卡片和悬停都用这份
    const potK = FQ_POT_KINDS, pc0 = {}, potInfo = [];
    let ownN = 0, useN = 0;
    if (sec0 > 0) potK.forEach(k => {
      const it = fqPotCostInfo(k);
      pc0[k] = it;
      if (it.v > 0) { useN++; if (it.own) ownN++; }
      const p = fqPots()[k], tf = fqTiles()[k];
      if (p && it.v > 0) {
        const leftS = fqPotLeftSec(tf);
        potInfo.push(FQ_POT_TBL[k].label + 'T' + p.tier + ' ' + fmtMoney(it.v) + '/瓶' + (it.own ? '（自制）' : '（市价）') +
          (leftS > 0
            ? (tf.count > 0 ? ' · 剩 ' + tf.count + ' 瓶共 ' + fqSpan(leftS) : ' · 这瓶还剩 ' + fqSpan(leftS)) + '，' + fqWhen(leftS) + ' 用完'
            : ''));
      }
    });
    const potBot = Math.round(86400 / fqPotDur());   // 一天要喝几瓶（360 秒一瓶＝240 瓶）
    const costD = pp0 > 0 ? pp0 * potBot : 0;      // 药水按时间烧：一瓶 300 秒，一天 288 瓶
    const tag = costD > 0 ? (ownN >= useN ? '自制' : (ownN > 0 ? '混合' : '市价')) : '';
    let html;
    const LM = fqLightMode();     // 日间模式要换一套配色，不然浅底浅字糊成一片
    const C = LM
      ? { fg: '#3d4854', main: '#141d26', sub: '#5f6b78', gold: '#9a6a12', pillBg: 'rgba(154,106,18,.13)', pillFg: '#855b0c',
          green: '#127a4d', bg: 'rgba(255,255,255,.94)', bgH: '#ffffff',
          ring: 'inset 0 0 0 1px rgba(18,30,45,.16), 0 1px 3px rgba(16,26,40,.10)' }
      : { fg: '#c7d3e0', main: '#eaf2fb', sub: '#8b98a6', gold: '#f2c96d', pillBg: 'rgba(242,201,109,.13)', pillFg: '#e0b95f',
          green: '#7ee2a8', bg: 'rgba(255,255,255,.05)', bgH: 'rgba(255,255,255,.085)',
          ring: 'inset 0 0 0 1px rgba(255,255,255,.075)' };
    // 手机上药水格右侧剩多少像素：卡片就用这么多宽（旋转/改窗口尺寸后会重算）
    let availW = 0;
    try {
      if (fqNarrow()) {
        const ws = host.querySelectorAll('.potion-slot-wrap');
        const lastEl = ws.length ? ws[ws.length - 1] : null;
        const lr = lastEl ? lastEl.getBoundingClientRect() : null;
        if (lr) availW = Math.max(56, Math.round(window.innerWidth - lr.right - 14));
      }
    } catch (e) {}
    if (mode === 'card' && sec0 > 0) {
      // 左边格子里系统已经写了药水名 / 库存 / 阶位 / 单价，这里一个字都不重复，
      // 只放系统算不出来的派生数：单次耗时、总加速、每件药水摊销、每件产量、每小时件数与药水开支
      const yl = (a0 && a0.name) ? fqYieldLive(a0.name) : null;
      const y0 = (yl && yl.y > 0) ? yl.y : 0;
      const perH = 3600 / sec0;                       // 每小时能做多少次
      // 药水存量还能顶多久：取最快见底的那一类，报「X 天 Y 小时 · 几月几号几点用完」
      const tl0 = fqTiles();
      let minS = 0, minNm = '';
      FQ_POT_KINDS.forEach(k => {
        const s = fqPotLeftSec(tl0[k]);
        if (s > 0 && (!minS || s < minS)) { minS = s; minNm = FQ_POT_TBL[k].label; }
      });
      // 手机窄卡：三格药水轮换，每次刷新换一格，报「哪瓶 · 几号几点空」
      const rot = [];
      FQ_POT_KINDS.forEach(k => {
        const s2 = fqPotLeftSec(tl0[k]);
        if (s2 > 0) rot.push({ nm: FQ_POT_TBL[k].label, s: s2 });
      });
      const rotPick = rot.length ? rot[Math.floor(Date.now() / 4000) % rot.length] : null;
      const nar = fqNarrow();
      if (nar) {
        // 手机上三格已经占掉大半行，右边只剩百来像素：去掉「共加速」（进度条上本来就有倍率），
        // 压成三行短句（次数 / 日耗 / 哪瓶先空），整块塞进三格右侧的空位
        const row = 'display:block !important;white-space:nowrap !important;overflow:hidden !important;' +
                    'text-overflow:ellipsis !important;line-height:12.5px !important;';
        html =
          '<span style="' + row + 'font-size:9.5px;color:' + C.sub + '"><b style="font-weight:700;color:' + C.main + '">' +
            Math.round(perH) + '</b> 次/时</span>' +
          '<span style="' + row + 'font-size:9.5px;color:' + C.sub + '"><b style="font-weight:700;color:' + C.gold + '">' +
            (costD > 0 ? fmtMoney(costD) : '—') + '</b>/日' +
            (tag ? '<i style="font-style:normal;margin-left:2px;padding:0 2px;border-radius:3px;background:' + C.pillBg +
              ';color:' + C.pillFg + ';font-size:7px;line-height:10px">' + tag + '</i>' : '') + '</span>' +
          (rotPick
            ? '<span style="' + row + 'font-size:9.5px;color:' + C.sub + '">' + rotPick.nm +
                ' <b style="font-weight:700;color:' + C.green + '">' + fqWhen(rotPick.s) + '</b></span>'
            : '');
      } else {
      html =
        '<span style="display:flex;align-items:baseline;gap:6px;white-space:nowrap;font-size:10px;color:' + C.fg + '">' +
          '<span>共加速 <b style="font-size:12.5px;font-weight:700;color:' + C.green + ';letter-spacing:.2px">' +
            (mul0 ? mul0.toFixed(2) : '—') + '</b> 倍</span>' +
          '<span style="margin-left:auto">一小时做 <b style="font-size:12px;font-weight:700;color:' + C.main + '">' +
            Math.round(perH) + '</b> 次产物</span>' +
        '</span>' +
        '<span style="display:flex;align-items:baseline;gap:5px;white-space:nowrap;font-size:9.5px;margin-top:2px;color:' + C.sub + '">' +
          (costD > 0
            ? '<span>日耗药水经济</span><b style="font-size:10.5px;font-weight:700;color:' + C.gold + '">' + fmtMoney(costD) + '</b>' +
              '<span style="margin-left:auto;padding:0 4px;border-radius:4px;background:' + C.pillBg + ';color:' + C.pillFg + ';font-size:9px;line-height:13px">' + tag + '</span>'
            : '<span>没用药水</span>') +
        '</span>' +
        (minS > 0
          ? '<span style="display:flex;align-items:baseline;gap:4px;white-space:nowrap;font-size:9.5px;margin-top:2px;color:' + C.sub + '">' +
              '<span>最早见底 ' + minNm + '</span>' +
              '<b style="font-size:10.5px;font-weight:700;color:' + C.green + '">' + fqSpan(minS) + '</b>' +
              '<span style="margin-left:auto;color:' + C.fg + '">' + fqWhen(minS) + ' 空</span>' +
            '</span>'
          : '');
      }
    } else {
      let txt = parts.join(' · ');
      if (!FQ_OPT.liveFull) {
        const sh = [];
        if (sec0) sh.push(sec0.toFixed(1) + 's/次');
        if (mul0) sh.push('×' + mul0.toFixed(2));
        if (pp0 > 0) sh.push('药 ' + fmtMoney(pp0 * sec0 / 360) + '/件');
        if (sh.length) txt = sh.join(' ');
      }
      html = escHtml(txt);
    }
    if (!chip._styled || chip._lm !== LM || chip._nar !== fqNarrow() || chip._sv !== 5 || chip._aw !== availW) {
      chip._styled = 1;
      chip._lm = LM;
      chip._nar = fqNarrow();
      chip._sv = 5;
      chip._aw = availW;
      // 游戏对药水槽里的元素有自己的排版规则，尺寸/字号一律加 !important 压住（background 不加，免得悬停变色失效）
      chip.style.cssText = mode === 'card'
        ? (chip._nar
            ? 'display:flex !important;flex-direction:column !important;justify-content:center !important;box-sizing:border-box !important;' +
              'position:absolute !important;right:4px !important;top:50% !important;transform:translateY(-50%) !important;' +
              'margin:0 !important;padding:3px 5px !important;' +
              'width:' + (availW ? availW + 'px' : 'auto') + ' !important;min-width:0 !important;max-width:42% !important;min-height:0 !important;' +
              'border-radius:8px;background:' + C.bg + ';box-shadow:' + C.ring + ';' +
              'font:9px/1.35 "PingFang SC","Microsoft YaHei",system-ui,sans-serif !important;color:' + C.fg + ';cursor:pointer;' +
              'font-variant-numeric:tabular-nums;overflow:hidden !important;align-self:center !important;' +
              'height:fit-content;transition:background .12s'
            : 'display:inline-flex !important;flex-direction:column !important;justify-content:center !important;box-sizing:border-box !important;' +
              'margin-left:8px !important;padding:5px 9px !important;min-width:168px !important;max-width:256px !important;min-height:0 !important;' +
              'border-radius:9px;background:' + C.bg + ';box-shadow:' + C.ring + ';' +
              'font:10px/1.4 "PingFang SC","Microsoft YaHei",system-ui,sans-serif !important;color:' + C.fg + ';cursor:pointer;' +
              'font-variant-numeric:tabular-nums;overflow:hidden !important;flex:0 1 auto !important;align-self:center !important;' +
              'height:fit-content;max-height:none;transition:background .12s')
        : 'display:inline-flex;align-items:center;gap:6px;margin-left:10px;padding:1px 7px;border-radius:999px;' +
          'background:' + C.bg + ';font-size:11px;line-height:1.6;white-space:nowrap;color:' + C.fg + ';cursor:pointer;' +
          'font-variant-numeric:tabular-nums;max-width:260px;overflow:hidden;text-overflow:ellipsis;' +
          'flex:0 0 auto;align-self:center';
      chip.onmouseenter = () => { chip.style.background = C.bgH; };
      chip.onmouseleave = () => { chip.style.background = C.bg; };
    }
    const full = parts.join('\n') +
      (potInfo.length
        ? '\n\n—— 药水（一瓶顶 ' + fqPotDur() + ' 秒，一天 ' + potBot + ' 瓶）——\n' + potInfo.join('\n') +
          (costD > 0 ? '\n日耗药水经济 ' + fmtMoney(costD) + '（' + tag + '）' : '')
        : '') +
      '\n\n（点一下卡片打开设置）';
    if (chip._html !== html) { chip.innerHTML = html; chip._html = html; }
    chip._full = full;
    if (chip.hasAttribute('title')) chip.removeAttribute('title');   // 原生 title 太慢、一动就跑，改用下面自己的浮层
    fqTipBind(chip);
    if (fqTipEl && fqTipEl.style.display === 'block' && fqTipEl._for === chip) fqTipEl.textContent = full;   // 重算后同步更新
    // 药水槽那一行的 flex / grid 会把卡片拉成整行高，上下留一大片空白：按内容实测把高度写死
    try {
      if (!chip._hRaf) chip._hRaf = requestAnimationFrame(() => {
        chip._hRaf = 0;
        let h = 0;
        for (let i = 0; i < chip.children.length; i++) h += chip.children[i].offsetHeight || 0;
        if (h > 0) {
          const padV = chip._nar ? 8 : 10;             // 上下内边距各一半
          const want = Math.round(h + padV) + 'px';
          if (chip._hWant !== want) {
            chip._hWant = want;
            const st = chip.style;
            st.setProperty('height', want, 'important');
            st.setProperty('min-height', '0', 'important');
            st.setProperty('max-height', want, 'important');
            st.setProperty('padding', chip._nar ? '4px 7px' : '5px 9px', 'important');
            st.setProperty('line-height', chip._nar ? '1.35' : '1.4', 'important');
          }
        }
      });
    } catch (e) {}
  }
  /* ---- 自定义浮层：慢慢看、能选中、鼠标移进去不消失 ---- */
  function fqTipEnsure() {
    if (fqTipEl && fqTipEl.isConnected) return fqTipEl;
    const d = document.createElement('div');
    d.id = 'fq-tip';
    d.style.cssText = 'position:fixed;z-index:2147483000;max-width:370px;min-width:190px;padding:10px 12px;border-radius:10px;' +
      'background:rgba(13,18,24,.975);color:#d9e5f1;font:11.5px/1.8 -apple-system,"Microsoft YaHei",sans-serif;' +
      'box-shadow:0 12px 34px rgba(0,0,0,.62),inset 0 0 0 1px rgba(255,255,255,.11);white-space:pre-line;display:none;' +
      'pointer-events:auto;user-select:text;cursor:default';
    d.addEventListener('mouseenter', () => { clearTimeout(fqTipHideT); });
    d.addEventListener('mouseleave', () => fqTipHide());
    d.addEventListener('click', () => fqTipHideNow());
    document.body.appendChild(d);
    fqTipEl = d;
    return d;
  }
  function fqTipShow(anchor, text) {
    const d = fqTipEnsure();
    d.textContent = text || '';
    d._for = anchor;
    // 浮层配色跟页面走：日间浅底深字，夜间深底浅字
    if (fqLightMode()) {
      d.style.background = 'rgba(255,255,255,.985)';
      d.style.color = '#2f3b47';
      d.style.boxShadow = '0 12px 34px rgba(16,26,40,.20), inset 0 0 0 1px rgba(16,26,40,.13)';
    } else {
      d.style.background = 'rgba(13,18,24,.975)';
      d.style.color = '#d9e5f1';
      d.style.boxShadow = '0 12px 34px rgba(0,0,0,.62), inset 0 0 0 1px rgba(255,255,255,.11)';
    }
    d.style.display = 'block';
    const r = anchor.getBoundingClientRect();
    const tw = d.offsetWidth, th = d.offsetHeight;
    const vw = window.innerWidth, vh = window.innerHeight;
    let left = Math.max(8, Math.min(r.left, vw - tw - 8));
    let top = r.bottom + 8;
    if (top + th > vh - 8) top = Math.max(8, r.top - th - 8);
    d.style.left = Math.round(left) + 'px';
    d.style.top = Math.round(top) + 'px';
  }
  function fqTipHide() {
    clearTimeout(fqTipHideT);
    fqTipHideT = setTimeout(() => { if (fqTipEl) fqTipEl.style.display = 'none'; }, 420);
  }
  function fqTipHideNow() { clearTimeout(fqTipHideT); if (fqTipEl) fqTipEl.style.display = 'none'; }
  function fqTipBind(chip) {
    if (chip._tipB) return;
    chip._tipB = 1;
    chip.addEventListener('mouseenter', () => {
      clearTimeout(fqTipShowT); clearTimeout(fqTipHideT);
      fqTipShowT = setTimeout(() => { try { fqTipShow(chip, chip._full || ''); } catch (e) {} }, 150);
    });
    chip.addEventListener('mouseleave', () => { clearTimeout(fqTipShowT); fqTipHide(); });
  }
  // 药水槽那一行会被游戏重渲染，芯片被冲掉时得自己补回去（顶栏的观察器看不到这块）
  setInterval(() => { try { fqRenderLiveChip(null); } catch (e) {} }, 4000);
  // 窗口尺寸一变，药水槽的位置/宿主都可能换，缓存作废重找
  try {
    window.addEventListener('resize', () => {
      fqPHostEl = null; fqPHTiles = []; fqPHostT = 0;
      document.querySelectorAll('.fq-livebar').forEach(x => { x._styled = 0; });   // 宽度是按药水格实测的，尺寸一变要重算
      try { fqRenderLiveChip(null); } catch (e) {}
    });
  } catch (e) {}

  /* ---- 专业共鸣（游戏：帮助 → 专业共鸣）：当前专业带动的关联专业，各自升下一级要多久 ---- */
  // 配对表照抄游戏原文，顺序＝同阶时的优先级（同阶只看靠前那条生效）
  const FQ_RESO = [
    ['g:钓鱼', 'c:Cooking'], ['g:采集', 'c:Cooking'], ['g:采集', 'c:Tailoring'],
    ['g:采矿', 'c:Smithing'], ['g:伐木', 'c:Artisan'],
    ['c:Smithing', 'c:Artisan'], ['c:Tailoring', 'c:Artisan']
  ];
  // 阶位由两门里较低的那门决定；低于 40 级＝没共鸣
  const FQ_RESO_TIER = [
    { lv: 40, add: .0075, xp: .0125 },
    { lv: 60, add: .015, xp: .025 },
    { lv: 80, add: .0225, xp: .0375 },
    { lv: 100, add: .03, xp: .05 }
  ];
  function fqResoTier(lvA, lvB) {
    const lo = Math.min(+lvA || 0, +lvB || 0);
    let t = 0;
    for (let i = 0; i < FQ_RESO_TIER.length; i++) if (lo >= FQ_RESO_TIER[i].lv) t = i + 1;
    return t;
  }
  // 本次基础经验：经等级修正、不含鱼油/祝福/渔舍/装备的经验加成（游戏「共鸣经验」口径）
  function fqResoBaseXp(base, tier, lv) {
    if (!(base > 0) || !(lv > 0)) return 0;
    const over = lv - (tier || 1) * 29;
    const pen = over > 0 ? Math.max(1 / Math.pow(1 + 0.04 * over, 2.3), .001) : 1;
    return Math.max(1, Math.round(Math.max(1, Math.round(base * pen)) * gSlow(lv)));
  }
  const fqPct2 = v => {
    const x = v * 100;
    return (Math.abs(x - Math.round(x)) < .005 ? String(Math.round(x)) : x.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')) + '%';
  };
  function fqResoList(key, baseXp, sec) {
    const me = key ? gLevel(key) : null;
    if (!me || !me.lv) return [];
    const out = [];
    for (let i = 0; i < FQ_RESO.length; i++) {
      const p = FQ_RESO[i];
      const other = p[0] === key ? p[1] : (p[1] === key ? p[0] : '');
      if (!other) continue;
      const hi = gLevel(other);
      if (!hi.lv) continue;
      const tier = fqResoTier(me.lv, hi.lv);
      if (!tier) continue;                                  // 关联专业没到 40 级：还没有共鸣
      const eff = FQ_RESO_TIER[tier - 1];
      const per = baseXp > 0 ? baseXp * eff.xp : 0;          // 每完成一次，关联专业拿到的共鸣经验
      const need = Math.max(0, (LIFE_NEED[hi.lv - 1] || 0) - (hi.xp || 0));
      const full = hi.lv >= 200;
      out.push({
        key: other, name: gLabel(other), lv: hi.lv, next: Math.min(200, hi.lv + 1), full: full,
        tier: tier, eff: eff, per: per, need: need,
        secs: (per > 0 && sec > 0 && !full) ? need / per * sec : 0, idx: i
      });
    }
    out.sort((a, b) => (b.tier - a.tier) || (a.idx - b.idx));  // 阶位高的先看，同阶按配对表
    return out;
  }
  function fqRenderResoChip(host, act, sec) {
    if (!host) return;
    const old = host.querySelector('.fq-resobar');
    if (!FQ_OPT.reso) { if (old) old.remove(); return; }
    // 手机上也要显示：放不下就让父容器换行，别整颗砍掉
    const narR = fqNarrow();
    try { if (narR && host.parentElement) host.parentElement.style.flexWrap = 'wrap'; } catch (e) {}
    const s = +sec > 0 ? +sec : ((act && act.sec) || 0);
    const lv = (act && act.key) ? (gLevel(act.key).lv || 0) : 0;
    const baseXp = (act && act.base > 0) ? fqResoBaseXp(act.base, act.tier, lv) : 0;
    const list = (act && act.key) ? fqResoList(act.key, baseXp, s) : [];
    if (!list.length) { if (old) old.remove(); return; }
    let chip = old;
    if (!chip) { chip = document.createElement('span'); chip.className = 'fq-resobar'; }
    if (!chip._styled || chip._lm !== fqLightMode() || chip._nar !== narR) {
      chip._styled = 1;
      chip._lm = fqLightMode();
      chip._nar = narR;
      chip.style.cssText = chip._nar
        ? 'display:inline-flex;align-items:center;gap:4px;margin-left:6px;padding:0 6px;' +
          'border-radius:999px;background:' + (chip._lm ? 'rgba(28,98,170,.10)' : 'rgba(124,196,255,.10)') +
          ';box-shadow:inset 0 0 0 1px ' + (chip._lm ? 'rgba(28,98,170,.22)' : 'rgba(124,196,255,.22)') + ';' +
          'font-size:10px;line-height:1.55;white-space:nowrap;color:' + (chip._lm ? '#145a94' : '#9ad2ff') +
          ';cursor:default;font-variant-numeric:tabular-nums;max-width:100%;overflow:hidden;text-overflow:ellipsis;flex:0 0 auto'
        : chip._lm
        ? 'display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:1px 8px;' +
          'border-radius:999px;background:rgba(28,98,170,.10);box-shadow:inset 0 0 0 1px rgba(28,98,170,.22);' +
          'font-size:11px;line-height:1.6;white-space:nowrap;color:#145a94;cursor:default;' +
          'font-variant-numeric:tabular-nums;max-width:300px;overflow:hidden;text-overflow:ellipsis'
        : 'display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:1px 8px;' +
          'border-radius:999px;background:rgba(124,196,255,.10);box-shadow:inset 0 0 0 1px rgba(124,196,255,.22);' +
          'font-size:11px;line-height:1.6;white-space:nowrap;color:#9ad2ff;cursor:default;' +
          'font-variant-numeric:tabular-nums;max-width:300px;overflow:hidden;text-overflow:ellipsis';
    }
    // 顶栏是 flex 排的：宽屏放两条，窄一点只放一条，多出来的折成 +N（完整明细在悬停提示里）
    const shown = list.slice(0, window.innerWidth >= 1180 ? 2 : 1);
    let txt = '共鸣 ' + shown.map(r => r.name + r.lv + '→' + r.next + ' ' +
      (r.full ? '满级' : (r.secs > 0 ? '≈' + gDurShort(r.secs) : '—'))).join(' · ');
    if (list.length > shown.length) txt += ' +' + (list.length - shown.length);
    const rows = list.map(r => '· ' + r.name + ' Lv.' + r.lv + '（' + r.tier + ' 阶 +' + fqPct2(r.eff.add) + ' 速度 / ' +
      fqPct2(r.eff.xp) + ' 经验）：每次 +' + (r.per >= 10 ? Math.round(r.per) : r.per.toFixed(2)) + ' xp，还需 ' +
      fmt(r.need) + ' → ' + (r.full ? '已满级' : (r.secs > 0 ? '≈ ' + gDurShort(r.secs) : '—')));
    // 基础经验的口径照游戏帮助原文：经等级修正、未计入任何经验加成
    // （经验药水 / 全服祝福 / 渔舍 / 装备都不算，所以 T7 的 330 在 75 级会先乘缓速变成 328）
    const rawBase = (act && act.base > 0) ? act.base : 0;
    const corrK = rawBase > 0 ? baseXp / rawBase : 1;
    const tip = ['专业共鸣（游戏：帮助 → 专业共鸣）',
      fqKeyCn(act.key) + ' Lv.' + lv + ' · 本次基础经验 ' + (baseXp || '—') + ' xp' +
        (rawBase > 0 && Math.abs(corrK - 1) > 0.0005
          ? '（T' + (act.tier || '?') + ' 基础 ' + rawBase + ' × 等级修正 ' + corrK.toFixed(3) + '）'
          : (rawBase > 0 ? '（T' + (act.tier || '?') + ' 基础 ' + rawBase + '）' : '')) +
        '；不含经验药水 / 祝福 / 渔舍 / 装备加成'
    ].concat(rows).concat([
      '速度加成只取阶位最高的一条，同阶按配对表靠前；共鸣经验每条配对各自计入关联专业。',
      '关联专业低于 40 级时没有共鸣，不显示；时间按当前单次 ' + (s ? s.toFixed(1) + ' 秒' : '—') + ' 估算。'
    ]).join('\n');
    if (chip._txt !== txt) { chip.textContent = txt; chip._txt = txt; }
    chip._full = tip;
    if (chip.hasAttribute('title')) chip.removeAttribute('title');   // 原生 title 太丑，改用自绘浮层
    try { fqTipBind(chip); } catch (e) {}
    if (fqTipEl && fqTipEl.style.display === 'block' && fqTipEl._for === chip) fqTipEl.textContent = tip;
    if (chip.parentElement !== host) host.appendChild(chip);
  }

  /* ---- 这次上线有离线记录、但脚本没读到：顶部给一次性提示（一天最多一次） ---- */
  const FQ_OFFHINT_KEY = 'fq_offhint';
  function fqOffHint(host) {
    if (!host) return;
    const old = host.querySelector('.fq-offhint');
    if (fqLogs().length) { if (old) old.remove(); return; }
    if (Date.now() - FQ_BOOT < 15000) return;
    const d = new Date();
    const day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    let seen = '';
    try { seen = localStorage.getItem(FQ_OFFHINT_KEY) || ''; } catch (e) {}
    if (seen === day) { if (old) old.remove(); return; }
    if (old) return;
    try { localStorage.setItem(FQ_OFFHINT_KEY, day); } catch (e) {}   // 只提这一次，别反复烦
    const chip = document.createElement('span');
    chip.className = 'fq-offhint';
    chip._full = '脚本还没读到这次上线的离线收益。点开左侧「离线收益」看一眼，之后算单价就用真实产量；点这里关掉，今天不再提。';
    try { fqTipBind(chip); } catch (e) {}
    chip.style.cssText = 'display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:1px 8px;' +
      'border-radius:999px;background:' + (fqLightMode() ? 'rgba(176,118,18,.12)' : 'rgba(240,192,96,.13)') +
      ';color:' + (fqLightMode() ? '#8a5a05' : '#f0c060') + ';font-size:11px;line-height:1.6;' +
      'cursor:pointer;white-space:nowrap';
    chip.textContent = '离线收益未读 · 去看一眼';
    chip.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); chip.remove(); };
    host.appendChild(chip);
  }
  /* 还没记过「我自己的买入价」→ 顶栏挂一条提醒，跟「离线收益未读」同一个路子。
     频率：提过一次后 1 小时内不再重复（时间戳存在本机），别每次刷新都撞一脸。 */
  const FQ_MYBUY_HINT = 'fq_mybuy_hint_v3';
  function fqMyBuyHint(host) {
    if (!host) return;
    const old = host.querySelector('.fq-mybuyhint');
    let has = 0;
    try { has = Object.keys(FQ_MYBUY || {}).length; } catch (e) {}
    if (has) { if (old) old.remove(); return; }                 // 已经抄到记录了，就别再吵
    if (Date.now() - FQ_BOOT < 120000) return;                  // 开局两分钟后再提，别一进游戏就弹
    let seen = 0;
    try { seen = +localStorage.getItem(FQ_MYBUY_HINT) || 0; } catch (e) {}
    if (seen && Date.now() - seen < 3600000) { if (old) old.remove(); return; }   // 一小时内不再重复
    if (old) return;
    try { localStorage.setItem(FQ_MYBUY_HINT, String(Date.now())); } catch (e) {}
    const chip = document.createElement('span');
    chip.className = 'fq-mybuyhint';
    chip._full = '成本还能再准一点：\n在游戏里点开「市场 → 我的挂单」，脚本会自动把里面「买入」记录的价格抄下来；\n之后材料成本优先按「我最近一次买入价」算，详情里标成「我的买入」。\n没打开过也不影响现在的计算，继续用交易行行情。\n这条一小时最多提一次；想立刻清掉，去设置页点「重新显示『记买入价』提醒」。';
    try { fqTipBind(chip); } catch (e) {}
    chip.style.cssText = 'display:inline-flex;align-items:center;gap:5px;margin-left:8px;padding:1px 8px;' +
      'border-radius:999px;background:' + (fqLightMode() ? 'rgba(18,122,77,.10)' : 'rgba(126,226,168,.10)') +
      ';box-shadow:inset 0 0 0 1px ' + (fqLightMode() ? 'rgba(18,122,77,.22)' : 'rgba(126,226,168,.22)') +
      ';color:' + (fqLightMode() ? '#127a4d' : '#7ee2a8') + ';font-size:11px;line-height:1.6;' +
      'cursor:pointer;white-space:nowrap';
    chip.textContent = fqNarrow() ? '记买入价' : '记一下我的买入价';
    chip.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); chip.remove(); };
    host.appendChild(chip);
  }
  // 用于定位「为什么某一格认不出阶位」——文本直接贴给我就能对症改
  function fqPotsDiag() {
    const out = [], htm = [];
    try {
      const all = document.querySelectorAll('div,span,button,li,a,p,section');
      for (let i = 0; i < all.length && out.length < 40; i++) {
        const el = all[i];
        const t = String(el.innerText || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 44) continue;
        if (!/鱼饼|鱼干|鱼油|鱼露|清蒸/.test(t)) continue;
        let r = { width: 0, height: 0, top: 0 };
        try { r = el.getBoundingClientRect(); } catch (e) {}
        if (r.width < 8 || r.height < 8) continue;
        const im = el.querySelector && el.querySelector('img');
        const src = im ? String(im.getAttribute('src') || im.src || '') : '';
        out.push('「' + t + '」 ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' top=' + Math.round(r.top) +
          ' img=' + (src ? src.split('/').pop() : '-') +
          ' alt=' + (el.getAttribute ? (el.getAttribute('alt') || '-') : '-') +
          ' title=' + (el.getAttribute ? (el.getAttribute('title') || '-').slice(0, 20) : '-') +
          ' cls=' + String(el.className || '').slice(0, 24));
        if (htm.length < 6) {
          try { htm.push(el.outerHTML.replace(/\s+/g, ' ').slice(0, 300)); } catch (e) {}
        }
      }
    } catch (e) {}
    return out.join('\n') + (htm.length ? '\n\n---- 结构 ----\n' + htm.join('\n· ') : '');
  }
  function fqSettingsAppend() {
    const box = document.getElementById('fq-capbox');
    if (!box || box.querySelector('#fq-r9sec')) return;
    const a = fqLiveAct();
    const sec = document.createElement('div');
    sec.id = 'fq-r9sec';
    sec.style.cssText = 'margin-top:10px;padding-top:8px;border-top:1px solid #2f3a44;font-size:12px;line-height:1.85;color:#cfd8e3';
    const opts = (cur) => ['<option value="0">不用</option>'].concat([1, 2, 3, 4, 5, 6, 7].map(i =>
      '<option value="' + i + '"' + (i === (+cur || 0) ? ' selected' : '') + '>' + i + ' 阶</option>')).join('');
    const selCss = 'background:#1b232b;color:#dfe6f0;border:1px solid #38424d;border-radius:6px;padding:1px 3px;font-size:12px';
    sec.innerHTML =
      '<div style="opacity:.7;margin-bottom:3px">实时 / 成本</div>' +
      '<div style="opacity:.85">' + (a && a.tickIntervalSeconds ? '实测 ' + a.tickIntervalSeconds.toFixed(2) + ' 秒/次' +
        (a.totalBonusPercent != null ? ' · 总加速 ' + fqPct(a.totalBonusPercent / 100) : '') : '当前没在制作 / 采集') + '</div>' +
      '<label style="display:flex;align-items:center;gap:6px"><input id="fq-r9-auto" type="checkbox"' + (FQ_R9.autoSpeed ? ' checked' : '') + '>自动套用实测加速</label>' +
      '<label style="display:flex;align-items:center;gap:6px"><input id="fq-r9-cost" type="checkbox"' + (FQ_R9.autoCost ? ' checked' : '') + '>辅料 / 药水计入成本</label>' +
      ['speed', 'yield', 'xp'].map(k => '<label style="display:flex;align-items:center;justify-content:space-between;gap:6px">' +
        FQ_POT_TBL[k].label + '（槽位读不到时用）<select id="fq-r9-' + k + '" style="' + selCss + '">' + opts(FQ_R9.tier[k]) + '</select></label>').join('') +
      FQ_POT_KINDS.slice(3).map(k => '<label style="display:flex;align-items:center;justify-content:space-between;gap:6px">' +
        FQ_POT_TBL[k].label + '（槽位读不到时用）<select id="fq-r9-' + k + '" style="' + selCss + '">' + opts(FQ_R9.tier[k]) + '</select></label>').join('') +
      '<label style="display:flex;align-items:center;justify-content:space-between;gap:6px">额外经验加成 %' +
        '<input id="fq-r9-xp" type="number" step="1" value="' + (+FQ_R9.xpManual || 0) + '" style="width:62px;' + selCss + '"></label>' +
      '<div style="opacity:.55;font-size:11px;margin-top:2px">辅料取辅料槽第一个的实时价；药水每瓶 360 秒摊销。</div>' +
      '<div style="margin-top:8px;display:flex;align-items:center;gap:8px;opacity:.8">' +
        '<span style="font-size:11px">v' + FQ_VER + '</span>' +
        '<button id="fq-r9-diag" style="background:#1b232b;color:#e6c07b;border:1px solid #4a4231;border-radius:6px;padding:2px 8px;font-size:11px;cursor:pointer">药水槽自检</button>' +
        '<span id="fq-r9-diaghint" style="font-size:11px;opacity:.7"></span>' +
      '</div>' +
      '<pre id="fq-r9-diagout" style="display:none;white-space:pre-wrap;word-break:break-all;font:10.5px/1.5 monospace;color:#9fd2b4;background:#131a20;border:1px solid #26313a;border-radius:6px;padding:6px;margin-top:6px;max-height:210px;overflow:auto"></pre>' +
      '';
    box.appendChild(sec);
    const q = id => sec.querySelector('#' + id);
    const kick = () => { try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {} renderInline(); };
    q('fq-r9-auto').onchange = e => { FQ_R9.autoSpeed = !!e.target.checked; r9Save(); kick(); };
    q('fq-r9-cost').onchange = e => { FQ_R9.autoCost = !!e.target.checked; r9Save(); kick(); };
    ['speed', 'yield', 'xp'].concat(FQ_POT_KINDS.slice(3)).forEach(k => {
      q('fq-r9-' + k).onchange = e => { FQ_R9.tier[k] = +e.target.value || 0; r9Save(); kick(); };
    });
    q('fq-r9-xp').onchange = e => { FQ_R9.xpManual = +e.target.value || 0; r9Save(); kick(); };
    {
      const db = q('fq-r9-diag'), dout = q('fq-r9-diagout'), dh = q('fq-r9-diaghint');
      if (db) db.onclick = ev => {
        ev.preventDefault(); ev.stopPropagation();
        const txt = fqPotsDiag();
        const lines = txt.split('\n').filter(Boolean);
        dout.style.display = 'block';
        dout.textContent = txt || '（没找到任何带鱼饼/鱼干/鱼油/鱼露/清蒸字样的元素）';
        dh.textContent = lines.length + ' 行';
        try { navigator.clipboard.writeText(txt); dh.textContent = lines.length + ' 行（已复制）'; } catch (e) {}
      };
    }
    const mc2 = q('fq-r9-meascal');
    if (mc2) mc2.onclick = ev => {
      ev.preventDefault();
      FQ_MEAS = {};
      fqMeasSave();
      try { Object.keys(memo).forEach(k => delete memo[k]); } catch (e) {}
      mc2.textContent = '已清空';
      renderInline();
    };
  }

  /* ---- 面板右上「设置」按钮：切到设置页 ---- */
  (function fqBindSetBtn() {
    const b = panel.querySelector('#fq-set');
    if (!b) { setTimeout(fqBindSetBtn, 400); return; }
    if (b._b) return;
    b._b = 1;
    b.onclick = ev => {
      ev.preventDefault(); ev.stopPropagation();
      if (state.mode === 'opt') state.mode = state._prev || 'craft';
      else { state._prev = state.mode; state.mode = 'opt'; }
      render();
    };
  })();
  setTimeout(fqLoadMkt, 900);
  setInterval(fqSampleSpeed, 2500);   // 每 2.5 秒看一眼行动条，把当前专业/技能的实测倍率记下来
  setInterval(fqYldScan, 5000);       // 每 5 秒找一次「加速与产量明细」，抓到就记下实际时间与期望产出

  /* ---- 浏览器强制「减少动效」时，游戏会把行动条动画压成 1e-05s，条一帧就满格。
          这里只在「游戏自己写的时长 ≥200ms，但浏览器实际算出来 <50ms」时，把原时长按 !important 写回去；
          其余情况一律不碰。 ---- */
  function fqDurSec(v) {
    if (!v) return 0;
    const s = parseFloat(v) || 0;
    return /ms\s*$/i.test(v) ? s / 1000 : s;
  }
  function fqFixBarDur(el) {
    if (!el || el._fqd === 1) return;
    const want = fqDurSec(el.style.animationDuration);
    if (!(want > 0.2)) return;                       // 游戏没写时长就不管
    const got = fqDurSec(getComputedStyle(el).animationDuration);
    if (got >= 0.05) return;                          // 没被压缩就不管
    el._fqd = 1;
    try {
      el.style.setProperty('animation-duration', want + 's', 'important');
      el.style.setProperty('animation-timing-function', 'linear', 'important');
    } catch (e) {}
    el._fqd = 0;
  }
  function fqBarDurWatch() {
    if (window.FQ_OPT && window.FQ_OPT.rmbar === 0) return;
    const bar = document.querySelector('.act-progressbar');
    if (!bar) return;
    if (bar._fqo !== 1) {
      bar._fqo = 1;
      try {
        const mo = new MutationObserver(() => {
          const f = bar.querySelector('.act-progressfill--run');
          if (f) fqFixBarDur(f);
        });
        mo.observe(bar, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
      } catch (e) {}
    }
    const f = bar.querySelector('.act-progressfill--run');
    if (f) fqFixBarDur(f);
  }
  setInterval(fqBarDurWatch, 800);    // 兜底：元素被 Vue 换掉、观察器丢了也能补回来

  /* ---- 出售挂单：建议参考价（成本 + 期望收益 ÷ 0.97 手续费还原） ---- */
  // 取价口径统一走 fqBuySrc，别再各算一套，否则详情和保本行会打架
  function fqPriceSrc(n) {
    try { const s = fqBuySrc(n); return s.v > 0 ? s.src : 'none'; } catch (e) { return 'none'; }
  }
  function fqMktFor(base, lvl) {
    try {
      const v = FQ_MKT.byNameLvl[base + '|' + (lvl || 0)];
      if (v > 0) return v;
    } catch (e) {}
    try { return FQ_MKT.byName[base] || 0; } catch (e) {}
    return 0;
  }
  function fqLastFor(base, lvl) {           // 最近成交价（资源建议价的锚）
    try {
      const v = FQ_MKT.byLastLvl[base + '|' + (lvl || 0)];
      if (v > 0) return v;
    } catch (e) {}
    try { return FQ_MKT.byLast[base] || 0; } catch (e) {}
    return 0;
  }
  function fqSellAdvice(name) {
    if (!name) return null;
    // 「星光鱼竿 +10」这类带强化等级的名字：拆出本体与等级
    const pm = String(name).match(/^(.+?)\s*[+＋]\s*(\d+)$/);
    let base = pm ? pm[1].trim() : String(name).trim();
    base = base.replace(/[×xX＊*]\s*\d+\s*$/, '').replace(/[（(][^）)]*[）)]\s*$/, '').trim();   // 去掉「×422」「（…）」尾巴
    const lvl = pm ? (+pm[2] || 0) : 0;
    const key = recipes[name] ? name : (recipes[base] ? base : null);
    const market = fqMktFor(base, lvl);
    // 采集资源：没有配方，但有采集工时 → 保本按自采时间成本，建议按行情
    if (!key) {
      const g = gather[base];
      if (g) {
        const gu = fqUnitGather(g, base);
        const ut = gu.u;
        const tc = ut * ((state.target || 0) / 86400);      // 自采这些秒的时间成本
        const boR = tc > 0 ? tc / 0.97 : 0;                 // 保本 = 时间成本 ÷ 0.97（= 保住你设的日均，一分不亏）
        const last = fqLastFor(base, lvl);
        const sug = last > 0 ? last : market;               // 建议 = 最近成交价，没有就用市价
        return { res: true, base: base, market: market, last: last, unit: ut, unitSrc: gu.src, cost: tc, dayTarget: (state.target || 0),
          bo: boR, tg: sug > 0 ? Math.max(boR, sug) : boR,
          grab: market > 0 ? market * 0.95 : boR * 0.95 };
      }
      if (!(market > 0)) return null;
      return { tool: true, base: base, lvl: lvl, market: market, tg: market * 0.98, grab: market * 0.95 };
    }
    const rc = rowCalc(key);
    if (!rc || !(rc.u > 0 && rc.u < Infinity)) return null;
    const tier = itTier(key) || 1;
    // 单件实际秒数：一次产出 ÷ 产量加成（鱼干 + 辅料）之后摊到一件
    const perCraftYield = 1 + fqPotBonus('yield', tier) + fqAuxYield(tier);
    const m = fqMeasured(key), lv = fqYieldLive(key);
    let unit = rc.u / perCraftYield, measured = false, unitSrc = 'est';
    if (lv) { unit = lv.sec / lv.y; measured = true; unitSrc = 'live'; }         // 游戏内产量读数最准（含产量加成 / 暴击）
    else if (m && m.qty > 0 && m.sec > 0) { unit = m.sec / m.qty; measured = true; unitSrc = 'off'; }   // 其次离线收益实测
    const dayTarget = state.target || 0;                       // 目标日均收益（金/天）
    const earn = dayTarget > 0 ? dayTarget * unit / 86400 : 0;  // 一件占的这几秒该值多少
    const mat = rc.mc || 0, up = rc.up || 0;
    const cost = mat + up;
    const bo = cost / 0.97;                      // 保本（下限）
    const formula = (cost + earn) / 0.97;        // 按日均目标算出的“够本又够赚”价
    // 有市价时以市价为锚：实际能卖的市场价永远高于自算的够本价，
    // 挂单不该把价砸到够本线，所以目标价取两者中的高者
    const tg = market > 0 ? Math.max(formula, market * 0.98) : formula;
    const grab = market > 0 ? Math.min(tg, market * 0.95) : tg * 0.95;   // 想快出手的价
    // 材料缺价统计（只在“材料按市价买”模式下有意义）
    let miss = 0, est = 0, tcnt = 0, srcc = {};
    try {
      if (state.matMode === 'buy') {
        const r0 = recipes[key][0];
        (r0.ingredients || []).forEach(ing => {
          const s = fqPriceSrc(ing.name);
          if (s === 'none') miss++;
          else if (s === 'est') est++;
          else if (s === 'time') tcnt++;
          srcc[s] = (srcc[s] || 0) + 1;
        });
      }
    } catch (e) {}
    return { unit: unit, unitSrc: unitSrc, mat: mat, up: up, cost: cost, earn: earn, dayTarget: dayTarget,
      bo: bo, tg: tg, grab: grab, market: market, measured: measured, formula: formula, miss: miss, est: est, tcnt: tcnt, srcc: srcc };
  }
  function FQ_MEASURED_MARKET(name) { return FQ_MKT.byName[name] || 0; }
  const fqRoundNice = v => {
    if (!(v > 0)) return 0;
    const step = v >= 1e6 ? 10e3 : v >= 1e5 ? 1e3 : v >= 1e4 ? 100 : v >= 1e3 ? 10 : v >= 100 ? 5 : 1;
    return Math.ceil(v / step) * step;
  };
  let FQ_SELL_EXPAND = 0;             // 手机上建议块默认收成一行，点「详情」才展开
  function fqSellMount() {
    if (document.hidden) return;                 // 后台标签页不跑，省得跟游戏动画抢主线程
    if (FQ_OPT.sell === 0) { document.querySelectorAll('#fq-sell').forEach(x => x.remove()); return; }
    // 和「开始制作」面板同一条路子：先认 role=dialog，再退到最小容器，
    // 找到就插在弹窗内部（数量行上方），找不到宁可不画，绝不挂到页面外层
    let dlg = null;
    const dds = document.querySelectorAll('[role=dialog],[aria-modal="true"]');
    for (let i = 0; i < dds.length; i++) {
      const t = String(dds[i].innerText || '');
      if (t.indexOf('可自由定价') >= 0 || t.indexOf('发布出售挂牌') >= 0) { dlg = dds[i]; break; }
    }
    if (!dlg) {
      // 兜底找弹窗：只看叶子级容器，用 textContent（不触发重排）。
      // 以前对全页每个 div 取 innerText，每 0.9 秒强制同步排版一次，会把游戏里的 CSS 动画（进度条）拖到掉帧
      let bl = 1e9;
      const all = document.querySelectorAll('div,section,form');
      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        if (el.childElementCount > 40) continue;
        const t = String(el.textContent || '');
        if (t.length < 40 || t.length > 3000) continue;
        if (t.indexOf('可自由定价') < 0 || t.indexOf('手续费') < 0) continue;
        if (el.offsetParent === null) continue;
        if (t.length < bl) { bl = t.length; dlg = el; }
      }
    }
    const olds = document.querySelectorAll('#fq-sell');
    if (!dlg) { for (let i = 0; i < olds.length; i++) olds[i].remove(); return; }
    const nm = ((String(dlg.innerText || '').match(/出售\s*([^\n]{1,20})/) || [])[1] || '').trim();
    let box = document.getElementById('fq-sell');
    for (let i = 0; i < olds.length; i++) if (olds[i] !== box) olds[i].remove();
    const a = fqSellAdvice(nm);
    if (!a) { if (box && box.parentNode) box.parentNode.removeChild(box); return; }
    if (!box || !dlg.contains(box)) {
      if (box && box.parentNode) box.parentNode.removeChild(box);
      box = document.createElement('div');
      box.id = 'fq-sell';
      box.style.cssText = 'margin:0 0 8px;padding:7px 9px;border:1px dashed #3d6a60;border-radius:8px;' +
        'background:rgba(77,214,176,.06);font-size:12px;line-height:1.7;color:#cfd8e3;width:auto;max-width:100%;box-sizing:border-box';
      let anchorEl = null, qtyEl = null;
      const kids = dlg.querySelectorAll('div');
      for (let i = 0; i < kids.length; i++) {
        const ct = String(kids[i].innerText || '').trim();
        if (!anchorEl && /^价格/.test(ct) && ct.length < 12) { anchorEl = kids[i]; break; }
        if (!qtyEl && /^数量/.test(ct) && ct.length < 20) qtyEl = kids[i];
      }
      if (!anchorEl) anchorEl = qtyEl;
      if (anchorEl) anchorEl.insertAdjacentElement('beforebegin', box);
      else dlg.insertBefore(box, dlg.firstChild);
    }
    const bo = (a.tool || a.res) ? (a.bo || 0) : fqRoundNice(a.bo), tg = fqRoundNice(a.tg), grab = fqRoundNice(a.grab);
    const row = (label, v, hint, color) =>
      '<div style="display:flex;align-items:baseline;gap:6px"><b style="color:' + color + ';min-width:52px">' + label + '</b>' +
      '<b style="font-size:14px">' + fmtMoney(v) + '</b><span style="opacity:.6">' + hint + '</span></div>';
    // 材料成本到底用了哪些口径，直接在「保本」那行标出来，免得跟人掰扯
    let srcNote = '';
    try {
      const sk = a.srcc ? Object.keys(a.srcc).filter(k => a.srcc[k] > 0 && k !== 'none') : [];
      if (sk.length) srcNote = '（口径：' + sk.map(k => (FQ_BUY_TAG[k] || k) + ' ' + a.srcc[k]).join(' · ') + '）';
    } catch (e) {}
    const parts = a.tool ? [
      '<div style="opacity:.65;margin-bottom:2px">装备 / 道具（无配方）· ' + (typeof escHtml === 'function' ? escHtml(a.base) : a.base) + (a.lvl ? ' +' + a.lvl : '') + ' · 按行情给价</div>',
      row('市价', fqRoundNice(a.market), '取自 /api/market/prices（含最近成交）', '#9fc4ff'),
      row('建议', tg, '市价 × 0.98', '#4dd6b0'),
      row('抢单', grab, '市价 × 0.95，想快出手', '#f5c451'),
    ] : a.res ? [
      '<div style="opacity:.65;margin-bottom:2px">采集资源 · ' + (typeof escHtml === 'function' ? escHtml(a.base) : a.base) + ' · 自采 ' + a.unit.toFixed(2) + ' 秒/件' +
        (a.unitSrc === 'live' ? '（在线读数）' : a.unitSrc === 'off' ? '（离线样本）' : '（基础产量）') + '</div>',
      row('保本', fqRoundNice(a.bo) || '—', '自采 ' + a.unit.toFixed(2) + ' 秒/件，按你设的日均 ' + fmtMoney(state.target || 0) + ' 折算 ÷ 0.97', '#9fc4ff'),
      row('建议', tg, a.last > 0 ? '最近成交价 ' + fmtMoney(a.last) : (a.market > 0 ? '市价 ' + fmtMoney(a.market) : '（暂无行情）'), '#4dd6b0'),
      row('抢单', grab, a.market > 0 ? '市价 ' + fmtMoney(a.market) + ' × 0.95，想快出手' : '保本 × 0.95', '#f5c451'),
    ] : [
      '<div style="opacity:.65;margin-bottom:2px">' + (a.unitSrc === 'live' ? '按游戏内产量读数 ' + a.unit.toFixed(1) + ' 秒/件（含产量加成 / 暴击）'
        : a.unitSrc === 'off' ? '按离线收益实测 ' + a.unit.toFixed(1) + ' 秒/件'
        : '估算 ' + a.unit.toFixed(1) + ' 秒/件（用材料成本 + 配方工时）') + '</div>',
      row('保本', bo, '材料 ' + fmtMoney(a.mat) + srcNote +
          (a.tcnt ? '（' + a.tcnt + ' 项无市价，按自采时间成本计）' : '') +
          (a.est ? '（' + a.est + ' 项按同阶中位价估）' : '') +
          (a.miss ? '（' + a.miss + ' 项无任何价，按 0 计）' : '') +
          ' + 药水辅料 ' + fmtMoney(a.up) + ' ÷ 0.97', '#9fc4ff'),
      row('目标', tg, a.market > 0 && a.market * 0.98 > a.formula
          ? '市价 ' + fmtMoney(a.market) + ' 远高于够本价 ' + fmtMoney(a.formula) + '，按市价 -2% 挂'
          : (a.earn > 0 ? '日均 ' + fmtMoney(a.dayTarget) + ' → 这一件占 ' + a.unit.toFixed(1) + ' 秒，该挣 ' + fmtMoney(a.earn) : '（没填目标日均，等同保本）'), '#4dd6b0'),
      row('抢单', grab, a.market > 0 ? '市价 ' + fmtMoney(a.market) + ' × 0.95，想快出手' : '目标 × 0.95（暂无市价）', '#f5c451'),
    ];
    // 反向：按你填的价格反算实际到手收益
    const inpNow = dlg.querySelector('input');
    const pv = inpNow ? parseFloat(String(inpNow.value || '').replace(/[^\d.]/g, '')) : 0;
    if (pv > 0 && a.unit > 0) {
      const net = pv * 0.97;                                  // 扣手续费后到手
      const dayTotal = net / a.unit * 86400;                  // 全速卖这件，一天能到手多少
      const gain = net - a.cost;                              // 扣掉成本（资源是自采工时）后净多少
      const dayNet = gain / a.unit * 86400;
      const pctOf = v => (a.dayTarget > 0 ? Math.round(v / a.dayTarget * 100) : 0);
      // 颜色口径：① 填的价比保本还低 → 必红；② 有目标日产时，拿页面真正显示的那个数（资源看到手日均，制造看扣成本后的净日均）去比
      const belowBo = a.bo > 0 && pv < a.bo - 1e-6;
      const pctVal = a.res ? dayTotal : dayNet;
      const good = !belowBo && (!(a.dayTarget > 0) || pctVal >= a.dayTarget);
      const line = a.res
        ? '按 ' + fmtMoney(pv) + ' 卖：到手 ' + fmtMoney(net) + '/件 → 日均 ' + fmtMoney(dayTotal) +
          (a.dayTarget > 0 ? '（目标 ' + pctOf(dayTotal) + '%）' : '') +
          (belowBo ? ' · 低于保本 ' + fmtMoney(a.bo) : '') +
          ' · 扣自采工时 ' + fmtMoney(a.cost) + ' 后净 ' + fmtMoney(gain) + '/件'
        : '按 ' + fmtMoney(pv) + ' 卖：每件净 ' + fmtMoney(gain) + ' · 折日均 ' + fmtMoney(dayNet) +
          (a.dayTarget > 0 ? '（目标 ' + pctOf(dayNet) + '%）' : '') +
          (belowBo ? ' · 低于保本 ' + fmtMoney(a.bo) : '');
      parts.push('<div style="margin-top:3px;color:' + (good ? '#4dd6b0' : '#ef6b6b') + '">' + line + '</div>');
    }
    // 手机（窄屏）上默认只留一行：胶囊级高度，不会把下面的「发布出售挂牌」挤出屏幕
    const narrowSell = window.innerWidth < 620;
    const chipSet = (a.tool ? [[tg, '建议'], [grab, '抢单']]
      : (a.res ? [[bo, '保本'], [tg, '建议'], [grab, '抢单']]
        : [[bo, '保本'], [tg, '目标'], [grab, '抢单']]));
    const mkChip = (v, label) => '<button type="button" data-v="' + v + '" style="flex:none;padding:3px 9px;' +
      'border-radius:999px;border:1px solid #3d6a60;background:#1b2a28;color:#4dd6b0;font-size:12px;cursor:pointer">' +
      label + '</button>';
    const moreBtn = (t) => '<button type="button" data-more="1" style="flex:none;margin-left:auto;padding:3px 8px;' +
      'border-radius:999px;border:1px solid #33424d;background:transparent;color:#8fa0ae;font-size:12px;cursor:pointer">' + t + '</button>';

    // 展开时让整个出售窗口能滚动，保证「发布出售挂牌」永远够得着；收起就还原
    if (narrowSell && FQ_SELL_EXPAND) {
      if (!dlg.getAttribute('data-fqscroll')) {
        dlg.setAttribute('data-fqscroll', '1');
        dlg.setAttribute('data-fqprev', dlg.style.overflowY || '');
      }
      dlg.style.maxHeight = '86vh';
      dlg.style.overflowY = 'auto';
      dlg.style.overscrollBehavior = 'contain';
      dlg.style.webkitOverflowScrolling = 'touch';
    } else if (dlg.getAttribute('data-fqscroll')) {
      dlg.style.maxHeight = '';
      dlg.style.overflowY = dlg.getAttribute('data-fqprev') || '';
      dlg.style.overscrollBehavior = '';
      dlg.style.webkitOverflowScrolling = '';
      dlg.removeAttribute('data-fqscroll');
      dlg.removeAttribute('data-fqprev');
    }

    if (narrowSell && !FQ_SELL_EXPAND) {
      box.style.cssText = 'margin:0 0 6px;padding:5px 7px;border:1px dashed #3d6a60;border-radius:8px;' +
        'background:rgba(77,214,176,.06);font-size:12px;line-height:1.5;color:#cfd8e3;' +
        'width:auto;max-width:100%;box-sizing:border-box';
      box.innerHTML = '<div style="display:flex;align-items:center;gap:5px;overflow-x:auto;white-space:nowrap;' +
        '-webkit-overflow-scrolling:touch;scrollbar-width:none">' +
        '<span style="flex:none;opacity:.55;font-size:11px;font-variant-numeric:tabular-nums">' +
          a.unit.toFixed(1) + 's/件</span>' +
        chipSet.map(x => mkChip(x[0], x[1] + ' ' + fmtMoney(x[0]))).join('') +
        moreBtn('▼') + '</div>';
    } else {
      box.style.cssText = 'margin:0 0 8px;padding:7px 9px;border:1px dashed #3d6a60;border-radius:8px;' +
        'background:rgba(77,214,176,.06);font-size:12px;line-height:1.7;color:#cfd8e3;' +
        'width:auto;max-width:100%;box-sizing:border-box' +
        (narrowSell ? ';max-height:44vh;overflow-y:auto;-webkit-overflow-scrolling:touch' : '');
      box.innerHTML = parts.join('') +
        '<div style="margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap">' +
        chipSet.map(x => '<button type="button" data-v="' + x[0] + '" style="padding:3px 9px;border-radius:6px;' +
          'border:1px solid #3d6a60;background:#1b2a28;color:#4dd6b0;font-size:12px;cursor:pointer">' + x[1] + '</button>').join('') +
        (narrowSell ? moreBtn('收起') : '') + '</div>';
    }

    const btns = box.querySelectorAll('button');
    for (let i = 0; i < btns.length; i++) {
      btns[i].onclick = ev => {
        ev.preventDefault(); ev.stopPropagation();
        const t = ev.currentTarget;
        if (t.getAttribute('data-more')) {
          FQ_SELL_EXPAND = FQ_SELL_EXPAND ? 0 : 1;
          try { fqSellMount(); } catch (e) {}
          return;
        }
        const val = t.getAttribute('data-v');
        const inp = dlg.querySelector('input');
        if (!inp || val == null) return;
        inp.focus();
        inp.value = String(val);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      };
    }
  }
  setInterval(fqSellMount, 900);

  /* ---------------- 顶部行动条胶囊 ---------------- */
  const CAP_CFG = Object.assign({ color: '#4ade80', target: {} }, LS.get('fq_cap', {}));
  if (!CAP_CFG.target || typeof CAP_CFG.target !== 'object') CAP_CFG.target = {};
  const capSave = () => LS.set('fq_cap', CAP_CFG);
  const capTargetOf = (key, lv) => {
    const t = Math.round(+CAP_CFG.target[key]);
    if (isFinite(t) && t > lv) return Math.min(200, t);
    return Math.min(200, lv + 1);
  };
  function escHtml(t) {
    return String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
  // 当前生效的配装：游戏里就是 loadouts.find(x => x.id === activeLoadoutId)?.name
  function loadoutLabel() {
    try {
      const g = gameStore();
      if (!g) return '';
      const live = (fqBridgeSnap && fqBridgeSnap.live) || {};
      const list = Array.isArray(g.loadouts) && g.loadouts.length ? g.loadouts : (Array.isArray(live.loadouts) ? live.loadouts : []);
      const id = g.activeLoadoutId != null ? g.activeLoadoutId
        : (live.activeLoadoutId != null ? live.activeLoadoutId : g.combatDefaultLoadoutId);
      let hit = null;
      if (id != null) hit = list.find(x => x && (x.id === id || String(x.id) === String(id)));
      if (!hit) hit = list.find(x => x && (x.isActive || x.active));
      const nm = hit && (hit.name || hit.title);
      if (nm) return String(nm).slice(0, 12);
      return '';
    } catch (e) { return ''; }
  }
  function renderInline() {
    if (window.FQ_OPT && window.FQ_OPT.capsule === 0) { const o0 = document.querySelector('.fq-inlbar'); if (o0) o0.remove(); return; }
    const bi = barInfo();
    const old = document.querySelector('.fq-inlbar');
    if (!bi || !bi.host || !bi.act) { if (old) old.remove(); return; }
    const act = bi.act;
    const inf = gLevel(act.key);
    if (!inf.lv) { if (old) old.remove(); return; }
    const tgt = capTargetOf(act.key, inf.lv);
    const cum = lv => (lv >= 1 && lv <= LIFE_CUM.length ? LIFE_CUM[lv - 1] : 0);
    const need = Math.max(0, cum(tgt) - cum(inf.lv) - inf.xp);
    // 与游戏配方卡片同一口径：单次经验用配方基础值（卡片上“经验 +210”），秒数用行动条实时值（卡片上 6.1 秒/次）
    const sec = bi.sec > 0 ? bi.sec : (act.sec || 0);
    const xpPer = fqMeasuredXp(act.name, sec, act.base, act.tier);
    const times = (need > 0 && xpPer > 0) ? Math.ceil(need / xpPer) : 0;
    const lo = loadoutLabel();
    const col = fqCapColor(act.key);
    const lbl = act.key[0] === 'g' ? act.key.slice(2) : gLabel(act.key);

    let bar = old;
    if (!bar) { bar = document.createElement('span'); bar.className = 'fq-inlbar'; }
    const _sig = [col, lbl, lo, inf.lv, tgt, times, Math.round(sec * 100), need, xpPer, window.innerWidth < 520 ? 1 : 0,
      Math.floor(Date.now() / 60000)].join('|');   // 带上分钟数，药水「还剩多久 / 几点用完」才会自己走
    if (bar._sig === _sig && bar.parentElement === bi.host) { try { fqRenderResoChip(bi.host, act, sec); } catch (e) {} return; }
    bar._sig = _sig;
    const _fqLM = (typeof fqLightMode === 'function') ? fqLightMode() : false;
    const _fqCol = (typeof fqForBg === 'function') ? fqForBg(col, _fqLM) : col;
    bar.style.cssText = 'display:inline-flex;align-items:center;gap:7px;margin-left:8px;padding:2px 8px;' +
      'border-radius:999px;background:' + (_fqLM ? 'rgba(20,32,48,.08)' : 'rgba(255,255,255,.07)') + ';' +
      (_fqLM ? 'box-shadow:inset 0 0 0 1px rgba(20,32,48,.15);' : '') +
      'font-size:12px;line-height:1.6;white-space:nowrap;' +
      'color:' + _fqCol + ';font-variant-numeric:tabular-nums;';
    bar._fqLm = _fqLM;
    bar._full = '配装：' + (lo || '未启用（游戏里还没套用配装）') + '\n' + lbl + ' → 目标 Lv.' + tgt + '\n还需 ' + fmt(need) + ' xp（单次 +' + xpPer + ' xp）\n还需 ' +
      fmt(times) + ' 次 · 单次 ' + (sec || 0).toFixed(1) + ' 秒\n≈ ' + (times ? gDurShort(times * sec) : '—') +
      '\n点右侧齿轮改颜色和目标等级' + fqCapTip(act.key, lo);
    if (bar.hasAttribute('title')) bar.removeAttribute('title');   // 原生 title 气泡太丑，改用自绘浮层
    try { fqTipBind(bar); } catch (e) {}
    const narrow = window.innerWidth < 520;
    const parts = ['<b style="font-weight:600">' + lbl + '</b>'];
    if (lo) {
      const _lc = fqLoadoutColor(act.key, lo);
      parts.push('<span style="' + (_lc ? 'color:' + _lc + ';font-weight:600;opacity:1' : 'opacity:.8') + '">' +
        escHtml(lo) + '</span>');
    }
    parts.push('<span>Lv.' + inf.lv + '→' + tgt + '</span>');
    parts.push('<span>' + (times ? fmt(times) + '次' : '—') + '</span>');
    parts.push('<span>' + (times ? '≈' + gDurShort(times * sec) : '—') + '</span>');
    bar.innerHTML = parts.join('<span style="opacity:.35">·</span>');
    const gear = document.createElement('button');
    gear.textContent = '⚙';
    gear._full = '胶囊设置（字体颜色 / 目标等级）';   // 同样走自绘浮层
    try { fqTipBind(gear); } catch (e) {}
    gear.style.cssText = 'all:unset;cursor:pointer;padding:0 1px 0 3px;font-size:12px;line-height:1;opacity:.8;color:' + col + ';';
    gear.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); openSettings(); fqSettingsAppend(); };
    bar.appendChild(gear);
    if (bar.parentElement !== bi.host) bi.host.appendChild(bar);
    fqRenderLiveChip(bi.host);
    try { fqRenderResoChip(bi.host, act, sec); } catch (e) {}
    try { fqOffHint(bi.host); } catch (e) {}
    try { fqMyBuyHint(bi.host); } catch (e) {}
  }

  /* ---------------- 胶囊设置：贴在胶囊旁的小浮窗 ---------------- */
  const SET_KEYS = ['g:采集', 'g:伐木', 'g:采矿', 'g:钓鱼', 'c:Artisan', 'c:Smithing', 'c:Tailoring', 'c:Cooking'];
  const SET_COLORS = ['#4ade80', '#ffd166', '#7cc4ff', '#ff9ecd', '#ffffff'];
  function openSettings() {
    const ex = document.getElementById('fq-capbox');
    if (ex) { ex.remove(); return; }
    buildSettings();
  }
  function buildSettings() {
    const vw = window.innerWidth, vh = window.innerHeight, narrow = vw < 520;
    const col = CAP_CFG.color || '#4ade80';
    const w = Math.min(narrow ? vw - 14 : 290, vw - 14);
    const box = document.createElement('div');
    box.id = 'fq-capbox';
    box.style.cssText = 'position:fixed;z-index:2147483400;width:' + w + 'px;max-height:' + Math.round(vh * 0.76) +
      'px;overflow:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box;' +
      'background:rgba(15,20,24,.975);color:#dfe6f0;border:1px solid #2f3a44;border-radius:12px;' +
      'box-shadow:0 14px 34px #000b;padding:10px 11px 11px;' +
      'font:12px/1.55 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;';

    const sw = SET_COLORS.map(c =>
      '<button data-c="' + c + '" title="' + c + '" style="all:unset;cursor:pointer;width:' + (narrow ? 26 : 20) + 'px;height:' +
      (narrow ? 26 : 20) + 'px;border-radius:50%;background:' + c + ';box-shadow:0 0 0 ' +
      (c.toLowerCase() === col.toLowerCase() ? '2px #fff' : '0 transparent') + ';"></button>'
    ).join('');

    const cells = SET_KEYS.map(k => {
      const inf = gLevel(k), lv = inf.lv || 1;
      return '<label style="display:flex;align-items:center;gap:5px;background:#141a20;border:1px solid #232c34;' +
        'border-radius:8px;padding:4px 7px;">' +
        '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + gLabel(k) +
        '<span style="opacity:.42;font-size:10.5px"> Lv.' + (inf.lv || '—') + '</span></span>' +
        '<input class="fq-setT" data-k="' + k + '" type="number" step="1" min="' + (lv + 1) + '" max="200" value="' +
        capTargetOf(k, lv) + '" inputmode="numeric" style="all:unset;width:34px;text-align:right;color:' + col +
        ';font-variant-numeric:tabular-nums;"></label>';
    }).join('');

    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">' +
      '<b style="font-size:13px">胶囊设置</b>' +
      '<button id="fq-capClose" title="关闭" style="all:unset;cursor:pointer;padding:0 6px;font-size:15px;line-height:1;opacity:.6">✕</button></div>' +
      '<div style="display:flex;align-items:center;gap:' + (narrow ? 10 : 7) + 'px;margin-bottom:10px">' + sw +
      '<input id="fq-capColor" type="color" value="' + col + '" title="手动颜色（关掉自动配色后才生效）"' +
      ' style="all:unset;cursor:pointer;width:' + (narrow ? 26 : 22) + 'px;height:' + (narrow ? 26 : 22) +
      'px;border:1px solid #2f3a44;border-radius:6px;background:#141a20;"></div>' +
      '<label style="display:flex;align-items:center;gap:6px;margin:-2px 0 9px;font-size:11px;line-height:1.5">' +
      '<input id="fq-capAuto" type="checkbox"' + (CAP_CFG.autoColor === 0 ? '' : ' checked') + '>按专业自动配色（套装对不上会变色）</label>' +
      '<div style="opacity:.5;font-size:10.5px;margin-bottom:5px">目标等级（留空＝升一级）</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">' + cells + '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px">' +
      '<button id="fq-capReset" style="all:unset;cursor:pointer;padding:3px 10px;border:1px solid #2f3a44;border-radius:8px;opacity:.85">恢复默认</button>' +
      '<span style="opacity:.38;font-size:10px">按游戏经验表算</span></div>';
    document.body.appendChild(box);

    // 位置：贴在胶囊下方；下面放不下就放上面
    const cap = document.querySelector('.fq-inlbar');
    const place = () => {
      const bh = box.offsetHeight || 240;
      let x = narrow ? 7 : 200, y = 90;
      if (cap && cap.getBoundingClientRect().width) {
        const r = cap.getBoundingClientRect();
        x = r.left;
        y = r.bottom + 8;
        if (y + bh > vh - 8) y = Math.max(8, r.top - bh - 8);
      }
      box.style.left = Math.round(Math.min(Math.max(6, x), Math.max(6, vw - w - 6))) + 'px';
      box.style.top = Math.round(Math.min(Math.max(6, y), Math.max(6, vh - bh - 6))) + 'px';
    };
    place();
    requestAnimationFrame(place);

    const close = () => { if (box.isConnected) box.remove(); };
    box.querySelector('#fq-capClose').onclick = close;
    const _ac = box.querySelector('#fq-capAuto');
    if (_ac) _ac.onchange = e => { CAP_CFG.autoColor = e.target.checked ? 1 : 0; capSave(); close(); try { renderInline(); } catch (er) {} };
    document.addEventListener('keydown', function esc(ev) {
      if (ev.key !== 'Escape') return;
      document.removeEventListener('keydown', esc);
      close();
    });
    setTimeout(() => {
      const off = ev => {
        if (!box.isConnected) { document.removeEventListener('pointerdown', off, true); return; }
        if (box.contains(ev.target) || (ev.target.closest && ev.target.closest('.fq-inlbar'))) return;
        box.remove(); document.removeEventListener('pointerdown', off, true);
      };
      document.addEventListener('pointerdown', off, true);
    }, 0);

    box.querySelector('#fq-capReset').onclick = () => {
      CAP_CFG.color = '#4ade80'; CAP_CFG.target = {}; capSave();
      box.remove(); buildSettings();
      try { renderInline(); } catch (e) {}
    };
    box.querySelectorAll('[data-c]').forEach(b => {
      b.onclick = () => {
        CAP_CFG.color = b.dataset.c; capSave();
        box.querySelectorAll('[data-c]').forEach(x => {
          x.style.boxShadow = '0 0 0 ' + (x.dataset.c.toLowerCase() === b.dataset.c.toLowerCase() ? '2px #fff' : '0 transparent');
        });
        box.querySelector('#fq-capColor').value = b.dataset.c;
        box.querySelectorAll('.fq-setT').forEach(t => { t.style.color = b.dataset.c; });
        try { renderInline(); } catch (e) {}
      };
    });
    box.querySelector('#fq-capColor').oninput = e => {
      CAP_CFG.color = e.target.value; capSave();
      box.querySelectorAll('[data-c]').forEach(x => { x.style.boxShadow = '0 0 0 0 transparent'; });
      box.querySelectorAll('.fq-setT').forEach(t => { t.style.color = e.target.value; });
      try { renderInline(); } catch (e) {}
    };
    box.querySelectorAll('.fq-setT').forEach(inp => {
      inp.oninput = () => {
        const k = inp.dataset.k, n = Math.round(+inp.value);
        if (!isFinite(n) || n <= 0) delete CAP_CFG.target[k];
        else CAP_CFG.target[k] = Math.min(200, n);
        capSave();
        try { renderInline(); } catch (e) {}
      };
    });
  }
  /* ---------------- 开始制作 / 采集对话框：升级预估（照 FishIdle HUD 的样子） ---------------- */
  const FQ_DLG_ID = 'fq-dlg-info';
  const fqDlgRow = (k, v, accent) =>
    '<div style="display:flex;justify-content:space-between;gap:16px;' + (accent ? 'font-weight:700;' : '') + '">' +
    '<span style="opacity:.7;">' + k + '</span>' +
    '<span style="color:' + (accent ? '#4ade80' : 'inherit') + ';">' + v + '</span></div>';
  const fqCum = lv => (lv >= 1 && lv <= LIFE_CUM.length ? LIFE_CUM[lv - 1] : 0);
  function fqDlgTargetInfo(name, isGather) {
    let key = '', per = 0, t = 0, unit = '件', title = name;
    if (isGather) {
      let node = null;
      for (const n of nodes) {
        if (!n.yields) continue;
        const hit = n.yields.find(y => y.name === name || name.indexOf(y.name) === 0 || y.name.indexOf(name) === 0);
        if (hit) { node = n; break; }
      }
      if (!node) return null;
      key = 'g:' + node.skill; per = node.xp; t = node.sec; unit = '次';
      title = name + '（' + node.skill + ' ' + node.tier + '）';
    } else if (recipes[name]) {
      const r = recipes[name][0];
      key = 'c:' + r.profession; per = r.xp; t = r.sec;
      title = name + '（' + (PROF[r.profession] || r.profession) + '）';
    } else {
      return null;
    }
    const inf = gLevel(key);
    if (!inf.lv || !inf.next) return null;
    return { key, per, t, unit, title, lv: inf.lv, xp: inf.xp, next: inf.next };
  }
  function fqDlgMount() {
    if (!/(^|\.)fishidle\.com$/.test(location.hostname)) return;
    if (window.FQ_OPT && window.FQ_OPT.growth === 0) { const o0 = document.getElementById('fq-dlg-info'); if (o0) o0.remove(); return; }
    const dlg = document.querySelector('[role=dialog]');
    const old = document.getElementById(FQ_DLG_ID);
    if (!dlg) { if (old) old.remove(); return; }
    const text = (dlg.innerText || '').replace(/\s+/g, ' ');
    if (text.indexOf('重复次数') < 0) { if (old) old.remove(); return; }
    const gm = text.match(/开始(?:采集|钓鱼|伐木|采矿)\s*[×x]\s*([^\s]+)/);
    const am = text.match(/开始炼金\s*[×x]\s*([^\s]+)/);
    const mm = gm || am || text.match(/开始(?!采集|战斗|炼金)[^×\s]*\s*[×x]\s*([^\s]+)/);
    if (!mm) { if (old) old.remove(); return; }
    const name = mm[1];
    const info = fqDlgTargetInfo(name, !!gm);
    if (!info) { if (old) old.remove(); return; }

    const keepTarget = old && old.dataset.name === name ? (+old.dataset.target || info.lv + 1) : info.lv + 1;
    if (old && old.dataset.name === name && old.parentElement) {
      // 同一配方：只刷新数字，避免输入框被打断
      fqDlgRender(old, info, keepTarget);
      return;
    }
    if (old) old.remove();

    const anchor = [...dlg.querySelectorAll('button')].find(b => (b.innerText || '').trim() === '添加到队列');
    let target = anchor ? anchor.closest('div') : null;
    if (!target) {
      target = [...dlg.querySelectorAll('div')]
        .filter(d => !d.querySelector('div') && (d.innerText || '').indexOf('重复次数') >= 0 && (d.innerText || '').length < 200).pop() || null;
    }
    if (!target || !target.parentNode) return;

    const host = document.createElement('div');
    host.id = FQ_DLG_ID;
    host.dataset.name = name;
    host.dataset.target = String(keepTarget);
    host.style.cssText = 'margin:8px 0;padding:8px 10px;border-radius:8px;font-size:12px;line-height:1.7;' +
      'background:rgba(120,160,255,.08);border:1px dashed rgba(120,160,255,.35);color:inherit;';
    host.innerHTML = '<div class="fq-drows"></div>' +
      '<label style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12px;">' +
      '<span style="opacity:.7;">目标等级</span>' +
      '<input class="fq-dtarget" type="number" step="1" min="' + (info.lv + 1) + '" max="200" value="' + keepTarget + '"' +
      ' style="all:unset;width:56px;text-align:center;padding:2px 4px;border:1px solid rgba(120,160,255,.35);' +
      'border-radius:6px;background:rgba(120,160,255,.08);color:inherit;">' +
      '<span style="opacity:.55;">按游戏帮助的生活技能经验表计算</span></label>';
    target.parentNode.insertBefore(host, target);

    const inp = host.querySelector('.fq-dtarget');
    inp.addEventListener('input', () => {
      const n = Math.round(+inp.value);
      if (!isFinite(n)) return;
      const t2 = Math.min(200, Math.max(info.lv + 1, n));
      host.dataset.target = String(t2);
      fqDlgRender(host, info, t2);
    });
    fqDlgRender(host, info, keepTarget);
  }
  function fqDlgRender(host, info, target) {
    const box = host.querySelector('.fq-drows');
    if (!box) return;
    const need = Math.max(0, (fqCum(target) || 0) - (fqCum(info.lv) || 0) - info.xp);
    const times = info.per > 0 ? Math.ceil(need / info.per) : 0;
    let html = fqDlgRow('升到 Lv.' + target + '（还需 ' + short(need) + ' xp）', times ? fmt(times) + ' 次' : '单次经验待采样', true);
    if (info.t > 0) html += fqDlgRow('预计时间（单次 ≈ ' + info.t.toFixed(1) + ' 秒）', '≈ ' + gDur(times * info.t), true);

    const dlg = host.closest('[role=dialog]');
    const rep = dlg ? dlg.querySelector('input[aria-label="重复次数"]') : null;
    const raw = (rep && rep.value ? String(rep.value) : '').trim();
    const cnt = raw === '∞' || raw.toUpperCase() === 'MAX' ? Infinity : (isFinite(+raw) && +raw > 0 ? Math.floor(+raw) : null);
    if (cnt === Infinity) {
      html += fqDlgRow('本次 ∞ 次', '料尽为止', true);
    } else if (cnt) {
      html += fqDlgRow('本次 ' + fmt(cnt) + ' 次',
        (info.t > 0 ? '≈ ' + gDur(cnt * info.t) : '—') + ' · +' + short(cnt * info.per) + ' xp', true);
    }
    if (info.t > 0) {
      const perHour = Math.round(3600 / info.t);
      html += fqDlgRow('每小时', '≈' + fmt(perHour) + ' ' + info.unit + ' · +' + short(perHour * info.per) + ' xp');
    }
    box.innerHTML = html;
  }
  function short(n) {
    if (!isFinite(n)) return '—';
    n = Math.round(n);
    if (n >= 1e9) return (n / 1e9).toFixed(n >= 1e10 ? 0 : 1).replace(/\.0$/, '') + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e4) return (n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return String(n);
  }

  function inlineWatch() {
    const host = document.querySelector('header') || document.querySelector('.game-layout__sidebar--left');
    if (!host || host.__fqInlWatch) return;
    host.__fqInlWatch = 1;
    let timer = 0;
    new MutationObserver(rs => {
      for (let i = 0; i < rs.length; i++) {
        const r = rs[i], t = r.target;
        if (t && t.closest && t.closest('.fq-inlbar,.fq-livebar,.fq-offhint,.fq-resobar')) continue;
        let own = true;
        const ns = Array.prototype.slice.call(r.addedNodes).concat(Array.prototype.slice.call(r.removedNodes));
        for (let j = 0; j < ns.length; j++) {
          const nd = ns[j];
          if (nd.nodeType !== 1 || !/(^| )fq-/.test(String(nd.className || ''))) { own = false; break; }
        }
        if (own) continue;
        clearTimeout(timer);
        timer = setTimeout(() => { try { renderInline(); } catch (e) {} }, 400);
        return;
      }
    }).observe(host, { childList: true, subtree: true });
  }

  function growthCard(key) {
    const inf = gLevel(key), label = gLabel(key), icon = gIcon(key);
    if (!inf.lv) {
      return `<div class="fq-card" data-gk="${key}" style="cursor:default">
        <div class="ch"><span class="icon" style="background:#2a333b">${icon}</span><span class="nm">${label}</span><span class="tb">未读取</span></div>
        <div class="l2">没读到游戏里的等级：在游戏页打开本面板即可自动读；也可手填当前等级</div>
        <div class="l3"><input class="fq-glv" data-gk="${key}" type="number" min="1" max="200" placeholder="当前等级" style="width:104px;background:#1b2026;border:1px solid #3a4750;color:#dfe6f0;border-radius:6px;padding:3px 6px"></div>
      </div>`;
    }
    const tgt = gTarget(inf.lv);
    const need = Math.max(0, (LIFE_CUM[tgt - 1] || 0) - (LIFE_CUM[inf.lv - 1] || 0) - inf.xp);
    const acts = gActs(key, inf.lv), best = acts[0];
    const times = best ? Math.ceil(need / best.xp) : 0;
    const pct = inf.next ? Math.max(0, Math.min(100, inf.xp / inf.next * 100)) : 0;
    const nTier = gNextTier(inf.lv);
    const toTier = Math.max(0, (LIFE_CUM[nTier - 1] || 0) - (LIFE_CUM[inf.lv - 1] || 0) - inf.xp);
    return `<div class="fq-card" data-gk="${key}">
      <div class="ch"><span class="icon" style="background:#2a333b">${icon}</span>
        <span class="nm">${label}</span><span class="tb">Lv.${inf.lv}${inf.src === 'manual' ? ' · 手填' : ''}</span></div>
      <div style="height:5px;background:#1b2026;border-radius:3px;overflow:hidden;margin:3px 0 6px"><div style="height:100%;width:${pct.toFixed(1)}%;background:linear-gradient(90deg,#2f9e7a,#5fd0a8)"></div></div>
      <div class="l2">本级 ${inf.xp ? fmt(inf.xp) : '0'} / ${fmt(inf.next)} xp（${pct.toFixed(1)}%）· 还差 <b style="color:#f5c451">${fmt(Math.max(0, inf.next - inf.xp))}</b></div>
      <div class="l2">到 Lv.${tgt} 还需 <b>${fmt(need)}</b> xp · 单次 +${best ? best.xp : 0}${best ? '（' + best.name + '）' : ''}</div>
      <div class="l3"><span class="p">${best ? fmt(times) + ' 次' : '—'}</span><span class="u">${best ? best.sec.toFixed(1) + ' 秒/次' : ''}</span><span class="d">${best ? gDur(times * best.sec) : ''}</span></div>
      <div class="l2">下一阶位 Lv.${nTier} 还差 ${fmt(toTier)} xp · 最快 ≈ ${best ? fmt(Math.round(best.rate)) + ' xp/时' : '—'}</div>
    </div>`;
  }
  function renderGrowth(g) {
    if (!g) return;
    g.className = 'fq-grid g2';
    const hasGame = !!gameStore();
    const bar = `<div class="fq-card" style="grid-column:1/-1;cursor:default">
      <div class="l2">${hasGame ? '已读到游戏数据：等级与经验来自当前角色，进入本页/每 6 秒刷新' : '没读到游戏数据：请在 fishidle.com 游戏页使用本脚本；或在卡片里手填当前等级（按该级 0 经验起算）'}</div>
      <div class="l2">口径：经验表取自游戏「帮助 → 经验表 → 生活技能」；单次经验已含等级差惩罚（等级 − 阶位×29）与 70 级后缓速；时间按你设的采集技能 / 制作类别加速折算。</div>
    </div>`;
    g.innerHTML = bar + GROW_KEYS.map(growthCard).join('');
    g.querySelectorAll('.fq-card[data-gk]').forEach(c => {
      c.onclick = ev => { if (ev.target.classList.contains('fq-glv')) return; openGrowthDetail(c.dataset.gk); };
    });
    g.querySelectorAll('.fq-glv').forEach(inp => {
      inp.onchange = () => {
        const v = Math.max(1, Math.min(200, +inp.value || 0));
        if (!v) return;
        growthManual[inp.dataset.gk] = { lv: v, xp: 0 };
        LS.set('fq_growth', growthManual);
        renderGrowth(g);
      };
    });
  }
  function buildGrowthMid() {
    const inf = gLevel(state.gkey);
    const opts = [['next', '升一级'], ['10', 'Lv.10 · T2'], ['20', 'Lv.20 · T3'], ['35', 'Lv.35 · T4'], ['50', 'Lv.50 · T5'], ['65', 'Lv.65 · T6'], ['80', 'Lv.80 · T7'], ['100', 'Lv.100'], ['150', 'Lv.150'], ['200', 'Lv.200']];
    $('#fq-mid').innerHTML = `<div class="grp">${gLabel(state.gkey)}${inf.lv ? ' · Lv.' + inf.lv : ''} · 目标等级</div>` +
      opts.map(([v, t]) => `<a data-gt="${v}" class="${state.gtarget === v ? 'on' : ''}">${t}${v !== 'next' && inf.lv && +v <= inf.lv ? '<span class="c">已过</span>' : ''}</a>`).join('');
    $('#fq-mid').querySelectorAll('a').forEach(a => a.onclick = () => { state.gtarget = a.dataset.gt; render(); });
  }
  function openGrowthDetail(key) {
    const inf = gLevel(key);
    if (!inf.lv) return;
    const acts = gActs(key, inf.lv).slice(0, 14);
    const tgt = gTarget(inf.lv);
    const need = Math.max(0, (LIFE_CUM[tgt - 1] || 0) - (LIFE_CUM[inf.lv - 1] || 0) - inf.xp);
    const rows = acts.map(a => `<div class="row"><span class="k">${a.name} <span style="color:#7d8b99;font-size:11px">${a.sub}</span></span>
      <span class="v">+${a.xp} · ${a.sec.toFixed(1)}s · ${fmt(Math.round(a.rate))}/时</span></div>`).join('');
    showDrawer(`<div class="fq-dh"><span class="t">${gLabel(key)} Lv.${inf.lv}</span>
      <span style="color:#8fa0ae;font-size:11.5px">${inf.xp} / ${inf.next} xp · 到 Lv.${tgt} 还需 ${fmt(need)} xp · 按 xp/小时 排序</span>
      <button class="x" id="fq-closeDrawer">关闭</button></div>
      <div class="fq-dbody"><div class="fq-dcol" style="flex:1">
        <div class="fq-tree">${rows || '<div class="fq-empty">当前等级没有可用动作</div>'}</div>
        <div class="fq-kpi">
          <div><div class="k">升到 Lv.${tgt}</div><div class="v">${fmt(need)} xp</div></div>
          <div><div class="k">最快动作</div><div class="v g">${acts[0] ? acts[0].name : '—'}</div></div>
          <div><div class="k">需要次数</div><div class="v">${acts[0] ? fmt(Math.ceil(need / acts[0].xp)) + ' 次' : '—'}</div></div>
          <div><div class="k">折合时间</div><div class="v g">${acts[0] ? gDur(Math.ceil(need / acts[0].xp) * acts[0].sec) : '—'}</div></div>
        </div>
      </div></div>`);
    $('#fq-closeDrawer').onclick = () => { $('#fq-drawer').className = 'fq-drawer'; };
  }

  function render() {
    if (state.mode === 'growth') state.mode = 'gather';
    const accInp = $('#fq-acc');
    if (accInp && document.activeElement !== accInp) accInp.value = accNow();
    const accLbl = $('#fq-accLbl');
    if (accLbl) accLbl.textContent = state.mode === 'gather' ? '本技能加速%' : '本专业加速%';
    const tierBar = $('#fq-tiers');
    if (tierBar) tierBar.style.display = state.mode === 'gather' ? 'none' : '';
    buildNav(); buildMid();
    const _gTop = panel.querySelector('.fq-top'), _gPar = panel.querySelector('.fq-params');
    const _hideBar = state.mode === 'growth' || state.mode === 'help' || state.mode === 'opt';
    if (_gTop) _gTop.style.display = _hideBar ? 'none' : '';
    if (_gPar) _gPar.style.display = _hideBar ? 'none' : '';
    $('#fq-tiers').innerHTML = ['', 1, 2, 3, 4, 5, 6, 7, 8].map(t =>
      `<button data-t="${t}" class="${(state.tier === String(t) || (!state.tier && !t)) ? 'on' : ''}">${t ? 'T' + t : '全部'}</button>`).join('');
    $('#fq-tiers').querySelectorAll('button').forEach(b => b.onclick = () => { state.tier = b.dataset.t; render(); });
    $('#fq-sum').innerHTML = state.mode === 'market'
      ? `行情 ${mkt ? `更新于 <b>${hhmmss(mkt.updatedAt || mkt.at)}</b> · 10 分钟一次` : '未读取'} · <b>${state.hours}</b>小时 · ${state.mode === 'gather' ? '技能' : '专业'}加速 <b>${accNow()}%</b> · ${state.matMode === 'buy' ? '材料外购' : '全自产'} · 日收益按卖价估${Object.keys(myStore).length ? ` · 已填价 ${Object.keys(myStore).length} 个` : ''}`
      : `目标 <b>${fmtMoney(state.target)}</b>/天 · <b>${state.hours}</b>小时 · ${state.mode === 'gather' ? '本技能' : '本专业'}加速 <b>${accNow()}%</b> · ${state.yieldMode === 'min' ? '保底产量' : '平均产量'} · ${state.matMode === 'buy' ? '材料外购' : '全自产'}${Object.keys(accMap).length ? ` · 单独设置 ${Object.keys(accMap).length} 项` : ''}${Object.keys(myStore).length ? ` · 已填价 ${Object.keys(myStore).length} 个` : ''}`;
    renderGrid();
    buildAccBox();
    const dk = $('#fq-mktDock');
    if (dk) { dk.classList.toggle('on', !!state.dock); dk.textContent = state.dock ? '收起行情榜' : '行情榜'; }
    $('#fq-foot').innerHTML = `数据：${DATA.meta.recipes} 条配方 / ${DATA.meta.nodes} 个采集区域 · 版本 ${DATA.meta.versions.recipes} · 脚本 v${FQ_VER} · 全部本地计算`;
    LS.set('fq_state', state);
  }
  // 刷新但保留当前打开的详情
  function refreshKeep() {
    memoClear();
    render();
    if (state.open && recipes[state.open]) openCraftDetail(state.open);
  }
  function refresh() { memoClear(); state.open = null; $('#fq-drawer').className = 'fq-drawer'; render(); }
  setInterval(() => {
    try { renderInline(); } catch (e) {}
    if (state.mode !== 'growth') return;
    if (!panel || panel.style.display === 'none') return;
    try { renderGrowth($('#fq-grid')); } catch (e) {}
  }, 6000);

  /* ---------------- 事件 ---------------- */
  $('#fq-target').value = fmtMoney(state.target).replace('—', '0');
  $('#fq-hours').value = state.hours;
  $('#fq-acc').value = accNow();
  $('#fq-q').value = state.q || '';
  $('#fq-target').oninput = e => { const v = parseAmount(e.target.value); if (v > 0) { state.target = v; refreshKeep(); } };
  $('#fq-target').onblur = e => { e.target.value = fmtMoney(state.target).replace('—', '0'); };
  $('#fq-hours').oninput = e => { state.hours = +e.target.value || 0; refreshKeep(); };
  $('#fq-acc').oninput = e => {
    accMap[accKeyNow()] = +e.target.value || 0;
    LS.set('fq_accmap', accMap);
    refreshKeep();
  };
  $('#fq-q').oninput = e => { state.q = e.target.value; renderGrid(); };
  $('#fq-accBtn').onclick = () => {
    const box = $('#fq-accbox');
    box.classList.toggle('show');
    $('#fq-accBtn').classList.toggle('on', box.classList.contains('show'));
  };
  function closeAccBox() {
    $('#fq-accbox').classList.remove('show');
    $('#fq-accBtn').classList.remove('on');
  }
  document.addEventListener('mousedown', e => {
    const box = $('#fq-accbox');
    if (!box || !box.classList.contains('show')) return;
    if (box.contains(e.target) || $('#fq-accBtn').contains(e.target)) return;
    closeAccBox();
  });
  $('#fq-yieldSeg').querySelectorAll('button').forEach(b => {
    if (b.dataset.v === state.yieldMode) $('#fq-yieldSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    b.onclick = () => {
      state.yieldMode = b.dataset.v;
      $('#fq-yieldSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      refreshKeep();
    };
  });
  $('#fq-matSeg').querySelectorAll('button').forEach(b => {
    if (b.dataset.v === state.matMode) $('#fq-matSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    b.onclick = () => {
      state.matMode = b.dataset.v;
      $('#fq-matSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      refreshKeep();
    };
  });
  $('#fq-dens').onclick = () => {
    state.dens = state.dens ? 0 : 1;
    $('#fq-dens').textContent = state.dens ? '舒适' : '紧凑';
    $('#fq-grid').style.gridTemplateColumns = state.dens ? 'repeat(auto-fill,minmax(280px,1fr))' : 'repeat(auto-fill,minmax(228px,1fr))';
  };
  $('#fq-grid').addEventListener('click', e => {
    const c = e.target.closest('.fq-card');
    if (!c) return;
    if (c.dataset.craft) { const n = decodeURIComponent(c.dataset.craft); state.open = n; openCraftDetail(n); }
    else if (c.dataset.gather) {
      const k = decodeURIComponent(c.dataset.gather).split('@');
      const node = nodes.find(x => x.skill === state.skill && x.area === k[0]);
      if (!node) return;
      const y = node.yields.find(q => q.name === k[1]);
      state.open = null; openGatherDetail(node, y);
    }
  });

  /* ---------------- 拖动（rAF + transform，避免整块重排） ---------------- */
  function dragEl(el, onEnd, handle) {
    let sx = 0, sy = 0, ox = 0, oy = 0, nx = 0, ny = 0, dx = 0, dy = 0, moved = false, active = false, raf = 0;
    const h = handle || el;
    const apply = () => {
      raf = 0;
      const w = el.offsetWidth || 44, ht = el.offsetHeight || 44;
      const maxX = Math.max(0, window.innerWidth - (w <= window.innerWidth ? w : 340));
      const maxY = Math.max(0, window.innerHeight - (ht <= window.innerHeight ? ht : 140));
      nx = Math.min(maxX, Math.max(0, ox + dx));
      ny = Math.min(maxY, Math.max(0, oy + dy));
      el.style.transform = 'translate3d(' + (nx - ox) + 'px,' + (ny - oy) + 'px,0)';
    };
    h.addEventListener('pointerdown', ev => {
      if (ev.target.tagName === 'BUTTON') return;
      if (el.classList.contains('fq-panel') && el.classList.contains('fq-phone')) return; // 手机全屏不拖
      if (ev.button != null && ev.button !== 0) return;
      moved = false; active = true;
      sx = ev.clientX; sy = ev.clientY;
      ox = el.getBoundingClientRect().left; oy = el.getBoundingClientRect().top;
      nx = ox; ny = oy; dx = dy = 0;
      el.classList.add('fq-dragging');
      try { h.setPointerCapture(ev.pointerId); } catch (e) {}
      const mm = e => {
        if (!active) return;
        dx = e.clientX - sx; dy = e.clientY - sy;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        if (!raf) raf = requestAnimationFrame(apply);
      };
      const mu = () => {
        if (!active) return;
        active = false;
        if (raf) { cancelAnimationFrame(raf); raf = 0; apply(); }
        h.removeEventListener('pointermove', mm);
        h.removeEventListener('pointerup', mu);
        h.removeEventListener('pointercancel', mu);
        el.classList.remove('fq-dragging');
        el.style.transform = '';
        el.style.left = nx + 'px';
        el.style.top = ny + 'px';
        if (onEnd) onEnd(moved);
      };
      h.addEventListener('pointermove', mm);
      h.addEventListener('pointerup', mu);
      h.addEventListener('pointercancel', mu);
    });
  }
  dragEl(launch, moved => {
    if (!moved) return;
    LS.set('fq_pos', { x: parseFloat(launch.style.left), y: parseFloat(launch.style.top) });
    launch._fqDragEnd = Date.now();   // 标记刚拖完，吞掉紧随其后的 click
  });
  dragEl(panel, moved => {
    if (!moved) return;
    LS.set('fq_box', { x: parseFloat(panel.style.left), y: parseFloat(panel.style.top) });
    if (state.dock && state.dmode === 'panel') dockApply();
  }, panel.querySelector('.fq-head'));

  /* ---------------- 横向筛选行：鼠标滚轮直接当横向滑 ---------------- */
  function fqWheelX(el) {
    if (!el || el._fqWheel) return;
    el._fqWheel = 1;
    el.addEventListener('wheel', ev => {
      if (el.scrollWidth <= el.clientWidth + 2) return;      // 没溢出就交给页面正常滚
      const unit = ev.deltaMode === 1 ? 16 : (ev.deltaMode === 2 ? el.clientWidth : 1);
      const raw = Math.abs(ev.deltaY) >= Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX;
      const d = raw * unit;
      if (!d) return;
      const before = el.scrollLeft;
      el.scrollLeft = before + d;
      if (el.scrollLeft !== before || Math.abs(d) > 8) ev.preventDefault();
    }, { passive: false });
  }
  fqWheelX(panel.querySelector('.fq-side'));
  fqWheelX($('#fq-mid'));
  fqWheelX($('#fq-tiers'));

  const savedBox = LS.get('fq_box', null);

  /* ---------------- 布局模式：窄屏自动切手机版 ---------------- */
  function applyLayout() {
    const phone = window.innerWidth < 620;
    const compact = phone || panel.offsetWidth < 640;
    panel.classList.toggle('fq-phone', phone);
    panel.classList.toggle('fq-compact', compact);
    panel.classList.toggle('fq-short', panel.offsetHeight < 560);
    if (!phone) {
      const w = Math.min(panel.offsetWidth || 1060, window.innerWidth - 8);
      const h = Math.min(panel.offsetHeight || 680, window.innerHeight - 8);
      panel.style.width = Math.max(480, w) + 'px';
      panel.style.height = Math.max(340, h) + 'px';
    }
    return phone;
  }

  function lockBg(on) {
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.style.overscrollBehavior = on ? 'none' : '';
  }

  launch.addEventListener('click', () => {
    // 拖动图标松手后浏览器还会补一次 click，这里吃掉
    if (launch._fqDragEnd && Date.now() - launch._fqDragEnd < 700) return;
    panel.style.display = 'flex';
    const phone = applyLayout();
    lockBg(phone);
    if (state.mode === 'market') loadMarket(false);   // 超过 10 分钟才真正发请求
    if (phone) { panel.style.left = '0px'; panel.style.top = '0px'; return; }
    const bw = panel.offsetWidth, bh = panel.offsetHeight;
    if (savedBox && savedBox.x != null) {
      panel.style.left = Math.min(window.innerWidth - bw - 8, Math.max(8, savedBox.x)) + 'px';
      panel.style.top = Math.min(window.innerHeight - bh - 8, Math.max(8, savedBox.y)) + 'px';
    } else {
      const x = parseFloat(launch.style.left) || 18, y = parseFloat(launch.style.top) || 140;
      panel.style.left = Math.min(window.innerWidth - bw - 8, Math.max(8, x)) + 'px';
      panel.style.top = Math.min(window.innerHeight - bh - 8, Math.max(8, y)) + 'px';
    }
  });
  $('#fq-min').onclick = () => { panel.style.display = 'none'; lockBg(false); closeAccBox(); };

  /* ---------------- 缩放：四边 + 四角都能拉 ---------------- */
  const num = v => (isFinite(parseFloat(v)) ? parseFloat(v) : 0);
  const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const MINW = 480, MINH = 340;
  const size = LS.get('fq_size', null);
  if (size && size.w && size.h) {
    panel.style.width = Math.min(size.w, window.innerWidth - 12) + 'px';
    panel.style.height = Math.min(size.h, window.innerHeight - 12) + 'px';
  }
  function startResize(ev) {
    if (panel.classList.contains('fq-phone')) return;
    const dir = ev.currentTarget.dataset.rs || 'se';
    ev.preventDefault(); ev.stopPropagation();
    const r0 = panel.getBoundingClientRect();
    const sx = ev.clientX, sy = ev.clientY;
    panel.classList.add('fq-rs-active');
    document.body.style.userSelect = 'none';
    const mm = e => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      const vw = window.innerWidth, vh = window.innerHeight;
      let x = r0.left, y = r0.top, w = r0.width, h = r0.height;
      if (dir.includes('e')) w = clampN(r0.width + dx, MINW, vw - 8 - x);
      if (dir.includes('s')) h = clampN(r0.height + dy, MINH, vh - 8 - y);
      if (dir.includes('w')) {
        w = clampN(r0.width - dx, MINW, r0.left + r0.width - 4);
        x = r0.left + r0.width - w;
      }
      if (dir.includes('n')) {
        h = clampN(r0.height - dy, MINH, r0.top + r0.height - 4);
        y = r0.top + r0.height - h;
      }
      if (x < 4) { w = Math.max(MINW, w - (4 - x)); x = 4; }
      if (y < 4) { h = Math.max(MINH, h - (4 - y)); y = 4; }
      panel.style.left = Math.round(x) + 'px';
      panel.style.top = Math.round(y) + 'px';
      panel.style.width = Math.round(w) + 'px';
      panel.style.height = Math.round(h) + 'px';
      panel.classList.toggle('fq-compact', vw < 620 || w < 640);
      panel.classList.toggle('fq-short', h < 560);
      if (state.dock && state.dmode === 'panel') dockApply();
    };
    const mu = () => {
      document.removeEventListener('pointermove', mm);
      document.removeEventListener('pointerup', mu);
      document.removeEventListener('pointercancel', mu);
      document.body.style.userSelect = '';
      panel.classList.remove('fq-rs-active');
      if (!panel.classList.contains('fq-phone')) {
        LS.set('fq_size', { w: panel.offsetWidth, h: panel.offsetHeight });
        LS.set('fq_box', { x: num(panel.style.left), y: num(panel.style.top) });
      }
    };
    document.addEventListener('pointermove', mm);
    document.addEventListener('pointerup', mu);
    document.addEventListener('pointercancel', mu);
  }
  panel.querySelectorAll('.fq-rs').forEach(h => h.addEventListener('pointerdown', startResize));
  window.addEventListener('resize', () => {
    if (panel.style.display === 'none') return;
    const phone = applyLayout();
    lockBg(phone);
    if (phone) { panel.style.left = '0px'; panel.style.top = '0px'; return; }
    const w = Math.min(panel.offsetWidth, window.innerWidth - 8);
    const h = Math.min(panel.offsetHeight, window.innerHeight - 8);
    panel.style.width = w + 'px';
    panel.style.height = h + 'px';
    panel.style.left = Math.min(num(panel.style.left) || 8, window.innerWidth - w - 8) + 'px';
    panel.style.top = Math.min(num(panel.style.top) || 8, window.innerHeight - h - 8) + 'px';
    const dw = document.getElementById('fq-drawer');
    if (dw && dw.classList.contains('show')) fitDrawer(dw);
  });

  if (state.dock) {
    dockEl.classList.add('show');
    if (!state.dmode) state.dmode = 'game';
    loadMarket(false);
    dockApply();
    renderDock();
  }

  render();
  try { renderInline(); inlineWatch(); fqDlgMount(); } catch (e) {}
  setInterval(() => { try { fqDlgMount(); } catch (e) {} }, 700);
  document.addEventListener('click', () => setTimeout(() => { try { fqDlgMount(); } catch (e) {} }, 120), true);
  if (state.mode === 'market') loadMarket(false);
  console.log('%c[FishIdle 定价器] v' + FQ_VER + ' 已就绪' +
    (document.getElementById('fq-root') ? '，左上角「价」图标点开即可' : '，但 #fq-root 没挂上'),
    'color:#4dd6b0');
})();