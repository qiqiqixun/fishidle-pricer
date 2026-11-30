// ==UserScript==
// @name         FishIdle 定价器
// @namespace    fishidle.pricer
// @version      1.6.2
// @description  在 FishIdle 游戏页叠加定价浮层：目标日收益 → 每件该卖多少钱；也可填自己的售价，反算日均收入与分均收入。支持按类别分别设加速、材料可逐个选择自产或外购。
// @author       you
// @match        https://fishidle.com/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==UserScript==

(function () {
  'use strict';
  const FQ_VER = '1.6.2';
  if (window.top !== window.self) return; // 只在顶层页面挂载，避免 iframe 里重复画一套
  if (document.getElementById('fq-root')) { console.log('[FishIdle 定价器] 已有实例，跳过重复挂载'); return; }
  window.__fqPricerLoaded = true;
  console.log('%c[FishIdle 定价器] v' + FQ_VER + ' 启动中…', 'color:#4dd6b0;font-weight:700');

  const DATA = {"meta":{"items":851,"recipes":617,"nodes":28,"versions":{"items":"92cc4252eb444e0a","recipes":"ce8e1be2a1298e72"}},"nodes":[{"skill":"采矿","area":"铜矿石","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"铜矿石","min":2,"max":4}]},{"skill":"采矿","area":"铁矿石","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"铁矿石","min":2,"max":4}]},{"skill":"采矿","area":"锡矿石","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"锡矿石","min":2,"max":4}]},{"skill":"采矿","area":"银矿石","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"银矿石","min":2,"max":4}]},{"skill":"采矿","area":"金矿石","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"金矿石","min":2,"max":4}]},{"skill":"采矿","area":"秘银矿石","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"秘银矿石","min":2,"max":4}]},{"skill":"采矿","area":"星陨矿石","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"星陨矿石","min":2,"max":4}]},{"skill":"伐木","area":"普通原木","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"普通原木","min":1,"max":2}]},{"skill":"伐木","area":"桦木","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"桦木","min":1,"max":2}]},{"skill":"伐木","area":"枫木","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"枫木","min":1,"max":2}]},{"skill":"伐木","area":"柚木","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"柚木","min":1,"max":2}]},{"skill":"伐木","area":"紫杉木","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"紫杉木","min":1,"max":2}]},{"skill":"伐木","area":"魔法木","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"魔法木","min":1,"max":2}]},{"skill":"伐木","area":"古树原木","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"古树原木","min":1,"max":2}]},{"skill":"采集","area":"村庄农田","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"棉花","min":1.0,"max":2.0},{"name":"小麦","min":1.0,"max":2.0},{"name":"鸡蛋","min":1.0,"max":2.0},{"name":"野草","min":1.0,"max":2.0}]},{"skill":"采集","area":"河边草甸","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"亚麻","min":1.0,"max":2.0},{"name":"薄荷","min":1.0,"max":2.0},{"name":"蒲公英","min":1.0,"max":2.0},{"name":"浆果","min":1.0,"max":2.0}]},{"skill":"采集","area":"丛林边缘","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"蚕茧","min":1.0,"max":2.0},{"name":"野果","min":1.0,"max":2.0},{"name":"蘑菇","min":1.0,"max":2.0},{"name":"树脂","min":1.0,"max":2.0}]},{"skill":"采集","area":"深林","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"蜘蛛丝","min":1.0,"max":2.0},{"name":"灵芝","min":1.0,"max":2.0},{"name":"蜂蜜","min":1.0,"max":2.0},{"name":"松果","min":1.0,"max":2.0}]},{"skill":"采集","area":"高原草甸","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"月光亚麻","min":1.0,"max":2.0},{"name":"高山草药","min":1.0,"max":2.0},{"name":"羽毛","min":1.0,"max":2.0},{"name":"风晶石","min":1.0,"max":2.0}]},{"skill":"采集","area":"秘境花园","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"星光蚕茧","min":1.0,"max":2.0},{"name":"月光花","min":1.0,"max":2.0},{"name":"精灵草","min":1.0,"max":2.0},{"name":"幻彩蝶翅","min":1.0,"max":2.0}]},{"skill":"采集","area":"上古遗迹","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"古神丝","min":1.0,"max":2.0},{"name":"古树果实","min":1.0,"max":2.0},{"name":"混沌孢子","min":1.0,"max":2.0},{"name":"龙鳞苔","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"小溪","tier":"T1","sec":2.0,"xp":10,"yields":[{"name":"小鲫鱼","min":1.0,"max":2.0},{"name":"溪虾","min":1.0,"max":2.0},{"name":"河蚌","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"池塘","tier":"T2","sec":3.0,"xp":22,"yields":[{"name":"鲤鱼","min":1.0,"max":2.0},{"name":"草鱼","min":1.0,"max":2.0},{"name":"泥鳅","min":1.0,"max":2.0},{"name":"螺蛳","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"大湖","tier":"T3","sec":4.6,"xp":42,"yields":[{"name":"鲈鱼","min":1.0,"max":2.0},{"name":"银鱼","min":1.0,"max":2.0},{"name":"湖虾","min":1.0,"max":2.0},{"name":"田螺","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"大河","tier":"T4","sec":7.1,"xp":75,"yields":[{"name":"鳜鱼","min":1.0,"max":2.0},{"name":"鲶鱼","min":1.0,"max":2.0},{"name":"黄鳝","min":1.0,"max":2.0},{"name":"河蟹","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"河口","tier":"T5","sec":10.8,"xp":130,"yields":[{"name":"鲟鱼","min":1.0,"max":2.0},{"name":"海鲈","min":1.0,"max":2.0},{"name":"文蛤","min":1.0,"max":2.0},{"name":"跳跳鱼","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"近海","tier":"T6","sec":16.4,"xp":210,"yields":[{"name":"金枪鱼","min":1.0,"max":2.0},{"name":"龙虾","min":1.0,"max":2.0},{"name":"扇贝","min":1.0,"max":2.0},{"name":"墨鱼","min":1.0,"max":2.0}]},{"skill":"钓鱼","area":"深海","tier":"T7","sec":25.0,"xp":330,"yields":[{"name":"蓝鳍金枪鱼","min":1.0,"max":2.0},{"name":"珍珠贝","min":1.0,"max":2.0},{"name":"海龙","min":1.0,"max":2.0},{"name":"深海章鱼","min":1.0,"max":2.0}]}],"gather":{"铜矿石":{"sec":2.0,"skill":"采矿","area":"铜矿石","tier":"T1","ymin":2,"ymax":4},"铁矿石":{"sec":3.0,"skill":"采矿","area":"铁矿石","tier":"T2","ymin":2,"ymax":4},"锡矿石":{"sec":4.6,"skill":"采矿","area":"锡矿石","tier":"T3","ymin":2,"ymax":4},"银矿石":{"sec":7.1,"skill":"采矿","area":"银矿石","tier":"T4","ymin":2,"ymax":4},"金矿石":{"sec":10.8,"skill":"采矿","area":"金矿石","tier":"T5","ymin":2,"ymax":4},"秘银矿石":{"sec":16.4,"skill":"采矿","area":"秘银矿石","tier":"T6","ymin":2,"ymax":4},"星陨矿石":{"sec":25.0,"skill":"采矿","area":"星陨矿石","tier":"T7","ymin":2,"ymax":4},"普通原木":{"sec":2.0,"skill":"伐木","area":"普通原木","tier":"T1","ymin":1,"ymax":2},"桦木":{"sec":3.0,"skill":"伐木","area":"桦木","tier":"T2","ymin":1,"ymax":2},"枫木":{"sec":4.6,"skill":"伐木","area":"枫木","tier":"T3","ymin":1,"ymax":2},"柚木":{"sec":7.1,"skill":"伐木","area":"柚木","tier":"T4","ymin":1,"ymax":2},"紫杉木":{"sec":10.8,"skill":"伐木","area":"紫杉木","tier":"T5","ymin":1,"ymax":2},"魔法木":{"sec":16.4,"skill":"伐木","area":"魔法木","tier":"T6","ymin":1,"ymax":2},"古树原木":{"sec":25.0,"skill":"伐木","area":"古树原木","tier":"T7","ymin":1,"ymax":2},"棉花":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"小麦":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"鸡蛋":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"野草":{"sec":2.0,"skill":"采集","area":"村庄农田","tier":"T1","ymin":1.0,"ymax":2.0},"亚麻":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"薄荷":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"蒲公英":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"浆果":{"sec":3.0,"skill":"采集","area":"河边草甸","tier":"T2","ymin":1.0,"ymax":2.0},"蚕茧":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"野果":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"蘑菇":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"树脂":{"sec":4.6,"skill":"采集","area":"丛林边缘","tier":"T3","ymin":1.0,"ymax":2.0},"蜘蛛丝":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"灵芝":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"蜂蜜":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"松果":{"sec":7.1,"skill":"采集","area":"深林","tier":"T4","ymin":1.0,"ymax":2.0},"月光亚麻":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"高山草药":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"羽毛":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"风晶石":{"sec":10.8,"skill":"采集","area":"高原草甸","tier":"T5","ymin":1.0,"ymax":2.0},"星光蚕茧":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"月光花":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"精灵草":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"幻彩蝶翅":{"sec":16.4,"skill":"采集","area":"秘境花园","tier":"T6","ymin":1.0,"ymax":2.0},"古神丝":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"古树果实":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"混沌孢子":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"龙鳞苔":{"sec":25.0,"skill":"采集","area":"上古遗迹","tier":"T7","ymin":1.0,"ymax":2.0},"小鲫鱼":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"溪虾":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"河蚌":{"sec":2.0,"skill":"钓鱼","area":"小溪","tier":"T1","ymin":1.0,"ymax":2.0},"鲤鱼":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"草鱼":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"泥鳅":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"螺蛳":{"sec":3.0,"skill":"钓鱼","area":"池塘","tier":"T2","ymin":1.0,"ymax":2.0},"鲈鱼":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"银鱼":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"湖虾":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"田螺":{"sec":4.6,"skill":"钓鱼","area":"大湖","tier":"T3","ymin":1.0,"ymax":2.0},"鳜鱼":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"鲶鱼":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"黄鳝":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"河蟹":{"sec":7.1,"skill":"钓鱼","area":"大河","tier":"T4","ymin":1.0,"ymax":2.0},"鲟鱼":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"海鲈":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"文蛤":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"跳跳鱼":{"sec":10.8,"skill":"钓鱼","area":"河口","tier":"T5","ymin":1.0,"ymax":2.0},"金枪鱼":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"龙虾":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"扇贝":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"墨鱼":{"sec":16.4,"skill":"钓鱼","area":"近海","tier":"T6","ymin":1.0,"ymax":2.0},"蓝鳍金枪鱼":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"珍珠贝":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"海龙":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0},"深海章鱼":{"sec":25.0,"skill":"钓鱼","area":"深海","tier":"T7","ymin":1.0,"ymax":2.0}},"recipes":{"普通木棍":[{"recipeId":1,"profession":"Artisan","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"普通原木","qty":1}]}],"桦木棍":[{"recipeId":2,"profession":"Artisan","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"桦木","qty":1}]}],"枫木棍":[{"recipeId":3,"profession":"Artisan","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"枫木","qty":1}]}],"柚木棍":[{"recipeId":4,"profession":"Artisan","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"柚木","qty":1}]}],"紫杉木棍":[{"recipeId":5,"profession":"Artisan","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"紫杉木","qty":1}]}],"魔法木棍":[{"recipeId":6,"profession":"Artisan","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"魔法木","qty":1}]}],"古树木棍":[{"recipeId":7,"profession":"Artisan","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古树原木","qty":1}]}],"普通木板":[{"recipeId":8,"profession":"Artisan","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"普通原木","qty":1}]}],"桦木板":[{"recipeId":9,"profession":"Artisan","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"桦木","qty":1}]}],"枫木板":[{"recipeId":10,"profession":"Artisan","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"枫木","qty":1}]}],"柚木板":[{"recipeId":11,"profession":"Artisan","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"柚木","qty":1}]}],"紫杉木板":[{"recipeId":12,"profession":"Artisan","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"紫杉木","qty":1}]}],"魔法木板":[{"recipeId":13,"profession":"Artisan","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"魔法木","qty":1}]}],"古树木板":[{"recipeId":14,"profession":"Artisan","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古树原木","qty":1}]}],"铜锭":[{"recipeId":15,"profession":"Smithing","category":"材料","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"铜矿石","qty":2}]}],"铁锭":[{"recipeId":16,"profession":"Smithing","category":"材料","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"铁矿石","qty":2}]}],"锡锭":[{"recipeId":17,"profession":"Smithing","category":"材料","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"锡矿石","qty":2}]}],"银锭":[{"recipeId":18,"profession":"Smithing","category":"材料","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"银矿石","qty":2}]}],"金锭":[{"recipeId":19,"profession":"Smithing","category":"材料","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"金矿石","qty":2}]}],"秘银锭":[{"recipeId":20,"profession":"Smithing","category":"材料","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"秘银矿石","qty":2}]}],"星陨锭":[{"recipeId":21,"profession":"Smithing","category":"材料","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"星陨矿石","qty":2}]}],"棉线":[{"recipeId":22,"profession":"Tailoring","category":"材料","sec":2.0,"qty":3,"xp":10,"ingredients":[{"name":"棉花","qty":2}]}],"亚麻线":[{"recipeId":23,"profession":"Tailoring","category":"材料","sec":3.0,"qty":3,"xp":22,"ingredients":[{"name":"亚麻","qty":2}]}],"蚕丝":[{"recipeId":24,"profession":"Tailoring","category":"材料","sec":4.6,"qty":3,"xp":42,"ingredients":[{"name":"蚕茧","qty":2}]}],"蛛网线":[{"recipeId":25,"profession":"Tailoring","category":"材料","sec":7.1,"qty":3,"xp":75,"ingredients":[{"name":"蜘蛛丝","qty":2}]}],"月光线":[{"recipeId":26,"profession":"Tailoring","category":"材料","sec":10.8,"qty":3,"xp":130,"ingredients":[{"name":"月光亚麻","qty":2}]}],"星丝":[{"recipeId":27,"profession":"Tailoring","category":"材料","sec":16.4,"qty":3,"xp":210,"ingredients":[{"name":"星光蚕茧","qty":2}]}],"古神线":[{"recipeId":28,"profession":"Tailoring","category":"材料","sec":25.0,"qty":3,"xp":330,"ingredients":[{"name":"古神丝","qty":2}]}],"棉布":[{"recipeId":29,"profession":"Tailoring","category":"材料","sec":2.0,"qty":2,"xp":10,"ingredients":[{"name":"棉线","qty":3}]}],"亚麻布":[{"recipeId":30,"profession":"Tailoring","category":"材料","sec":3.0,"qty":2,"xp":22,"ingredients":[{"name":"亚麻线","qty":3}]}],"丝绸":[{"recipeId":31,"profession":"Tailoring","category":"材料","sec":4.6,"qty":2,"xp":42,"ingredients":[{"name":"蚕丝","qty":3}]}],"蛛网布":[{"recipeId":32,"profession":"Tailoring","category":"材料","sec":7.1,"qty":2,"xp":75,"ingredients":[{"name":"蛛网线","qty":3}]}],"月光布":[{"recipeId":33,"profession":"Tailoring","category":"材料","sec":10.8,"qty":2,"xp":130,"ingredients":[{"name":"月光线","qty":3}]}],"星光绸":[{"recipeId":34,"profession":"Tailoring","category":"材料","sec":16.4,"qty":2,"xp":210,"ingredients":[{"name":"星丝","qty":3}]}],"古神布":[{"recipeId":35,"profession":"Tailoring","category":"材料","sec":25.0,"qty":2,"xp":330,"ingredients":[{"name":"古神线","qty":3}]}],"木斧":[{"recipeId":36,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":7},{"name":"普通木板","qty":11}]}],"铜斧":[{"recipeId":37,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":14},{"name":"铜锭","qty":14},{"name":"木斧","qty":1}]}],"铁斧":[{"recipeId":38,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":21},{"name":"铁锭","qty":21},{"name":"铜斧","qty":1}]}],"精钢斧":[{"recipeId":39,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":25},{"name":"锡锭","qty":19},{"name":"银锭","qty":19},{"name":"铁斧","qty":1}]}],"金斧":[{"recipeId":40,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":42},{"name":"金锭","qty":42},{"name":"精钢斧","qty":1}]}],"秘银斧":[{"recipeId":41,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":56},{"name":"秘银锭","qty":56},{"name":"金斧","qty":1}]}],"星陨斧":[{"recipeId":42,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银斧","qty":1}]}],"木镐":[{"recipeId":43,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":7},{"name":"普通木板","qty":11}]}],"铜镐":[{"recipeId":44,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":14},{"name":"铜锭","qty":14},{"name":"木镐","qty":1}]}],"铁镐":[{"recipeId":45,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":21},{"name":"铁锭","qty":21},{"name":"铜镐","qty":1}]}],"精钢镐":[{"recipeId":46,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":25},{"name":"锡锭","qty":19},{"name":"银锭","qty":19},{"name":"铁镐","qty":1}]}],"金镐":[{"recipeId":47,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":42},{"name":"金锭","qty":42},{"name":"精钢镐","qty":1}]}],"秘银镐":[{"recipeId":48,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":56},{"name":"秘银锭","qty":56},{"name":"金镐","qty":1}]}],"星陨镐":[{"recipeId":49,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银镐","qty":1}]}],"木制鱼竿":[{"recipeId":50,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木板","qty":7},{"name":"棉线","qty":11}]}],"铜制鱼竿":[{"recipeId":51,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木板","qty":9},{"name":"铜锭","qty":5},{"name":"亚麻线","qty":14},{"name":"木制鱼竿","qty":1}]}],"精巧鱼竿":[{"recipeId":52,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木板","qty":17},{"name":"蚕丝","qty":25},{"name":"铜制鱼竿","qty":1}]}],"复合鱼竿":[{"recipeId":53,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木板","qty":21},{"name":"锡锭","qty":5},{"name":"银锭","qty":6},{"name":"蛛网线","qty":31},{"name":"精巧鱼竿","qty":1}]}],"月光鱼竿":[{"recipeId":54,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木板","qty":28},{"name":"金锭","qty":14},{"name":"月光线","qty":43},{"name":"复合鱼竿","qty":1}]}],"星光鱼竿":[{"recipeId":55,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木板","qty":37},{"name":"秘银锭","qty":19},{"name":"星丝","qty":56},{"name":"月光鱼竿","qty":1}]}],"神术鱼竿":[{"recipeId":56,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木板","qty":48},{"name":"星陨锭","qty":24},{"name":"古神线","qty":72},{"name":"星光鱼竿","qty":1}]}],"木制镰刀":[{"recipeId":57,"profession":"Artisan","category":"采集工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜镰刀":[{"recipeId":58,"profession":"Artisan","category":"采集工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":10},{"name":"铜锭","qty":10},{"name":"木制镰刀","qty":1}]}],"铁镰刀":[{"recipeId":59,"profession":"Artisan","category":"采集工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":15},{"name":"铁锭","qty":15},{"name":"铜镰刀","qty":1}]}],"银镰刀":[{"recipeId":60,"profession":"Artisan","category":"采集工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":22},{"name":"锡锭","qty":11},{"name":"银锭","qty":11},{"name":"铁镰刀","qty":1}]}],"金镰刀":[{"recipeId":61,"profession":"Artisan","category":"采集工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":31},{"name":"金锭","qty":31},{"name":"银镰刀","qty":1}]}],"秘银镰刀":[{"recipeId":62,"profession":"Artisan","category":"采集工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":41},{"name":"秘银锭","qty":41},{"name":"金镰刀","qty":1}]}],"星陨镰刀":[{"recipeId":63,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":52},{"name":"星陨锭","qty":52},{"name":"秘银镰刀","qty":1}]}],"木凿":[{"recipeId":400,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜凿":[{"recipeId":401,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木凿","qty":1}]}],"铁凿":[{"recipeId":402,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜凿","qty":1}]}],"精钢凿":[{"recipeId":403,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁凿","qty":1}]}],"金凿":[{"recipeId":404,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢凿","qty":1}]}],"秘银凿":[{"recipeId":405,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金凿","qty":1}]}],"星陨凿":[{"recipeId":406,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银凿","qty":1}]}],"木锤":[{"recipeId":407,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜锤":[{"recipeId":408,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木锤","qty":1}]}],"铁锤":[{"recipeId":409,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜锤","qty":1}]}],"精钢锤":[{"recipeId":410,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁锤","qty":1}]}],"金锤":[{"recipeId":411,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢锤","qty":1}]}],"秘银锤":[{"recipeId":412,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金锤","qty":1}]}],"星陨锤":[{"recipeId":413,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银锤","qty":1}]}],"木柄剪刀":[{"recipeId":414,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜剪刀":[{"recipeId":415,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木柄剪刀","qty":1}]}],"铁剪刀":[{"recipeId":416,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜剪刀","qty":1}]}],"精钢剪刀":[{"recipeId":417,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁剪刀","qty":1}]}],"金剪刀":[{"recipeId":418,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢剪刀","qty":1}]}],"秘银剪刀":[{"recipeId":419,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金剪刀","qty":1}]}],"星陨剪刀":[{"recipeId":420,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银剪刀","qty":1}]}],"木锅铲":[{"recipeId":421,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜锅铲":[{"recipeId":422,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木锅铲","qty":1}]}],"铁锅铲":[{"recipeId":423,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜锅铲","qty":1}]}],"精钢锅铲":[{"recipeId":424,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁锅铲","qty":1}]}],"金锅铲":[{"recipeId":425,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢锅铲","qty":1}]}],"秘银锅铲":[{"recipeId":426,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金锅铲","qty":1}]}],"星陨锅铲":[{"recipeId":427,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银锅铲","qty":1}]}],"星辰斧":[{"recipeId":430,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"年轮断片","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨斧","qty":1}]}],"星辰镐":[{"recipeId":431,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"矿脉碎核","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨镐","qty":1}]}],"星辰鱼竿":[{"recipeId":432,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"退潮遗鳞","qty":5},{"name":"古树木板","qty":30},{"name":"星陨锭","qty":20},{"name":"古神线","qty":50},{"name":"神术鱼竿","qty":1}]}],"星辰镰刀":[{"recipeId":433,"profession":"Artisan","category":"采集工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"藤络残环","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨镰刀","qty":1}]}],"星辰凿":[{"recipeId":434,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"无对榫芯","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":50},{"name":"星陨锭","qty":25},{"name":"星陨凿","qty":1}]}],"星辰锤":[{"recipeId":435,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"不熄炉芯","qty":5},{"name":"古树木棍","qty":50},{"name":"星陨锭","qty":50},{"name":"星陨锤","qty":1}]}],"星辰剪刀":[{"recipeId":436,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"牵梦线头","qty":5},{"name":"古树木棍","qty":25},{"name":"星陨锭","qty":50},{"name":"古神线","qty":25},{"name":"星陨剪刀","qty":1}]}],"星辰锅铲":[{"recipeId":437,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"初味焦晶","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"星陨锅铲","qty":1}]}],"星辰坩埚钳":[{"recipeId":438,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"悬瓶之滴","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"星陨坩埚钳","qty":1}]}],"星辰强化锤":[{"recipeId":439,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1800,"ingredients":[{"name":"未竟灵印","qty":5},{"name":"古树木棍","qty":25},{"name":"古树木板","qty":25},{"name":"星陨锭","qty":50},{"name":"神话强化锤","qty":1}]}],"铜巨剑":[{"recipeId":500,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨剑":[{"recipeId":501,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨剑","qty":1}]}],"锡巨剑":[{"recipeId":502,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨剑","qty":1}]}],"银巨剑":[{"recipeId":503,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨剑","qty":1}]}],"金巨剑":[{"recipeId":504,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨剑","qty":1}]}],"秘银巨剑":[{"recipeId":505,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨剑","qty":1}]}],"星陨巨剑":[{"recipeId":506,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨剑","qty":1}]}],"铜巨锤":[{"recipeId":507,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨锤":[{"recipeId":508,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨锤","qty":1}]}],"锡巨锤":[{"recipeId":509,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨锤","qty":1}]}],"银巨锤":[{"recipeId":510,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨锤","qty":1}]}],"金巨锤":[{"recipeId":511,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨锤","qty":1}]}],"秘银巨锤":[{"recipeId":512,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨锤","qty":1}]}],"星陨巨锤":[{"recipeId":513,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨锤","qty":1}]}],"铜巨斧":[{"recipeId":514,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":7},{"name":"铜锭","qty":11}]}],"铁巨斧":[{"recipeId":515,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":11},{"name":"铁锭","qty":17},{"name":"铜巨斧","qty":1}]}],"锡巨斧":[{"recipeId":516,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":17},{"name":"锡锭","qty":25},{"name":"铁巨斧","qty":1}]}],"银巨斧":[{"recipeId":517,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":25},{"name":"银锭","qty":37},{"name":"锡巨斧","qty":1}]}],"金巨斧":[{"recipeId":518,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":34},{"name":"金锭","qty":51},{"name":"银巨斧","qty":1}]}],"秘银巨斧":[{"recipeId":519,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":45},{"name":"秘银锭","qty":67},{"name":"金巨斧","qty":1}]}],"星陨巨斧":[{"recipeId":520,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":58},{"name":"星陨锭","qty":87},{"name":"秘银巨斧","qty":1}]}],"铜战剑":[{"recipeId":521,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战剑":[{"recipeId":522,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战剑","qty":1}]}],"锡战剑":[{"recipeId":523,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战剑","qty":1}]}],"银战剑":[{"recipeId":524,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战剑","qty":1}]}],"金战剑":[{"recipeId":525,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战剑","qty":1}]}],"秘银战剑":[{"recipeId":526,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战剑","qty":1}]}],"星陨战剑":[{"recipeId":527,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战剑","qty":1}]}],"铜战锤":[{"recipeId":528,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战锤":[{"recipeId":529,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战锤","qty":1}]}],"锡战锤":[{"recipeId":530,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战锤","qty":1}]}],"银战锤":[{"recipeId":531,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战锤","qty":1}]}],"金战锤":[{"recipeId":532,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战锤","qty":1}]}],"秘银战锤":[{"recipeId":533,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战锤","qty":1}]}],"星陨战锤":[{"recipeId":534,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战锤","qty":1}]}],"铜战斧":[{"recipeId":535,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":5},{"name":"铜锭","qty":9}]}],"铁战斧":[{"recipeId":536,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":8},{"name":"铁锭","qty":16},{"name":"铜战斧","qty":1}]}],"锡战斧":[{"recipeId":537,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":12},{"name":"锡锭","qty":24},{"name":"铁战斧","qty":1}]}],"银战斧":[{"recipeId":538,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":18},{"name":"银锭","qty":35},{"name":"锡战斧","qty":1}]}],"金战斧":[{"recipeId":539,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":24},{"name":"金锭","qty":49},{"name":"银战斧","qty":1}]}],"秘银战斧":[{"recipeId":540,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":32},{"name":"秘银锭","qty":64},{"name":"金战斧","qty":1}]}],"星陨战斧":[{"recipeId":541,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":38},{"name":"星陨锭","qty":76},{"name":"秘银战斧","qty":1}]}],"铜盾":[{"recipeId":542,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":9},{"name":"铜锭","qty":9}]}],"铁盾":[{"recipeId":543,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":14},{"name":"铁锭","qty":14},{"name":"铜盾","qty":1}]}],"锡盾":[{"recipeId":544,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":21},{"name":"锡锭","qty":21},{"name":"铁盾","qty":1}]}],"银盾":[{"recipeId":545,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":31},{"name":"银锭","qty":31},{"name":"锡盾","qty":1}]}],"金盾":[{"recipeId":546,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":42},{"name":"金锭","qty":42},{"name":"银盾","qty":1}]}],"秘银盾":[{"recipeId":547,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":56},{"name":"金盾","qty":1}]}],"星陨盾":[{"recipeId":548,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":72},{"name":"星陨锭","qty":72},{"name":"秘银盾","qty":1}]}],"铜头盔":[{"recipeId":549,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁头盔":[{"recipeId":550,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜头盔","qty":1}]}],"锡头盔":[{"recipeId":551,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁头盔","qty":1}]}],"银头盔":[{"recipeId":552,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡头盔","qty":1}]}],"金头盔":[{"recipeId":553,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银头盔","qty":1}]}],"秘银头盔":[{"recipeId":554,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金头盔","qty":1}]}],"星陨头盔":[{"recipeId":555,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银头盔","qty":1}]}],"铜战靴":[{"recipeId":556,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁战靴":[{"recipeId":557,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜战靴","qty":1}]}],"锡战靴":[{"recipeId":558,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁战靴","qty":1}]}],"银战靴":[{"recipeId":559,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡战靴","qty":1}]}],"金战靴":[{"recipeId":560,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银战靴","qty":1}]}],"秘银战靴":[{"recipeId":561,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金战靴","qty":1}]}],"星陨战靴":[{"recipeId":562,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银战靴","qty":1}]}],"铜胸甲":[{"recipeId":563,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":14}]}],"铁胸甲":[{"recipeId":564,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":24},{"name":"铜胸甲","qty":1}]}],"锡胸甲":[{"recipeId":565,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":36},{"name":"铁胸甲","qty":1}]}],"银胸甲":[{"recipeId":566,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":52},{"name":"锡胸甲","qty":1}]}],"金胸甲":[{"recipeId":567,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":74},{"name":"银胸甲","qty":1}]}],"秘银胸甲":[{"recipeId":568,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":96},{"name":"金胸甲","qty":1}]}],"星陨胸甲":[{"recipeId":569,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":114},{"name":"秘银胸甲","qty":1}]}],"铜护手":[{"recipeId":570,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":12}]}],"铁护手":[{"recipeId":571,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":20},{"name":"铜护手","qty":1}]}],"锡护手":[{"recipeId":572,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":30},{"name":"铁护手","qty":1}]}],"银护手":[{"recipeId":573,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":45},{"name":"锡护手","qty":1}]}],"金护手":[{"recipeId":574,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":62},{"name":"银护手","qty":1}]}],"秘银护手":[{"recipeId":575,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":82},{"name":"金护手","qty":1}]}],"星陨护手":[{"recipeId":576,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":105},{"name":"秘银护手","qty":1}]}],"铜护腿":[{"recipeId":577,"profession":"Smithing","category":"板甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":14}]}],"铁护腿":[{"recipeId":578,"profession":"Smithing","category":"板甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":24},{"name":"铜护腿","qty":1}]}],"锡护腿":[{"recipeId":579,"profession":"Smithing","category":"板甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":36},{"name":"铁护腿","qty":1}]}],"银护腿":[{"recipeId":580,"profession":"Smithing","category":"板甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":52},{"name":"锡护腿","qty":1}]}],"金护腿":[{"recipeId":581,"profession":"Smithing","category":"板甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":74},{"name":"银护腿","qty":1}]}],"秘银护腿":[{"recipeId":582,"profession":"Smithing","category":"板甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":96},{"name":"金护腿","qty":1}]}],"星陨护腿":[{"recipeId":583,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":114},{"name":"秘银护腿","qty":1}]}],"普通木弓":[{"recipeId":584,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":7},{"name":"棉线","qty":7}]}],"桦木弓":[{"recipeId":585,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":11},{"name":"亚麻线","qty":11},{"name":"普通木弓","qty":1}]}],"枫木弓":[{"recipeId":586,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":17},{"name":"蚕丝","qty":17},{"name":"桦木弓","qty":1}]}],"柚木弓":[{"recipeId":587,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":25},{"name":"蛛网线","qty":25},{"name":"枫木弓","qty":1}]}],"紫杉木弓":[{"recipeId":588,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":34},{"name":"月光线","qty":34},{"name":"柚木弓","qty":1}]}],"魔法木弓":[{"recipeId":589,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":45},{"name":"星丝","qty":45},{"name":"紫杉木弓","qty":1}]}],"古树木弓":[{"recipeId":590,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":58},{"name":"古神线","qty":58},{"name":"魔法木弓","qty":1}]}],"普通木弩":[{"recipeId":591,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木板","qty":9},{"name":"铜锭","qty":5},{"name":"棉线","qty":5}]}],"桦木弩":[{"recipeId":592,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木板","qty":14},{"name":"铁锭","qty":7},{"name":"亚麻线","qty":7},{"name":"普通木弩","qty":1}]}],"枫木弩":[{"recipeId":593,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木板","qty":21},{"name":"锡锭","qty":10},{"name":"蚕丝","qty":10},{"name":"桦木弩","qty":1}]}],"柚木弩":[{"recipeId":594,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木板","qty":31},{"name":"银锭","qty":16},{"name":"蛛网线","qty":16},{"name":"枫木弩","qty":1}]}],"紫杉木弩":[{"recipeId":595,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"月光线","qty":21},{"name":"柚木弩","qty":1}]}],"魔法木弩":[{"recipeId":596,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"星丝","qty":28},{"name":"紫杉木弩","qty":1}]}],"古树木弩":[{"recipeId":597,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"古神线","qty":36},{"name":"魔法木弩","qty":1}]}],"铜匕首":[{"recipeId":598,"profession":"Smithing","category":"近战武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"铜锭","qty":6}]}],"铁匕首":[{"recipeId":599,"profession":"Smithing","category":"近战武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"铁锭","qty":10},{"name":"铜匕首","qty":1}]}],"锡匕首":[{"recipeId":600,"profession":"Smithing","category":"近战武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"锡锭","qty":15},{"name":"铁匕首","qty":1}]}],"银匕首":[{"recipeId":601,"profession":"Smithing","category":"近战武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"银锭","qty":22},{"name":"锡匕首","qty":1}]}],"金匕首":[{"recipeId":602,"profession":"Smithing","category":"近战武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金锭","qty":31},{"name":"银匕首","qty":1}]}],"秘银匕首":[{"recipeId":603,"profession":"Smithing","category":"近战武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"秘银锭","qty":41},{"name":"金匕首","qty":1}]}],"星陨匕首":[{"recipeId":604,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"星陨锭","qty":52},{"name":"秘银匕首","qty":1}]}],"兔皮皮帽":[{"recipeId":605,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":9},{"name":"棉布","qty":5}]}],"狼皮皮帽":[{"recipeId":606,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":16},{"name":"亚麻布","qty":8},{"name":"兔皮皮帽","qty":1}]}],"虎皮皮帽":[{"recipeId":607,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":24},{"name":"丝绸","qty":12},{"name":"狼皮皮帽","qty":1}]}],"熊皮皮帽":[{"recipeId":608,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":35},{"name":"蛛网布","qty":18},{"name":"虎皮皮帽","qty":1}]}],"隼皮皮帽":[{"recipeId":609,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":49},{"name":"月光布","qty":24},{"name":"熊皮皮帽","qty":1}]}],"幻鹿皮皮帽":[{"recipeId":610,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":64},{"name":"星光绸","qty":32},{"name":"隼皮皮帽","qty":1}]}],"龙鳞皮皮帽":[{"recipeId":611,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":76},{"name":"古神布","qty":38},{"name":"幻鹿皮皮帽","qty":1}]}],"兔皮皮靴":[{"recipeId":612,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":9},{"name":"棉布","qty":5}]}],"狼皮皮靴":[{"recipeId":613,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":16},{"name":"亚麻布","qty":8},{"name":"兔皮皮靴","qty":1}]}],"虎皮皮靴":[{"recipeId":614,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":24},{"name":"丝绸","qty":12},{"name":"狼皮皮靴","qty":1}]}],"熊皮皮靴":[{"recipeId":615,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":35},{"name":"蛛网布","qty":18},{"name":"虎皮皮靴","qty":1}]}],"隼皮皮靴":[{"recipeId":616,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":49},{"name":"月光布","qty":24},{"name":"熊皮皮靴","qty":1}]}],"幻鹿皮皮靴":[{"recipeId":617,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":64},{"name":"星光绸","qty":32},{"name":"隼皮皮靴","qty":1}]}],"龙鳞皮皮靴":[{"recipeId":618,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":76},{"name":"古神布","qty":38},{"name":"幻鹿皮皮靴","qty":1}]}],"兔皮皮甲衣":[{"recipeId":619,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":13},{"name":"棉布","qty":5}]}],"狼皮皮甲衣":[{"recipeId":620,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":21},{"name":"亚麻布","qty":7},{"name":"兔皮皮甲衣","qty":1}]}],"虎皮皮甲衣":[{"recipeId":621,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":32},{"name":"丝绸","qty":10},{"name":"狼皮皮甲衣","qty":1}]}],"熊皮皮甲衣":[{"recipeId":622,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":46},{"name":"蛛网布","qty":16},{"name":"虎皮皮甲衣","qty":1}]}],"隼皮皮甲衣":[{"recipeId":623,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":64},{"name":"月光布","qty":21},{"name":"熊皮皮甲衣","qty":1}]}],"幻鹿皮皮甲衣":[{"recipeId":624,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":84},{"name":"星光绸","qty":28},{"name":"隼皮皮甲衣","qty":1}]}],"龙鳞皮皮甲衣":[{"recipeId":625,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":109},{"name":"古神布","qty":36},{"name":"幻鹿皮皮甲衣","qty":1}]}],"兔皮护腕":[{"recipeId":626,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":6},{"name":"棉布","qty":6}]}],"狼皮护腕":[{"recipeId":627,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":10},{"name":"亚麻布","qty":10},{"name":"兔皮护腕","qty":1}]}],"虎皮护腕":[{"recipeId":628,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":15},{"name":"丝绸","qty":15},{"name":"狼皮护腕","qty":1}]}],"熊皮护腕":[{"recipeId":629,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":22},{"name":"蛛网布","qty":22},{"name":"虎皮护腕","qty":1}]}],"隼皮护腕":[{"recipeId":630,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":31},{"name":"月光布","qty":31},{"name":"熊皮护腕","qty":1}]}],"幻鹿皮护腕":[{"recipeId":631,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":41},{"name":"星光绸","qty":41},{"name":"隼皮护腕","qty":1}]}],"龙鳞皮护腕":[{"recipeId":632,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":52},{"name":"古神布","qty":52},{"name":"幻鹿皮护腕","qty":1}]}],"兔皮皮甲裤":[{"recipeId":633,"profession":"Tailoring","category":"皮甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"兔皮","qty":13},{"name":"棉布","qty":5}]}],"狼皮皮甲裤":[{"recipeId":634,"profession":"Tailoring","category":"皮甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"狼皮","qty":21},{"name":"亚麻布","qty":7},{"name":"兔皮皮甲裤","qty":1}]}],"虎皮皮甲裤":[{"recipeId":635,"profession":"Tailoring","category":"皮甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"虎皮","qty":32},{"name":"丝绸","qty":10},{"name":"狼皮皮甲裤","qty":1}]}],"熊皮皮甲裤":[{"recipeId":636,"profession":"Tailoring","category":"皮甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"熊皮","qty":46},{"name":"蛛网布","qty":16},{"name":"虎皮皮甲裤","qty":1}]}],"隼皮皮甲裤":[{"recipeId":637,"profession":"Tailoring","category":"皮甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"隼皮","qty":64},{"name":"月光布","qty":21},{"name":"熊皮皮甲裤","qty":1}]}],"幻鹿皮皮甲裤":[{"recipeId":638,"profession":"Tailoring","category":"皮甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"幻鹿皮","qty":84},{"name":"星光绸","qty":28},{"name":"隼皮皮甲裤","qty":1}]}],"龙鳞皮皮甲裤":[{"recipeId":639,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"龙鳞皮","qty":109},{"name":"古神布","qty":36},{"name":"幻鹿皮皮甲裤","qty":1}]}],"普通木法杖":[{"recipeId":654,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":7},{"name":"棉线","qty":4},{"name":"棉布","qty":7}]}],"桦木法杖":[{"recipeId":655,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":11},{"name":"亚麻线","qty":6},{"name":"亚麻布","qty":11},{"name":"普通木法杖","qty":1}]}],"枫木法杖":[{"recipeId":656,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":17},{"name":"蚕丝","qty":8},{"name":"丝绸","qty":17},{"name":"桦木法杖","qty":1}]}],"柚木法杖":[{"recipeId":657,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":25},{"name":"蛛网线","qty":13},{"name":"蛛网布","qty":25},{"name":"枫木法杖","qty":1}]}],"紫杉木法杖":[{"recipeId":658,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":34},{"name":"月光线","qty":17},{"name":"月光布","qty":34},{"name":"柚木法杖","qty":1}]}],"魔法木法杖":[{"recipeId":659,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":45},{"name":"星丝","qty":22},{"name":"星光绸","qty":45},{"name":"紫杉木法杖","qty":1}]}],"古树木法杖":[{"recipeId":660,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":58},{"name":"古神线","qty":29},{"name":"古神布","qty":58},{"name":"魔法木法杖","qty":1}]}],"普通木魔杖":[{"recipeId":661,"profession":"Artisan","category":"远程武器","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"普通木棍","qty":5},{"name":"棉线","qty":5},{"name":"棉布","qty":5}]}],"桦木魔杖":[{"recipeId":662,"profession":"Artisan","category":"远程武器","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"桦木棍","qty":8},{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":8},{"name":"普通木魔杖","qty":1}]}],"枫木魔杖":[{"recipeId":663,"profession":"Artisan","category":"远程武器","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"枫木棍","qty":12},{"name":"蚕丝","qty":12},{"name":"丝绸","qty":12},{"name":"桦木魔杖","qty":1}]}],"柚木魔杖":[{"recipeId":664,"profession":"Artisan","category":"远程武器","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"柚木棍","qty":18},{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":18},{"name":"枫木魔杖","qty":1}]}],"紫杉木魔杖":[{"recipeId":665,"profession":"Artisan","category":"远程武器","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木棍","qty":24},{"name":"月光线","qty":24},{"name":"月光布","qty":24},{"name":"柚木魔杖","qty":1}]}],"魔法木魔杖":[{"recipeId":666,"profession":"Artisan","category":"远程武器","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"魔法木棍","qty":32},{"name":"星丝","qty":32},{"name":"星光绸","qty":32},{"name":"紫杉木魔杖","qty":1}]}],"古树木魔杖":[{"recipeId":667,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古树木棍","qty":38},{"name":"古神线","qty":38},{"name":"古神布","qty":38},{"name":"魔法木魔杖","qty":1}]}],"棉布魔典":[{"recipeId":668,"profession":"Tailoring","category":"副手","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":11},{"name":"棉布","qty":7}]}],"亚麻布魔典":[{"recipeId":669,"profession":"Tailoring","category":"副手","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":17},{"name":"亚麻布","qty":11},{"name":"棉布魔典","qty":1}]}],"丝绸魔典":[{"recipeId":670,"profession":"Tailoring","category":"副手","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":25},{"name":"丝绸","qty":17},{"name":"亚麻布魔典","qty":1}]}],"蛛网布魔典":[{"recipeId":671,"profession":"Tailoring","category":"副手","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":37},{"name":"蛛网布","qty":25},{"name":"丝绸魔典","qty":1}]}],"月光布魔典":[{"recipeId":672,"profession":"Tailoring","category":"副手","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":51},{"name":"月光布","qty":34},{"name":"蛛网布魔典","qty":1}]}],"星光绸魔典":[{"recipeId":673,"profession":"Tailoring","category":"副手","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":67},{"name":"星光绸","qty":45},{"name":"月光布魔典","qty":1}]}],"古神布魔典":[{"recipeId":674,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":87},{"name":"古神布","qty":58},{"name":"星光绸魔典","qty":1}]}],"棉布法帽":[{"recipeId":675,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":9}]}],"亚麻布法帽":[{"recipeId":676,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":16},{"name":"棉布法帽","qty":1}]}],"丝绸法帽":[{"recipeId":677,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":12},{"name":"丝绸","qty":24},{"name":"亚麻布法帽","qty":1}]}],"蛛网布法帽":[{"recipeId":678,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":35},{"name":"丝绸法帽","qty":1}]}],"月光布法帽":[{"recipeId":679,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":24},{"name":"月光布","qty":49},{"name":"蛛网布法帽","qty":1}]}],"星光绸法帽":[{"recipeId":680,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":32},{"name":"星光绸","qty":64},{"name":"月光布法帽","qty":1}]}],"古神布法帽":[{"recipeId":681,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":38},{"name":"古神布","qty":76},{"name":"星光绸法帽","qty":1}]}],"棉布布鞋":[{"recipeId":682,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":9}]}],"亚麻布布鞋":[{"recipeId":683,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":8},{"name":"亚麻布","qty":16},{"name":"棉布布鞋","qty":1}]}],"丝绸布鞋":[{"recipeId":684,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":12},{"name":"丝绸","qty":24},{"name":"亚麻布布鞋","qty":1}]}],"蛛网布布鞋":[{"recipeId":685,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":18},{"name":"蛛网布","qty":35},{"name":"丝绸布鞋","qty":1}]}],"月光布布鞋":[{"recipeId":686,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":24},{"name":"月光布","qty":49},{"name":"蛛网布布鞋","qty":1}]}],"星光绸布鞋":[{"recipeId":687,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":32},{"name":"星光绸","qty":64},{"name":"月光布布鞋","qty":1}]}],"古神布布鞋":[{"recipeId":688,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":38},{"name":"古神布","qty":76},{"name":"星光绸布鞋","qty":1}]}],"棉布长袍":[{"recipeId":689,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":13}]}],"亚麻布长袍":[{"recipeId":690,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":7},{"name":"亚麻布","qty":21},{"name":"棉布长袍","qty":1}]}],"丝绸长袍":[{"recipeId":691,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":10},{"name":"丝绸","qty":32},{"name":"亚麻布长袍","qty":1}]}],"蛛网布长袍":[{"recipeId":692,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":16},{"name":"蛛网布","qty":46},{"name":"丝绸长袍","qty":1}]}],"月光布长袍":[{"recipeId":693,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":21},{"name":"月光布","qty":64},{"name":"蛛网布长袍","qty":1}]}],"星光绸长袍":[{"recipeId":694,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":28},{"name":"星光绸","qty":84},{"name":"月光布长袍","qty":1}]}],"古神布长袍":[{"recipeId":695,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":36},{"name":"古神布","qty":109},{"name":"星光绸长袍","qty":1}]}],"棉布护腕":[{"recipeId":696,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":6},{"name":"棉布","qty":6}]}],"亚麻布护腕":[{"recipeId":697,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":10},{"name":"亚麻布","qty":10},{"name":"棉布护腕","qty":1}]}],"丝绸护腕":[{"recipeId":698,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":15},{"name":"丝绸","qty":15},{"name":"亚麻布护腕","qty":1}]}],"蛛网布护腕":[{"recipeId":699,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":22},{"name":"蛛网布","qty":22},{"name":"丝绸护腕","qty":1}]}],"月光布护腕":[{"recipeId":700,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":31},{"name":"月光布","qty":31},{"name":"蛛网布护腕","qty":1}]}],"星光绸护腕":[{"recipeId":701,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":41},{"name":"星光绸","qty":41},{"name":"月光布护腕","qty":1}]}],"古神布护腕":[{"recipeId":702,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":52},{"name":"古神布","qty":52},{"name":"星光绸护腕","qty":1}]}],"棉布裙摆":[{"recipeId":703,"profession":"Tailoring","category":"布甲","sec":10.0,"qty":1,"xp":60,"ingredients":[{"name":"棉线","qty":5},{"name":"棉布","qty":13}]}],"亚麻布裙摆":[{"recipeId":704,"profession":"Tailoring","category":"布甲","sec":15.3,"qty":1,"xp":132,"ingredients":[{"name":"亚麻线","qty":7},{"name":"亚麻布","qty":21},{"name":"棉布裙摆","qty":1}]}],"丝绸裙摆":[{"recipeId":705,"profession":"Tailoring","category":"布甲","sec":23.2,"qty":1,"xp":252,"ingredients":[{"name":"蚕丝","qty":10},{"name":"丝绸","qty":32},{"name":"亚麻布裙摆","qty":1}]}],"蛛网布裙摆":[{"recipeId":706,"profession":"Tailoring","category":"布甲","sec":35.4,"qty":1,"xp":450,"ingredients":[{"name":"蛛网线","qty":16},{"name":"蛛网布","qty":46},{"name":"丝绸裙摆","qty":1}]}],"月光布裙摆":[{"recipeId":707,"profession":"Tailoring","category":"布甲","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光线","qty":21},{"name":"月光布","qty":64},{"name":"蛛网布裙摆","qty":1}]}],"星光绸裙摆":[{"recipeId":708,"profession":"Tailoring","category":"布甲","sec":82.0,"qty":1,"xp":1260,"ingredients":[{"name":"星丝","qty":28},{"name":"星光绸","qty":84},{"name":"月光布裙摆","qty":1}]}],"古神布裙摆":[{"recipeId":709,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"古神线","qty":36},{"name":"古神布","qty":109},{"name":"星光绸裙摆","qty":1}]}],"木坩埚钳":[{"recipeId":11071,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"铜坩埚钳":[{"recipeId":11072,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"木坩埚钳","qty":1}]}],"铁坩埚钳":[{"recipeId":11073,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"铜坩埚钳","qty":1}]}],"精钢坩埚钳":[{"recipeId":11074,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"铁坩埚钳","qty":1}]}],"金坩埚钳":[{"recipeId":11075,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"精钢坩埚钳","qty":1}]}],"秘银坩埚钳":[{"recipeId":11076,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"金坩埚钳","qty":1}]}],"星陨坩埚钳":[{"recipeId":11077,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"秘银坩埚钳","qty":1}]}],"简易强化锤":[{"recipeId":11081,"profession":"Artisan","category":"制作工具","sec":6.0,"qty":1,"xp":34,"ingredients":[{"name":"普通木棍","qty":5},{"name":"普通木板","qty":9}]}],"强化锤":[{"recipeId":11082,"profession":"Artisan","category":"制作工具","sec":9.1,"qty":1,"xp":74,"ingredients":[{"name":"桦木棍","qty":7},{"name":"桦木板","qty":14},{"name":"铜锭","qty":7},{"name":"简易强化锤","qty":1}]}],"精制强化锤":[{"recipeId":11083,"profession":"Artisan","category":"制作工具","sec":13.9,"qty":1,"xp":141,"ingredients":[{"name":"枫木棍","qty":10},{"name":"枫木板","qty":21},{"name":"铁锭","qty":10},{"name":"强化锤","qty":1}]}],"高级强化锤":[{"recipeId":11084,"profession":"Artisan","category":"制作工具","sec":21.2,"qty":1,"xp":252,"ingredients":[{"name":"柚木棍","qty":16},{"name":"柚木板","qty":31},{"name":"锡锭","qty":8},{"name":"银锭","qty":8},{"name":"精制强化锤","qty":1}]}],"大师强化锤":[{"recipeId":11085,"profession":"Artisan","category":"制作工具","sec":32.3,"qty":1,"xp":437,"ingredients":[{"name":"紫杉木棍","qty":21},{"name":"紫杉木板","qty":43},{"name":"金锭","qty":21},{"name":"高级强化锤","qty":1}]}],"传奇强化锤":[{"recipeId":11086,"profession":"Artisan","category":"制作工具","sec":49.2,"qty":1,"xp":706,"ingredients":[{"name":"魔法木棍","qty":28},{"name":"魔法木板","qty":56},{"name":"秘银锭","qty":28},{"name":"大师强化锤","qty":1}]}],"神话强化锤":[{"recipeId":11087,"profession":"Artisan","category":"制作工具","sec":75.0,"qty":1,"xp":1109,"ingredients":[{"name":"古树木棍","qty":36},{"name":"古树木板","qty":72},{"name":"星陨锭","qty":36},{"name":"传奇强化锤","qty":1}]}],"铜注灵核":[{"recipeId":11201,"profession":"Smithing","category":"材料","sec":2.0,"qty":1,"xp":15,"ingredients":[{"name":"铜锭","qty":32}]}],"铁注灵核":[{"recipeId":11202,"profession":"Smithing","category":"材料","sec":3.0,"qty":1,"xp":33,"ingredients":[{"name":"铁锭","qty":48}]}],"锡注灵核":[{"recipeId":11203,"profession":"Smithing","category":"材料","sec":4.6,"qty":1,"xp":63,"ingredients":[{"name":"锡锭","qty":64}]}],"银注灵核":[{"recipeId":11204,"profession":"Smithing","category":"材料","sec":7.1,"qty":1,"xp":113,"ingredients":[{"name":"银锭","qty":80}]}],"金注灵核":[{"recipeId":11205,"profession":"Smithing","category":"材料","sec":10.8,"qty":1,"xp":195,"ingredients":[{"name":"金锭","qty":96}]}],"秘银注灵核":[{"recipeId":11206,"profession":"Smithing","category":"材料","sec":16.4,"qty":1,"xp":315,"ingredients":[{"name":"秘银锭","qty":112}]}],"星陨注灵核":[{"recipeId":11207,"profession":"Smithing","category":"材料","sec":25.0,"qty":1,"xp":495,"ingredients":[{"name":"星陨锭","qty":128}]}],"初级鲫鱼烤鱼":[{"recipeId":20001,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"鲤鱼烤鱼":[{"recipeId":20002,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效湖虾烤鱼":[{"recipeId":20003,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"湖虾","qty":2}]}],"高级鲶鱼烤鱼":[{"recipeId":20004,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"灵芝","qty":1},{"name":"鲶鱼","qty":2}]}],"特级黄鳝烤鱼":[{"recipeId":20005,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"黄鳝","qty":2}]}],"大师海鲈烤鱼":[{"recipeId":20006,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"月光花","qty":2},{"name":"海鲈","qty":2}]}],"传说金枪鱼烤鱼":[{"recipeId":20007,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级虾刺身":[{"recipeId":20011,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":3}]}],"草鱼刺身":[{"recipeId":20012,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"草鱼","qty":2}]}],"强效鲈鱼刺身":[{"recipeId":20013,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":3}]}],"高级鲶鱼刺身":[{"recipeId":20014,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级河蟹刺身":[{"recipeId":20015,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"河蟹","qty":3}]}],"大师文蛤刺身":[{"recipeId":20016,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"文蛤","qty":2}]}],"传说龙虾刺身":[{"recipeId":20017,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"龙虾","qty":2}]}],"初级蚌丸":[{"recipeId":20021,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"泥鳅丸":[{"recipeId":20022,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效银鱼丸":[{"recipeId":20023,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级鳜鱼丸":[{"recipeId":20024,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鳜鱼","qty":2}]}],"特级鲟鱼丸":[{"recipeId":20025,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师跳跳鱼丸":[{"recipeId":20026,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"跳跳鱼","qty":2}]}],"传说扇贝丸":[{"recipeId":20027,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"古树果实","qty":2},{"name":"扇贝","qty":2}]}],"初级蚌羹":[{"recipeId":20031,"profession":"Cooking","category":"维生料理","sec":1.6,"qty":1,"xp":8,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":3}]}],"泥鳅羹":[{"recipeId":20032,"profession":"Cooking","category":"维生料理","sec":2.4,"qty":1,"xp":18,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"泥鳅","qty":3}]}],"强效银鱼羹":[{"recipeId":20033,"profession":"Cooking","category":"维生料理","sec":3.7,"qty":1,"xp":34,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"银鱼","qty":3}]}],"高级鳜鱼羹":[{"recipeId":20034,"profession":"Cooking","category":"维生料理","sec":5.7,"qty":1,"xp":60,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":3}]}],"特级鲟鱼羹":[{"recipeId":20035,"profession":"Cooking","category":"维生料理","sec":8.6,"qty":1,"xp":104,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲟鱼","qty":2}]}],"大师跳跳鱼羹":[{"recipeId":20036,"profession":"Cooking","category":"维生料理","sec":13.1,"qty":1,"xp":168,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"跳跳鱼","qty":3}]}],"传说扇贝羹":[{"recipeId":20037,"profession":"Cooking","category":"维生料理","sec":20.0,"qty":1,"xp":264,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"扇贝","qty":3}]}],"初级极速香煎":[{"recipeId":31001,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"极速香煎":[{"recipeId":31002,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"草鱼","qty":2}]}],"强效极速香煎":[{"recipeId":31003,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级极速香煎":[{"recipeId":31004,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级极速香煎":[{"recipeId":31005,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"海鲈","qty":2}]}],"大师极速香煎":[{"recipeId":31006,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说极速香煎":[{"recipeId":31007,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"珍珠贝","qty":2}]}],"初级暴击香煎":[{"recipeId":31008,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"暴击香煎":[{"recipeId":31009,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效暴击香煎":[{"recipeId":31010,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"湖虾","qty":2}]}],"高级暴击香煎":[{"recipeId":31011,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"黄鳝","qty":2}]}],"特级暴击香煎":[{"recipeId":31012,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"文蛤","qty":2}]}],"大师暴击香煎":[{"recipeId":31013,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说暴击香煎":[{"recipeId":31014,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"海龙","qty":2}]}],"初级精准香煎":[{"recipeId":31015,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"精准香煎":[{"recipeId":31016,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"薄荷","qty":1},{"name":"螺蛳","qty":2}]}],"强效精准香煎":[{"recipeId":31017,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"田螺","qty":2}]}],"高级精准香煎":[{"recipeId":31018,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"河蟹","qty":2}]}],"特级精准香煎":[{"recipeId":31019,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师精准香煎":[{"recipeId":31020,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说精准香煎":[{"recipeId":31021,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"混沌孢子","qty":2},{"name":"深海章鱼","qty":2}]}],"初级护甲炙烤":[{"recipeId":31036,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"护甲炙烤":[{"recipeId":31037,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"鲤鱼","qty":2}]}],"强效护甲炙烤":[{"recipeId":31038,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级护甲炙烤":[{"recipeId":31039,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级护甲炙烤":[{"recipeId":31040,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师护甲炙烤":[{"recipeId":31041,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说护甲炙烤":[{"recipeId":31042,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级抵抗炙烤":[{"recipeId":31043,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"抵抗炙烤":[{"recipeId":31044,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"螺蛳","qty":2}]}],"强效抵抗炙烤":[{"recipeId":31045,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"田螺","qty":2}]}],"高级抵抗炙烤":[{"recipeId":31046,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"河蟹","qty":2}]}],"特级抵抗炙烤":[{"recipeId":31047,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师抵抗炙烤":[{"recipeId":31048,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说抵抗炙烤":[{"recipeId":31049,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"深海章鱼","qty":2}]}],"初级闪避炙烤":[{"recipeId":31050,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"闪避炙烤":[{"recipeId":31051,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"鲤鱼","qty":2}]}],"强效闪避炙烤":[{"recipeId":31052,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级闪避炙烤":[{"recipeId":31053,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级闪避炙烤":[{"recipeId":31054,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师闪避炙烤":[{"recipeId":31055,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说闪避炙烤":[{"recipeId":31056,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"混沌孢子","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级强能香煎":[{"recipeId":31057,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"强能香煎":[{"recipeId":31058,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"薄荷","qty":1},{"name":"草鱼","qty":2}]}],"强效强能香煎":[{"recipeId":31059,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级强能香煎":[{"recipeId":31060,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级强能香煎":[{"recipeId":31061,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"海鲈","qty":2}]}],"大师强能香煎":[{"recipeId":31062,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说强能香煎":[{"recipeId":31063,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"混沌孢子","qty":2},{"name":"珍珠贝","qty":2}]}],"初级生命炙烤":[{"recipeId":31064,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"生命炙烤":[{"recipeId":31065,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"浆果","qty":1},{"name":"泥鳅","qty":2}]}],"强效生命炙烤":[{"recipeId":31066,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"湖虾","qty":2}]}],"高级生命炙烤":[{"recipeId":31067,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"黄鳝","qty":2}]}],"特级生命炙烤":[{"recipeId":31068,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"文蛤","qty":2}]}],"大师生命炙烤":[{"recipeId":31069,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说生命炙烤":[{"recipeId":31070,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"海龙","qty":2}]}],"初级幸运清蒸":[{"recipeId":31071,"profession":"Cooking","category":"通用料理","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"幸运清蒸":[{"recipeId":31072,"profession":"Cooking","category":"通用料理","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效幸运清蒸":[{"recipeId":31073,"profession":"Cooking","category":"通用料理","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级幸运清蒸":[{"recipeId":31074,"profession":"Cooking","category":"通用料理","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级幸运清蒸":[{"recipeId":31075,"profession":"Cooking","category":"通用料理","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师幸运清蒸":[{"recipeId":31076,"profession":"Cooking","category":"通用料理","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说幸运清蒸":[{"recipeId":31077,"profession":"Cooking","category":"通用料理","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级历练清蒸":[{"recipeId":31078,"profession":"Cooking","category":"战斗增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"历练清蒸":[{"recipeId":31079,"profession":"Cooking","category":"战斗增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"草鱼","qty":2}]}],"强效历练清蒸":[{"recipeId":31080,"profession":"Cooking","category":"战斗增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级历练清蒸":[{"recipeId":31081,"profession":"Cooking","category":"战斗增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级历练清蒸":[{"recipeId":31082,"profession":"Cooking","category":"战斗增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"海鲈","qty":2}]}],"大师历练清蒸":[{"recipeId":31083,"profession":"Cooking","category":"战斗增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说历练清蒸":[{"recipeId":31084,"profession":"Cooking","category":"战斗增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"混沌孢子","qty":2},{"name":"珍珠贝","qty":2}]}],"初级鱼干":[{"recipeId":32001,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"河蚌","qty":2}]}],"鱼干":[{"recipeId":32002,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"薄荷","qty":1},{"name":"螺蛳","qty":2}]}],"强效鱼干":[{"recipeId":32003,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"蘑菇","qty":1},{"name":"田螺","qty":2}]}],"高级鱼干":[{"recipeId":32004,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"河蟹","qty":2}]}],"特级鱼干":[{"recipeId":32005,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"跳跳鱼","qty":2}]}],"大师鱼干":[{"recipeId":32006,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"精灵草","qty":2},{"name":"墨鱼","qty":2}]}],"传说鱼干":[{"recipeId":32007,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"古树果实","qty":2},{"name":"深海章鱼","qty":2}]}],"初级鱼饼":[{"recipeId":32011,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"野草","qty":1},{"name":"小鲫鱼","qty":2}]}],"鱼饼":[{"recipeId":32012,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"浆果","qty":1},{"name":"草鱼","qty":2}]}],"强效鱼饼":[{"recipeId":32013,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"鸡蛋","qty":1},{"name":"蘑菇","qty":1},{"name":"银鱼","qty":2}]}],"高级鱼饼":[{"recipeId":32014,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"鲶鱼","qty":2}]}],"特级鱼饼":[{"recipeId":32015,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"鸡蛋","qty":2},{"name":"松果","qty":1},{"name":"海鲈","qty":2}]}],"大师鱼饼":[{"recipeId":32016,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"精灵草","qty":2},{"name":"龙虾","qty":2}]}],"传说鱼饼":[{"recipeId":32017,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"鸡蛋","qty":3},{"name":"龙鳞苔","qty":2},{"name":"珍珠贝","qty":2}]}],"鱼露":[{"recipeId":32022,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"鲤鱼","qty":2}]}],"强效鱼露":[{"recipeId":32023,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"鲈鱼","qty":2}]}],"高级鱼露":[{"recipeId":32024,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"灵芝","qty":1},{"name":"鳜鱼","qty":2}]}],"特级鱼露":[{"recipeId":32025,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"高山草药","qty":1},{"name":"鲟鱼","qty":2}]}],"大师鱼露":[{"recipeId":32026,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"金枪鱼","qty":2}]}],"传说鱼露":[{"recipeId":32027,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"蓝鳍金枪鱼","qty":2}]}],"初级鱼油":[{"recipeId":32031,"profession":"Cooking","category":"生活增益","sec":2.0,"qty":1,"xp":10,"ingredients":[{"name":"小麦","qty":1},{"name":"野草","qty":1},{"name":"溪虾","qty":2}]}],"鱼油":[{"recipeId":32032,"profession":"Cooking","category":"生活增益","sec":3.0,"qty":1,"xp":22,"ingredients":[{"name":"小麦","qty":1},{"name":"蒲公英","qty":1},{"name":"泥鳅","qty":2}]}],"强效鱼油":[{"recipeId":32033,"profession":"Cooking","category":"生活增益","sec":4.6,"qty":1,"xp":42,"ingredients":[{"name":"小麦","qty":1},{"name":"野果","qty":1},{"name":"湖虾","qty":2}]}],"高级鱼油":[{"recipeId":32034,"profession":"Cooking","category":"生活增益","sec":7.1,"qty":1,"xp":75,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"黄鳝","qty":2}]}],"特级鱼油":[{"recipeId":32035,"profession":"Cooking","category":"生活增益","sec":10.8,"qty":1,"xp":130,"ingredients":[{"name":"小麦","qty":2},{"name":"松果","qty":1},{"name":"文蛤","qty":2}]}],"大师鱼油":[{"recipeId":32036,"profession":"Cooking","category":"生活增益","sec":16.4,"qty":1,"xp":210,"ingredients":[{"name":"小麦","qty":3},{"name":"月光花","qty":2},{"name":"扇贝","qty":2}]}],"传说鱼油":[{"recipeId":32037,"profession":"Cooking","category":"生活增益","sec":25.0,"qty":1,"xp":330,"ingredients":[{"name":"小麦","qty":3},{"name":"龙鳞苔","qty":2},{"name":"海龙","qty":2}]}],"厨师帽":[{"recipeId":33001,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":8},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"厨师围裙":[{"recipeId":33002,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":12},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"厨师手套":[{"recipeId":33003,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":6},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"厨师长裤":[{"recipeId":33004,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":10},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"厨师木屐":[{"recipeId":33005,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"蜂蜜","qty":6},{"name":"初味焦晶","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"渔夫斗笠":[{"recipeId":33006,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":4},{"name":"羽毛","qty":10},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":18}]}],"渔夫蓑衣":[{"recipeId":33007,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":12},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":28}]}],"渔夫手套":[{"recipeId":33008,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":12},{"name":"月光布","qty":12}]}],"渔夫涉水裤":[{"recipeId":33009,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":10},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":12},{"name":"月光布","qty":24}]}],"渔夫草鞋":[{"recipeId":33010,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"羽毛","qty":4},{"name":"退潮遗鳞","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":14}]}],"伐木工头巾":[{"recipeId":33011,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":8},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"伐木工背心":[{"recipeId":33012,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":12},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"伐木工手套":[{"recipeId":33013,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":6},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"伐木工工装裤":[{"recipeId":33014,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":10},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"伐木工木靴":[{"recipeId":33015,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"紫杉木","qty":6},{"name":"年轮断片","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"矿工帽":[{"recipeId":33016,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":8},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":36}]}],"矿工背心":[{"recipeId":33017,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":12},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":54}]}],"矿工手套":[{"recipeId":33018,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":22}]}],"矿工护腿":[{"recipeId":33019,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":10},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":44}]}],"矿工钉靴":[{"recipeId":33020,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"矿脉碎核","qty":1},{"name":"金锭","qty":28}]}],"采集草帽":[{"recipeId":33021,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":8},{"name":"藤络残环","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"采集罩衫":[{"recipeId":33022,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":12},{"name":"藤络残环","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"采集手套":[{"recipeId":33023,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":6},{"name":"藤络残环","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"采集裙裤":[{"recipeId":33024,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":10},{"name":"藤络残环","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"采集软靴":[{"recipeId":33025,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"月光亚麻","qty":6},{"name":"藤络残环","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"工匠便帽":[{"recipeId":33026,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":8},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":42}]}],"工匠围裙":[{"recipeId":33027,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":12},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":64}]}],"工匠手套":[{"recipeId":33028,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":26}]}],"工匠工装裤":[{"recipeId":33029,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":10},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":52}]}],"工匠包头靴":[{"recipeId":33030,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"树脂","qty":6},{"name":"无对榫芯","qty":1},{"name":"金锭","qty":32}]}],"锻造头巾":[{"recipeId":33031,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":8},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":8},{"name":"月光布","qty":18}]}],"锻造皮围裙":[{"recipeId":33032,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":12},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":14},{"name":"月光布","qty":26}]}],"锻造手套":[{"recipeId":33033,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":10}]}],"锻造皮裤":[{"recipeId":33034,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":10},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":10},{"name":"月光布","qty":22}]}],"锻造皮靴":[{"recipeId":33035,"profession":"Tailoring","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"不熄炉芯","qty":1},{"name":"月光线","qty":6},{"name":"月光布","qty":14}]}],"裁缝针插帽":[{"recipeId":33036,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":8},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"裁缝量体背心":[{"recipeId":33037,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":12},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"裁缝顶针手套":[{"recipeId":33038,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"裁缝剪裁裤":[{"recipeId":33039,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":10},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"裁缝木底鞋":[{"recipeId":33040,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"羽毛","qty":6},{"name":"牵梦线头","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"炼金兜帽":[{"recipeId":33041,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":8},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":16},{"name":"紫杉木板","qty":30}]}],"炼金长袍":[{"recipeId":33042,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":12},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":24},{"name":"紫杉木板","qty":46}]}],"炼金手套":[{"recipeId":33043,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":20}]}],"炼金长裤":[{"recipeId":33044,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":10},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":20},{"name":"紫杉木板","qty":38}]}],"炼金软靴":[{"recipeId":33045,"profession":"Artisan","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"风晶石","qty":6},{"name":"悬瓶之滴","qty":1},{"name":"紫杉木棍","qty":12},{"name":"紫杉木板","qty":24}]}],"强化护额":[{"recipeId":33046,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":8},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":44}]}],"强化围裙":[{"recipeId":33047,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":12},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":66}]}],"强化手套":[{"recipeId":33048,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":6},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":28}]}],"强化护腿":[{"recipeId":33049,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":10},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":56}]}],"强化重靴":[{"recipeId":33050,"profession":"Smithing","category":"职业套装","sec":53.8,"qty":1,"xp":780,"ingredients":[{"name":"金矿石","qty":6},{"name":"未竟灵印","qty":1},{"name":"金锭","qty":34}]}],"熔徽吊坠":[{"recipeId":34001,"profession":"Smithing","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"半熔的军徽","qty":1},{"name":"星陨锭","qty":34}]}],"来路不明的宝石戒":[{"recipeId":34002,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"幻彩蝶翅","qty":1},{"name":"龙鳞皮","qty":30},{"name":"来路不明的宝石","qty":1},{"name":"古神线","qty":30}]}],"余温尖牙坠":[{"recipeId":34003,"profession":"Artisan","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"还带余温的尖牙","qty":1},{"name":"古树木棍","qty":34},{"name":"古树木板","qty":17}]}],"微光水晶坠":[{"recipeId":34004,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"散发微光的水晶","qty":1},{"name":"古神线","qty":34},{"name":"古神布","qty":34}]}],"未熄碎光圣徽":[{"recipeId":34005,"profession":"Tailoring","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"未熄的碎光","qty":1},{"name":"古神线","qty":34},{"name":"古神布","qty":34}]}],"斩锋徽记":[{"recipeId":34006,"profession":"Smithing","category":"其他","sec":125.0,"qty":1,"xp":1980,"ingredients":[{"name":"未冷的斩痕","qty":1},{"name":"星陨锭","qty":34}]}],"起源项链":[{"recipeId":34007,"profession":"Artisan","category":"其他","sec":120.0,"qty":1,"xp":3802,"ingredients":[{"name":"藤络残环","qty":5},{"name":"矿脉碎核","qty":5},{"name":"年轮断片","qty":5},{"name":"退潮遗鳞","qty":5},{"name":"无对榫芯","qty":5},{"name":"不熄炉芯","qty":5},{"name":"牵梦线头","qty":5},{"name":"初味焦晶","qty":5},{"name":"悬瓶之滴","qty":5},{"name":"未竟灵印","qty":5},{"name":"古树木棍","qty":10},{"name":"星陨锭","qty":10},{"name":"古神线","qty":10}]}],"普通精英旗杆":[{"recipeId":35001,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木精英旗杆":[{"recipeId":35002,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木精英旗杆":[{"recipeId":35003,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木精英旗杆":[{"recipeId":35004,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉精英旗杆":[{"recipeId":35005,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法精英旗杆":[{"recipeId":35006,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树精英旗杆":[{"recipeId":35007,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"普通密度旗杆":[{"recipeId":35011,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木密度旗杆":[{"recipeId":35012,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木密度旗杆":[{"recipeId":35013,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木密度旗杆":[{"recipeId":35014,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉密度旗杆":[{"recipeId":35015,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法密度旗杆":[{"recipeId":35016,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树密度旗杆":[{"recipeId":35017,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"普通疾猎旗杆":[{"recipeId":35021,"profession":"Artisan","category":"战旗 · 旗杆","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"普通木棍","qty":2},{"name":"普通木板","qty":3}]}],"桦木疾猎旗杆":[{"recipeId":35022,"profession":"Artisan","category":"战旗 · 旗杆","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"桦木棍","qty":2},{"name":"桦木板","qty":5}]}],"枫木疾猎旗杆":[{"recipeId":35023,"profession":"Artisan","category":"战旗 · 旗杆","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"枫木棍","qty":4},{"name":"枫木板","qty":6}]}],"柚木疾猎旗杆":[{"recipeId":35024,"profession":"Artisan","category":"战旗 · 旗杆","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"柚木棍","qty":5},{"name":"柚木板","qty":8}]}],"紫杉疾猎旗杆":[{"recipeId":35025,"profession":"Artisan","category":"战旗 · 旗杆","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"紫杉木棍","qty":6},{"name":"紫杉木板","qty":10}]}],"魔法疾猎旗杆":[{"recipeId":35026,"profession":"Artisan","category":"战旗 · 旗杆","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"魔法木棍","qty":6},{"name":"魔法木板","qty":14}]}],"古树疾猎旗杆":[{"recipeId":35027,"profession":"Artisan","category":"战旗 · 旗杆","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古树木棍","qty":8},{"name":"古树木板","qty":18}]}],"棉布掠珍旗面":[{"recipeId":35101,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻掠珍旗面":[{"recipeId":35102,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸掠珍旗面":[{"recipeId":35103,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网掠珍旗面":[{"recipeId":35104,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光掠珍旗面":[{"recipeId":35105,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光掠珍旗面":[{"recipeId":35106,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神掠珍旗面":[{"recipeId":35107,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"棉布货殖旗面":[{"recipeId":35111,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻货殖旗面":[{"recipeId":35112,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸货殖旗面":[{"recipeId":35113,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网货殖旗面":[{"recipeId":35114,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光货殖旗面":[{"recipeId":35115,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光货殖旗面":[{"recipeId":35116,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神货殖旗面":[{"recipeId":35117,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"棉布专研旗面":[{"recipeId":35121,"profession":"Tailoring","category":"战旗 · 旗面","sec":4.0,"qty":1,"xp":21,"ingredients":[{"name":"棉线","qty":2},{"name":"棉布","qty":2}]}],"亚麻专研旗面":[{"recipeId":35122,"profession":"Tailoring","category":"战旗 · 旗面","sec":6.1,"qty":1,"xp":47,"ingredients":[{"name":"亚麻线","qty":2},{"name":"亚麻布","qty":4}]}],"丝绸专研旗面":[{"recipeId":35123,"profession":"Tailoring","category":"战旗 · 旗面","sec":9.3,"qty":1,"xp":89,"ingredients":[{"name":"蚕丝","qty":3},{"name":"丝绸","qty":5}]}],"蛛网专研旗面":[{"recipeId":35124,"profession":"Tailoring","category":"战旗 · 旗面","sec":14.1,"qty":1,"xp":159,"ingredients":[{"name":"蛛网线","qty":4},{"name":"蛛网布","qty":6}]}],"月光专研旗面":[{"recipeId":35125,"profession":"Tailoring","category":"战旗 · 旗面","sec":21.5,"qty":1,"xp":276,"ingredients":[{"name":"月光线","qty":6},{"name":"月光布","qty":8}]}],"星光专研旗面":[{"recipeId":35126,"profession":"Tailoring","category":"战旗 · 旗面","sec":32.8,"qty":1,"xp":445,"ingredients":[{"name":"星丝","qty":8},{"name":"星光绸","qty":10}]}],"古神专研旗面":[{"recipeId":35127,"profession":"Tailoring","category":"战旗 · 旗面","sec":50.0,"qty":1,"xp":700,"ingredients":[{"name":"古神线","qty":8},{"name":"古神布","qty":14}]}],"星铸板甲护手":[{"recipeId":37000,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"岩心回声","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨护手","qty":1}]}],"星铸板甲战靴":[{"recipeId":37001,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"风巢翎羽","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨战靴","qty":1}]}],"星轨皮甲护手":[{"recipeId":37002,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":70},{"name":"岩心回声","qty":1},{"name":"古神布","qty":70},{"name":"龙鳞皮护腕","qty":1}]}],"星轨皮甲战靴":[{"recipeId":37003,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"风巢翎羽","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮靴","qty":1}]}],"星辉法手":[{"recipeId":37004,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"残缺的咒页","qty":1},{"name":"古神线","qty":70},{"name":"古神布","qty":70},{"name":"古神布护腕","qty":1}]}],"星辉法靴":[{"recipeId":37005,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝焰矿心","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布布鞋","qty":1}]}],"狂锋头盔":[{"recipeId":37006,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"未葬之骨","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨头盔","qty":1}]}],"狂锋胸甲":[{"recipeId":37007,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨胸甲","qty":1}]}],"狂锋腿甲":[{"recipeId":37008,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨护腿","qty":1}]}],"狂锋巨剑":[{"recipeId":37009,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨剑","qty":1}]},{"recipeId":37042,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨剑","qty":1}]}],"狂锋巨锤":[{"recipeId":37010,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨锤","qty":1}]},{"recipeId":37043,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨锤","qty":1}]}],"狂锋巨斧":[{"recipeId":37011,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3800,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":78},{"name":"星陨锭","qty":117},{"name":"星陨巨斧","qty":1}]},{"recipeId":37044,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":5700,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":31},{"name":"星陨锭","qty":47},{"name":"狂锋巨斧","qty":1}]}],"堡垒头盔":[{"recipeId":37012,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"未葬之骨","qty":1},{"name":"星陨锭","qty":142},{"name":"星陨头盔","qty":1}]}],"堡垒胸甲":[{"recipeId":37013,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨胸甲","qty":1}]}],"堡垒腿甲":[{"recipeId":37014,"profession":"Smithing","category":"板甲","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"星陨锭","qty":154},{"name":"星陨护腿","qty":1}]}],"堡垒战剑":[{"recipeId":37015,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战剑","qty":1}]},{"recipeId":37045,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战剑","qty":1}]}],"堡垒战锤":[{"recipeId":37016,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战锤","qty":1}]},{"recipeId":37046,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战锤","qty":1}]}],"堡垒战斧":[{"recipeId":37017,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":51},{"name":"星陨锭","qty":103},{"name":"星陨战斧","qty":1}]},{"recipeId":37047,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":20},{"name":"星陨锭","qty":41},{"name":"堡垒战斧","qty":1}]}],"堡垒壁盾":[{"recipeId":37018,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3200,"ingredients":[{"name":"错位花种","qty":1},{"name":"古树木板","qty":97},{"name":"星陨锭","qty":97},{"name":"星陨盾","qty":1}]},{"recipeId":37048,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":4800,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":39},{"name":"星陨锭","qty":39},{"name":"堡垒壁盾","qty":1}]}],"暗影面罩":[{"recipeId":37019,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"未葬之骨","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮帽","qty":1}]}],"暗影软甲":[{"recipeId":37020,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"哥布林的幸运钱","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲衣","qty":1}]}],"暗影腿甲":[{"recipeId":37021,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"凝雾之眼","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲裤","qty":1}]}],"暗影匕首":[{"recipeId":37022,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":2200,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"星陨锭","qty":70},{"name":"星陨匕首","qty":1}]},{"recipeId":37049,"profession":"Smithing","category":"近战武器","sec":125.0,"qty":1,"xp":3300,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"星陨锭","qty":28},{"name":"暗影匕首","qty":1}]}],"远征猎盔":[{"recipeId":37023,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":103},{"name":"未葬之骨","qty":1},{"name":"古神布","qty":51},{"name":"龙鳞皮皮帽","qty":1}]}],"远征猎衣":[{"recipeId":37024,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"哥布林的幸运钱","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲衣","qty":1}]}],"远征腿甲":[{"recipeId":37025,"profession":"Tailoring","category":"皮甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"龙鳞皮","qty":147},{"name":"凝雾之眼","qty":1},{"name":"古神布","qty":49},{"name":"龙鳞皮皮甲裤","qty":1}]}],"远征长弓":[{"recipeId":37026,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"龙鳞皮","qty":39},{"name":"残龙逆鳞","qty":1},{"name":"古树木棍","qty":78},{"name":"古神线","qty":78},{"name":"古树木弓","qty":1}]},{"recipeId":37050,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"龙鳞皮","qty":16},{"name":"王座碎冕","qty":1},{"name":"古树木棍","qty":31},{"name":"古神线","qty":31},{"name":"远征长弓","qty":1}]}],"远征弩":[{"recipeId":37027,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"残龙逆鳞","qty":1},{"name":"古树木板","qty":97},{"name":"星陨锭","qty":49},{"name":"古神线","qty":49},{"name":"古树木弩","qty":1}]},{"recipeId":37051,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"王座碎冕","qty":1},{"name":"古树木板","qty":39},{"name":"星陨锭","qty":20},{"name":"古神线","qty":20},{"name":"远征弩","qty":1}]}],"焚界冠冕":[{"recipeId":37028,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"焚界法袍":[{"recipeId":37029,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"焚界长裤":[{"recipeId":37030,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"焚界魔杖":[{"recipeId":37031,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1500,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":51},{"name":"古神线","qty":51},{"name":"古神布","qty":51},{"name":"古树木魔杖","qty":1}]},{"recipeId":37052,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2250,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":20},{"name":"古神线","qty":20},{"name":"古神布","qty":20},{"name":"焚界魔杖","qty":1}]}],"焚界魔典":[{"recipeId":37032,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"潮声圣印","qty":1},{"name":"古神线","qty":117},{"name":"古神布","qty":78},{"name":"古神布魔典","qty":1}]},{"recipeId":37053,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":10500,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古神线","qty":47},{"name":"古神布","qty":31},{"name":"焚界魔典","qty":1}]}],"极寒冠冕":[{"recipeId":37033,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"极寒法袍":[{"recipeId":37034,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"极寒长裤":[{"recipeId":37035,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"极寒魔杖":[{"recipeId":37036,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":1500,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":51},{"name":"古神线","qty":51},{"name":"古神布","qty":51},{"name":"古树木魔杖","qty":1}]},{"recipeId":37054,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2250,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":20},{"name":"古神线","qty":20},{"name":"古神布","qty":20},{"name":"极寒魔杖","qty":1}]}],"极寒魔典":[{"recipeId":37037,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"潮声圣印","qty":1},{"name":"古神线","qty":117},{"name":"古神布","qty":78},{"name":"古神布魔典","qty":1}]},{"recipeId":37055,"profession":"Tailoring","category":"副手","sec":125.0,"qty":1,"xp":10500,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古神线","qty":47},{"name":"古神布","qty":31},{"name":"极寒魔典","qty":1}]}],"圣光冠冕":[{"recipeId":37038,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"虎王断爪","qty":1},{"name":"古神线","qty":51},{"name":"古神布","qty":103},{"name":"古神布法帽","qty":1}]}],"圣光法袍":[{"recipeId":37039,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"哥布林的幸运钱","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布长袍","qty":1}]}],"圣光长裤":[{"recipeId":37040,"profession":"Tailoring","category":"布甲","sec":125.0,"qty":1,"xp":7000,"ingredients":[{"name":"凝雾之眼","qty":1},{"name":"古神线","qty":49},{"name":"古神布","qty":147},{"name":"古神布裙摆","qty":1}]}],"圣光法杖":[{"recipeId":37041,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":2600,"ingredients":[{"name":"坠星余烬","qty":1},{"name":"古树木棍","qty":78},{"name":"古神线","qty":39},{"name":"古神布","qty":78},{"name":"古树木法杖","qty":1}]},{"recipeId":37056,"profession":"Artisan","category":"远程武器","sec":125.0,"qty":1,"xp":3900,"ingredients":[{"name":"裂隙残响","qty":1},{"name":"古树木棍","qty":31},{"name":"古神线","qty":16},{"name":"古神布","qty":31},{"name":"圣光法杖","qty":1}]}],"星铸板甲肩甲":[{"recipeId":50001,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"铸星甲片","qty":180}]}],"星轨皮甲肩甲":[{"recipeId":50002,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"韧星皮衬","qty":180}]}],"星辉布甲肩饰":[{"recipeId":50003,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":300},{"name":"星纹织片","qty":180}]}],"龙脊堡垒肩甲":[{"recipeId":50004,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"铸星甲片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"龙脊甲核","qty":12},{"name":"星铸板甲肩甲","qty":1}]}],"破阵狂锋肩甲":[{"recipeId":50005,"profession":"Smithing","category":"板甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"铸星甲片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"龙脊甲核","qty":12},{"name":"星铸板甲肩甲","qty":1}]}],"暗契追魂肩甲":[{"recipeId":50006,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"韧星皮衬","qty":492},{"name":"完整星核碎片","qty":340},{"name":"追猎精华","qty":12},{"name":"星轨皮甲肩甲","qty":1}]}],"星轨追猎肩甲":[{"recipeId":50007,"profession":"Artisan","category":"皮甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"韧星皮衬","qty":492},{"name":"完整星核碎片","qty":340},{"name":"追猎精华","qty":12},{"name":"星轨皮甲肩甲","qty":1}]}],"霜卫回响肩饰":[{"recipeId":50008,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"焚星接续肩饰":[{"recipeId":50009,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"圣契余辉肩饰":[{"recipeId":50010,"profession":"Tailoring","category":"布甲","sec":60.0,"qty":1,"xp":780,"ingredients":[{"name":"远征星尘","qty":820},{"name":"星纹织片","qty":492},{"name":"完整星核碎片","qty":340},{"name":"圣契残片","qty":12},{"name":"星辉布甲肩饰","qty":1}]}],"支护梁":[{"recipeId":51001,"profession":"Artisan","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"魔法木棍","qty":8},{"name":"魔法木板","qty":12}]}],"楔铁":[{"recipeId":51002,"profession":"Smithing","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"银矿石","qty":55},{"name":"金矿石","qty":40}]}],"渔网":[{"recipeId":51003,"profession":"Tailoring","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"隼皮","qty":15},{"name":"幻鹿皮","qty":3},{"name":"星丝","qty":4},{"name":"星光绸","qty":3}]}],"鱼肥":[{"recipeId":51004,"profession":"Cooking","category":"深层补给","sec":16.4,"qty":20,"xp":210,"ingredients":[{"name":"风晶石","qty":8},{"name":"月光花","qty":10},{"name":"金枪鱼","qty":10}]}]},"meta_items":{"普通木棍":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木棍":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木棍":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木棍":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木棍":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木棍":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木棍":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木板":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木板":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木板":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木板":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木板":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木板":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木板":{"tier":7,"quality":"Normal","type":"Crafted"},"铜锭":{"tier":1,"quality":"Normal","type":"Crafted"},"铁锭":{"tier":2,"quality":"Normal","type":"Crafted"},"锡锭":{"tier":3,"quality":"Normal","type":"Crafted"},"银锭":{"tier":4,"quality":"Normal","type":"Crafted"},"金锭":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锭":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锭":{"tier":7,"quality":"Normal","type":"Crafted"},"棉线":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻线":{"tier":2,"quality":"Normal","type":"Crafted"},"蚕丝":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网线":{"tier":4,"quality":"Normal","type":"Crafted"},"月光线":{"tier":5,"quality":"Normal","type":"Crafted"},"星丝":{"tier":6,"quality":"Normal","type":"Crafted"},"古神线":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布":{"tier":7,"quality":"Normal","type":"Crafted"},"木斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铜斧":{"tier":2,"quality":"Normal","type":"Crafted"},"铁斧":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨斧":{"tier":7,"quality":"Normal","type":"Crafted"},"木镐":{"tier":1,"quality":"Normal","type":"Crafted"},"铜镐":{"tier":2,"quality":"Normal","type":"Crafted"},"铁镐":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢镐":{"tier":4,"quality":"Normal","type":"Crafted"},"金镐":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银镐":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨镐":{"tier":7,"quality":"Normal","type":"Crafted"},"木制鱼竿":{"tier":1,"quality":"Normal","type":"Crafted"},"铜制鱼竿":{"tier":2,"quality":"Normal","type":"Crafted"},"精巧鱼竿":{"tier":3,"quality":"Normal","type":"Crafted"},"复合鱼竿":{"tier":4,"quality":"Normal","type":"Crafted"},"月光鱼竿":{"tier":5,"quality":"Normal","type":"Crafted"},"星光鱼竿":{"tier":6,"quality":"Normal","type":"Crafted"},"神术鱼竿":{"tier":7,"quality":"Normal","type":"Crafted"},"木制镰刀":{"tier":1,"quality":"Normal","type":"Crafted"},"铜镰刀":{"tier":2,"quality":"Normal","type":"Crafted"},"铁镰刀":{"tier":3,"quality":"Normal","type":"Crafted"},"银镰刀":{"tier":4,"quality":"Normal","type":"Crafted"},"金镰刀":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银镰刀":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨镰刀":{"tier":7,"quality":"Normal","type":"Crafted"},"木凿":{"tier":1,"quality":"Normal","type":"Crafted"},"铜凿":{"tier":2,"quality":"Normal","type":"Crafted"},"铁凿":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢凿":{"tier":4,"quality":"Normal","type":"Crafted"},"金凿":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银凿":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨凿":{"tier":7,"quality":"Normal","type":"Crafted"},"木锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铜锤":{"tier":2,"quality":"Normal","type":"Crafted"},"铁锤":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锤":{"tier":7,"quality":"Normal","type":"Crafted"},"木柄剪刀":{"tier":1,"quality":"Normal","type":"Crafted"},"铜剪刀":{"tier":2,"quality":"Normal","type":"Crafted"},"铁剪刀":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢剪刀":{"tier":4,"quality":"Normal","type":"Crafted"},"金剪刀":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银剪刀":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨剪刀":{"tier":7,"quality":"Normal","type":"Crafted"},"木锅铲":{"tier":1,"quality":"Normal","type":"Crafted"},"铜锅铲":{"tier":2,"quality":"Normal","type":"Crafted"},"铁锅铲":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢锅铲":{"tier":4,"quality":"Normal","type":"Crafted"},"金锅铲":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银锅铲":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨锅铲":{"tier":7,"quality":"Normal","type":"Crafted"},"星辰斧":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰镐":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰鱼竿":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰镰刀":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰凿":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰锤":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰剪刀":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰锅铲":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰坩埚钳":{"tier":8,"quality":"Normal","type":"Crafted"},"星辰强化锤":{"tier":8,"quality":"Normal","type":"Crafted"},"铜巨剑":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨剑":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨剑":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨剑":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨剑":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨剑":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨剑":{"tier":7,"quality":"Normal","type":"Crafted"},"铜巨锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨锤":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨锤":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜巨斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铁巨斧":{"tier":2,"quality":"Normal","type":"Crafted"},"锡巨斧":{"tier":3,"quality":"Normal","type":"Crafted"},"银巨斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金巨斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银巨斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨巨斧":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战剑":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战剑":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战剑":{"tier":3,"quality":"Normal","type":"Crafted"},"银战剑":{"tier":4,"quality":"Normal","type":"Crafted"},"金战剑":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战剑":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战剑":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战锤":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战锤":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战锤":{"tier":3,"quality":"Normal","type":"Crafted"},"银战锤":{"tier":4,"quality":"Normal","type":"Crafted"},"金战锤":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战锤":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战斧":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战斧":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战斧":{"tier":3,"quality":"Normal","type":"Crafted"},"银战斧":{"tier":4,"quality":"Normal","type":"Crafted"},"金战斧":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战斧":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战斧":{"tier":7,"quality":"Normal","type":"Crafted"},"铜盾":{"tier":1,"quality":"Normal","type":"Crafted"},"铁盾":{"tier":2,"quality":"Normal","type":"Crafted"},"锡盾":{"tier":3,"quality":"Normal","type":"Crafted"},"银盾":{"tier":4,"quality":"Normal","type":"Crafted"},"金盾":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银盾":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨盾":{"tier":7,"quality":"Normal","type":"Crafted"},"铜头盔":{"tier":1,"quality":"Normal","type":"Crafted"},"铁头盔":{"tier":2,"quality":"Normal","type":"Crafted"},"锡头盔":{"tier":3,"quality":"Normal","type":"Crafted"},"银头盔":{"tier":4,"quality":"Normal","type":"Crafted"},"金头盔":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银头盔":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨头盔":{"tier":7,"quality":"Normal","type":"Crafted"},"铜战靴":{"tier":1,"quality":"Normal","type":"Crafted"},"铁战靴":{"tier":2,"quality":"Normal","type":"Crafted"},"锡战靴":{"tier":3,"quality":"Normal","type":"Crafted"},"银战靴":{"tier":4,"quality":"Normal","type":"Crafted"},"金战靴":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银战靴":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨战靴":{"tier":7,"quality":"Normal","type":"Crafted"},"铜胸甲":{"tier":1,"quality":"Normal","type":"Crafted"},"铁胸甲":{"tier":2,"quality":"Normal","type":"Crafted"},"锡胸甲":{"tier":3,"quality":"Normal","type":"Crafted"},"银胸甲":{"tier":4,"quality":"Normal","type":"Crafted"},"金胸甲":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银胸甲":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨胸甲":{"tier":7,"quality":"Normal","type":"Crafted"},"铜护手":{"tier":1,"quality":"Normal","type":"Crafted"},"铁护手":{"tier":2,"quality":"Normal","type":"Crafted"},"锡护手":{"tier":3,"quality":"Normal","type":"Crafted"},"银护手":{"tier":4,"quality":"Normal","type":"Crafted"},"金护手":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银护手":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨护手":{"tier":7,"quality":"Normal","type":"Crafted"},"铜护腿":{"tier":1,"quality":"Normal","type":"Crafted"},"铁护腿":{"tier":2,"quality":"Normal","type":"Crafted"},"锡护腿":{"tier":3,"quality":"Normal","type":"Crafted"},"银护腿":{"tier":4,"quality":"Normal","type":"Crafted"},"金护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银护腿":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨护腿":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木弓":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木弓":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木弓":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木弓":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木弓":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木弓":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木弓":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木弩":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木弩":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木弩":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木弩":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木弩":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木弩":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木弩":{"tier":7,"quality":"Normal","type":"Crafted"},"铜匕首":{"tier":1,"quality":"Normal","type":"Crafted"},"铁匕首":{"tier":2,"quality":"Normal","type":"Crafted"},"锡匕首":{"tier":3,"quality":"Normal","type":"Crafted"},"银匕首":{"tier":4,"quality":"Normal","type":"Crafted"},"金匕首":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银匕首":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨匕首":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮帽":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮帽":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮帽":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮帽":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮帽":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮帽":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮帽":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮靴":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮靴":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮靴":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮靴":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮靴":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮靴":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮靴":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮甲衣":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮甲衣":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮甲衣":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮甲衣":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮甲衣":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮甲衣":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮甲衣":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮护腕":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮护腕":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮护腕":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮护腕":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮护腕":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮护腕":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮护腕":{"tier":7,"quality":"Normal","type":"Crafted"},"兔皮皮甲裤":{"tier":1,"quality":"Normal","type":"Crafted"},"狼皮皮甲裤":{"tier":2,"quality":"Normal","type":"Crafted"},"虎皮皮甲裤":{"tier":3,"quality":"Normal","type":"Crafted"},"熊皮皮甲裤":{"tier":4,"quality":"Normal","type":"Crafted"},"隼皮皮甲裤":{"tier":5,"quality":"Normal","type":"Crafted"},"幻鹿皮皮甲裤":{"tier":6,"quality":"Normal","type":"Crafted"},"龙鳞皮皮甲裤":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木法杖":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木法杖":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木法杖":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木法杖":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木法杖":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木法杖":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木法杖":{"tier":7,"quality":"Normal","type":"Crafted"},"普通木魔杖":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木魔杖":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木魔杖":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木魔杖":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉木魔杖":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法木魔杖":{"tier":6,"quality":"Normal","type":"Crafted"},"古树木魔杖":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布魔典":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布魔典":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸魔典":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布魔典":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布魔典":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸魔典":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布魔典":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布法帽":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布法帽":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸法帽":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布法帽":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布法帽":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸法帽":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布法帽":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布布鞋":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布布鞋":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸布鞋":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布布鞋":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布布鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸布鞋":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布布鞋":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布长袍":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布长袍":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸长袍":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布长袍":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布长袍":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸长袍":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布长袍":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布护腕":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布护腕":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸护腕":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布护腕":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布护腕":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸护腕":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布护腕":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布裙摆":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻布裙摆":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸裙摆":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网布裙摆":{"tier":4,"quality":"Normal","type":"Crafted"},"月光布裙摆":{"tier":5,"quality":"Normal","type":"Crafted"},"星光绸裙摆":{"tier":6,"quality":"Normal","type":"Crafted"},"古神布裙摆":{"tier":7,"quality":"Normal","type":"Crafted"},"木坩埚钳":{"tier":1,"quality":"Normal","type":"Crafted"},"铜坩埚钳":{"tier":2,"quality":"Normal","type":"Crafted"},"铁坩埚钳":{"tier":3,"quality":"Normal","type":"Crafted"},"精钢坩埚钳":{"tier":4,"quality":"Normal","type":"Crafted"},"金坩埚钳":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银坩埚钳":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨坩埚钳":{"tier":7,"quality":"Normal","type":"Crafted"},"简易强化锤":{"tier":1,"quality":"Normal","type":"Crafted"},"强化锤":{"tier":2,"quality":"Normal","type":"Crafted"},"精制强化锤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级强化锤":{"tier":4,"quality":"Normal","type":"Crafted"},"大师强化锤":{"tier":5,"quality":"Normal","type":"Crafted"},"传奇强化锤":{"tier":6,"quality":"Normal","type":"Crafted"},"神话强化锤":{"tier":7,"quality":"Normal","type":"Crafted"},"铜注灵核":{"tier":1,"quality":"Normal","type":"Crafted"},"铁注灵核":{"tier":2,"quality":"Normal","type":"Crafted"},"锡注灵核":{"tier":3,"quality":"Normal","type":"Crafted"},"银注灵核":{"tier":4,"quality":"Normal","type":"Crafted"},"金注灵核":{"tier":5,"quality":"Normal","type":"Crafted"},"秘银注灵核":{"tier":6,"quality":"Normal","type":"Crafted"},"星陨注灵核":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鲫鱼烤鱼":{"tier":1,"quality":"Normal","type":"Crafted"},"鲤鱼烤鱼":{"tier":2,"quality":"Normal","type":"Crafted"},"强效湖虾烤鱼":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鲶鱼烤鱼":{"tier":4,"quality":"Normal","type":"Crafted"},"特级黄鳝烤鱼":{"tier":5,"quality":"Normal","type":"Crafted"},"大师海鲈烤鱼":{"tier":6,"quality":"Normal","type":"Crafted"},"传说金枪鱼烤鱼":{"tier":7,"quality":"Normal","type":"Crafted"},"初级虾刺身":{"tier":1,"quality":"Normal","type":"Crafted"},"草鱼刺身":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鲈鱼刺身":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鲶鱼刺身":{"tier":4,"quality":"Normal","type":"Crafted"},"特级河蟹刺身":{"tier":5,"quality":"Normal","type":"Crafted"},"大师文蛤刺身":{"tier":6,"quality":"Normal","type":"Crafted"},"传说龙虾刺身":{"tier":7,"quality":"Normal","type":"Crafted"},"初级蚌丸":{"tier":1,"quality":"Normal","type":"Crafted"},"泥鳅丸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效银鱼丸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鳜鱼丸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鲟鱼丸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师跳跳鱼丸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说扇贝丸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级蚌羹":{"tier":1,"quality":"Normal","type":"Crafted"},"泥鳅羹":{"tier":2,"quality":"Normal","type":"Crafted"},"强效银鱼羹":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鳜鱼羹":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鲟鱼羹":{"tier":5,"quality":"Normal","type":"Crafted"},"大师跳跳鱼羹":{"tier":6,"quality":"Normal","type":"Crafted"},"传说扇贝羹":{"tier":7,"quality":"Normal","type":"Crafted"},"初级极速香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"极速香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效极速香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级极速香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级极速香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师极速香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说极速香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级暴击香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"暴击香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效暴击香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级暴击香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级暴击香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师暴击香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说暴击香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级精准香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"精准香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效精准香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级精准香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级精准香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师精准香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说精准香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级护甲炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"护甲炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效护甲炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级护甲炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级护甲炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师护甲炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说护甲炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级抵抗炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"抵抗炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效抵抗炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级抵抗炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级抵抗炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师抵抗炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说抵抗炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级闪避炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"闪避炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效闪避炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级闪避炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级闪避炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师闪避炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说闪避炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级强能香煎":{"tier":1,"quality":"Normal","type":"Crafted"},"强能香煎":{"tier":2,"quality":"Normal","type":"Crafted"},"强效强能香煎":{"tier":3,"quality":"Normal","type":"Crafted"},"高级强能香煎":{"tier":4,"quality":"Normal","type":"Crafted"},"特级强能香煎":{"tier":5,"quality":"Normal","type":"Crafted"},"大师强能香煎":{"tier":6,"quality":"Normal","type":"Crafted"},"传说强能香煎":{"tier":7,"quality":"Normal","type":"Crafted"},"初级生命炙烤":{"tier":1,"quality":"Normal","type":"Crafted"},"生命炙烤":{"tier":2,"quality":"Normal","type":"Crafted"},"强效生命炙烤":{"tier":3,"quality":"Normal","type":"Crafted"},"高级生命炙烤":{"tier":4,"quality":"Normal","type":"Crafted"},"特级生命炙烤":{"tier":5,"quality":"Normal","type":"Crafted"},"大师生命炙烤":{"tier":6,"quality":"Normal","type":"Crafted"},"传说生命炙烤":{"tier":7,"quality":"Normal","type":"Crafted"},"初级幸运清蒸":{"tier":1,"quality":"Normal","type":"Crafted"},"幸运清蒸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效幸运清蒸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级幸运清蒸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级幸运清蒸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师幸运清蒸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说幸运清蒸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级历练清蒸":{"tier":1,"quality":"Normal","type":"Crafted"},"历练清蒸":{"tier":2,"quality":"Normal","type":"Crafted"},"强效历练清蒸":{"tier":3,"quality":"Normal","type":"Crafted"},"高级历练清蒸":{"tier":4,"quality":"Normal","type":"Crafted"},"特级历练清蒸":{"tier":5,"quality":"Normal","type":"Crafted"},"大师历练清蒸":{"tier":6,"quality":"Normal","type":"Crafted"},"传说历练清蒸":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼干":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼干":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼干":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼干":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼干":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼干":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼干":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼饼":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼饼":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼饼":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼饼":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼饼":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼饼":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼饼":{"tier":7,"quality":"Normal","type":"Crafted"},"鱼露":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼露":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼露":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼露":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼露":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼露":{"tier":7,"quality":"Normal","type":"Crafted"},"初级鱼油":{"tier":1,"quality":"Normal","type":"Crafted"},"鱼油":{"tier":2,"quality":"Normal","type":"Crafted"},"强效鱼油":{"tier":3,"quality":"Normal","type":"Crafted"},"高级鱼油":{"tier":4,"quality":"Normal","type":"Crafted"},"特级鱼油":{"tier":5,"quality":"Normal","type":"Crafted"},"大师鱼油":{"tier":6,"quality":"Normal","type":"Crafted"},"传说鱼油":{"tier":7,"quality":"Normal","type":"Crafted"},"厨师帽":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师手套":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师长裤":{"tier":5,"quality":"Normal","type":"Crafted"},"厨师木屐":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫斗笠":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫蓑衣":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫手套":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫涉水裤":{"tier":5,"quality":"Normal","type":"Crafted"},"渔夫草鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工头巾":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工背心":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工手套":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工工装裤":{"tier":5,"quality":"Normal","type":"Crafted"},"伐木工木靴":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工帽":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工背心":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工手套":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"矿工钉靴":{"tier":5,"quality":"Normal","type":"Crafted"},"采集草帽":{"tier":5,"quality":"Normal","type":"Crafted"},"采集罩衫":{"tier":5,"quality":"Normal","type":"Crafted"},"采集手套":{"tier":5,"quality":"Normal","type":"Crafted"},"采集裙裤":{"tier":5,"quality":"Normal","type":"Crafted"},"采集软靴":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠便帽":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠手套":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠工装裤":{"tier":5,"quality":"Normal","type":"Crafted"},"工匠包头靴":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造头巾":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造手套":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮裤":{"tier":5,"quality":"Normal","type":"Crafted"},"锻造皮靴":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝针插帽":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝量体背心":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝顶针手套":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝剪裁裤":{"tier":5,"quality":"Normal","type":"Crafted"},"裁缝木底鞋":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金兜帽":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金长袍":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金手套":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金长裤":{"tier":5,"quality":"Normal","type":"Crafted"},"炼金软靴":{"tier":5,"quality":"Normal","type":"Crafted"},"强化护额":{"tier":5,"quality":"Normal","type":"Crafted"},"强化围裙":{"tier":5,"quality":"Normal","type":"Crafted"},"强化手套":{"tier":5,"quality":"Normal","type":"Crafted"},"强化护腿":{"tier":5,"quality":"Normal","type":"Crafted"},"强化重靴":{"tier":5,"quality":"Normal","type":"Crafted"},"熔徽吊坠":{"tier":7,"quality":"Normal","type":"Crafted"},"来路不明的宝石戒":{"tier":7,"quality":"Normal","type":"Crafted"},"余温尖牙坠":{"tier":7,"quality":"Normal","type":"Crafted"},"微光水晶坠":{"tier":7,"quality":"Normal","type":"Crafted"},"未熄碎光圣徽":{"tier":7,"quality":"Normal","type":"Crafted"},"斩锋徽记":{"tier":7,"quality":"Normal","type":"Crafted"},"起源项链":{"tier":8,"quality":"Normal","type":"Crafted"},"普通精英旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木精英旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木精英旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木精英旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉精英旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法精英旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树精英旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"普通密度旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木密度旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木密度旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木密度旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉密度旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法密度旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树密度旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"普通疾猎旗杆":{"tier":1,"quality":"Normal","type":"Crafted"},"桦木疾猎旗杆":{"tier":2,"quality":"Normal","type":"Crafted"},"枫木疾猎旗杆":{"tier":3,"quality":"Normal","type":"Crafted"},"柚木疾猎旗杆":{"tier":4,"quality":"Normal","type":"Crafted"},"紫杉疾猎旗杆":{"tier":5,"quality":"Normal","type":"Crafted"},"魔法疾猎旗杆":{"tier":6,"quality":"Normal","type":"Crafted"},"古树疾猎旗杆":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布掠珍旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻掠珍旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸掠珍旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网掠珍旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光掠珍旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光掠珍旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神掠珍旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布货殖旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻货殖旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸货殖旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网货殖旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光货殖旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光货殖旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神货殖旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"棉布专研旗面":{"tier":1,"quality":"Normal","type":"Crafted"},"亚麻专研旗面":{"tier":2,"quality":"Normal","type":"Crafted"},"丝绸专研旗面":{"tier":3,"quality":"Normal","type":"Crafted"},"蛛网专研旗面":{"tier":4,"quality":"Normal","type":"Crafted"},"月光专研旗面":{"tier":5,"quality":"Normal","type":"Crafted"},"星光专研旗面":{"tier":6,"quality":"Normal","type":"Crafted"},"古神专研旗面":{"tier":7,"quality":"Normal","type":"Crafted"},"星铸板甲护手":{"tier":8,"quality":"Normal","type":"Crafted"},"星铸板甲战靴":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲护手":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲战靴":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉法手":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉法靴":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋头盔":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋胸甲":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨剑":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨锤":{"tier":8,"quality":"Normal","type":"Crafted"},"狂锋巨斧":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒头盔":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒胸甲":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战剑":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战锤":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒战斧":{"tier":8,"quality":"Normal","type":"Crafted"},"堡垒壁盾":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影面罩":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影软甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗影匕首":{"tier":8,"quality":"Normal","type":"Crafted"},"远征猎盔":{"tier":8,"quality":"Normal","type":"Crafted"},"远征猎衣":{"tier":8,"quality":"Normal","type":"Crafted"},"远征腿甲":{"tier":8,"quality":"Normal","type":"Crafted"},"远征长弓":{"tier":8,"quality":"Normal","type":"Crafted"},"远征弩":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界魔杖":{"tier":8,"quality":"Normal","type":"Crafted"},"焚界魔典":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒魔杖":{"tier":8,"quality":"Normal","type":"Crafted"},"极寒魔典":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光冠冕":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光法袍":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光长裤":{"tier":8,"quality":"Normal","type":"Crafted"},"圣光法杖":{"tier":8,"quality":"Normal","type":"Crafted"},"星铸板甲肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨皮甲肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星辉布甲肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"龙脊堡垒肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"破阵狂锋肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"暗契追魂肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"星轨追猎肩甲":{"tier":8,"quality":"Normal","type":"Crafted"},"霜卫回响肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"焚星接续肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"圣契余辉肩饰":{"tier":8,"quality":"Normal","type":"Crafted"},"支护梁":{"tier":6,"quality":"Normal","type":"Crafted"},"楔铁":{"tier":6,"quality":"Normal","type":"Crafted"},"渔网":{"tier":6,"quality":"Normal","type":"Crafted"},"鱼肥":{"tier":6,"quality":"Normal","type":"Crafted"}}};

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
    box-shadow:0 18px 48px #000c;display:flex;flex-direction:column;z-index:2147483000;contain:layout paint;will-change:transform;transform:translateZ(0)}
  .fq-panel.fq-dragging,.fq-launch.fq-dragging{will-change:transform;box-shadow:0 8px 22px #0009}
  .fq-panel.fq-dragging *{pointer-events:none}
  .fq-head{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#151a1f;border-bottom:1px solid var(--line);cursor:move;user-select:none}
  .fq-head .t{font-size:13px;font-weight:700;color:#dff5ee}
  .fq-head .s{color:#7d8b99;font-size:11px}
  .fq-head .btns{margin-left:auto;display:flex;gap:6px}
  .fq-head button{background:#1d242a;border:1px solid var(--line);color:#a9b6c2;border-radius:6px;padding:3px 9px;font-size:11.5px;cursor:pointer}
  .fq-head button:hover{border-color:#4dd6b0;color:#4dd6b0}
  .fq-body{display:grid;grid-template-columns:170px 156px 1fr;grid-template-rows:minmax(0,1fr);flex:1;min-height:0;position:relative;overflow:hidden}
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
  .fq-grid.mkt{display:block;overflow:auto;padding:8px 10px 12px}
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
  .fq-drawer{position:absolute;left:0;right:0;bottom:0;max-height:60%;background:#0e1216;border-top:1px solid #46545f;overflow-y:auto;padding:12px 16px 16px;display:none;z-index:30;box-shadow:0 -16px 34px #000b}
  .fq-drawer.show{display:block}
  .fq-dh{display:flex;align-items:center;gap:8px;margin-bottom:8px}
  .fq-dh .t{font-size:14px;font-weight:700}
  .fq-dh .x{margin-left:auto;background:none;border:1px solid var(--line);color:var(--dim);border-radius:5px;padding:3px 9px;cursor:pointer;font-size:11.5px}
  .fq-dbody{display:grid;grid-template-columns:1.05fr .95fr;gap:16px}
  .fq-tree{color:#a6b3c0;font-size:11.8px;line-height:1.8}
  .fq-tree .row{display:flex;gap:8px}
  .fq-tree .k{color:#dfe7ee}
  .fq-tree .v{margin-left:auto;color:#8ea0b1;font-variant-numeric:tabular-nums}
  .fq-kpi{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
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
  .fq-resize{position:absolute;right:0;bottom:0;width:18px;height:18px;cursor:se-resize;z-index:6;
    background:linear-gradient(135deg,transparent 45%,#4a5a68 45%,#4a5a68 55%,transparent 55%,transparent 70%,#4a5a68 70%,#4a5a68 80%,transparent 80%);border-bottom-right-radius:11px}
  .fq-resize:hover{background-color:#22303a}
  .fq-launch,.fq-head{touch-action:none}
  /* ---------- 窄屏 / 手机布局（面板宽度 < 640 或屏宽 < 600 时启用） ---------- */
  .fq-panel.fq-compact{left:0!important;top:0!important;width:100vw!important;height:100vh!important;
    max-width:none;border:0;border-radius:0}
  .fq-panel.fq-compact .fq-head{height:auto;padding:10px 12px;padding-top:calc(10px + env(safe-area-inset-top));cursor:default}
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
  .fq-panel.fq-compact .fq-resize{display:none}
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
        <button id="fq-dens">紧凑</button>
        <button id="fq-min">收起</button>
      </div>
    </div>
    <div class="fq-body">
      <aside class="fq-side">
        <h2>市场</h2><div class="fq-nav" id="fq-navMarket"></div>
        <h2>采集</h2><div class="fq-nav" id="fq-navGather"></div>
        <h2>制造</h2><div class="fq-nav" id="fq-navCraft"></div>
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
          <div class="fq-pf">默认加速% <input id="fq-acc" type="number" value="0" step="1"></div>
          <button class="fq-btn" id="fq-accBtn">分类加速</button>
          <div class="fq-seg" id="fq-yieldSeg"><button data-v="avg" class="on">平均产量</button><button data-v="min">保底产量</button></div>
          <div class="fq-seg" id="fq-matSeg"><button data-v="self" class="on">全自产</button><button data-v="buy">材料外购</button></div>
          <div class="fq-sum" id="fq-sum"></div>
        </div>
        <div class="fq-grid" id="fq-grid"></div>
      </main>
      <div class="fq-accbox" id="fq-accbox"></div>
      <div class="fq-drawer" id="fq-drawer"></div>
    </div>
    <div class="fq-foot" id="fq-foot"></div>
    <div class="fq-resize" id="fq-resize" title="拖动调整大小"></div>
  `;
  root.appendChild(panel);

  const gather = DATA.gather, recipes = DATA.recipes, metaItems = DATA.meta_items, nodes = DATA.nodes;
  const PROF = { Artisan: '工匠', Smithing: '锻造', Tailoring: '裁缝', Cooking: '烹饪' };
  const PROF_ICON = { Artisan: '工', Smithing: '锻', Tailoring: '裁', Cooking: '烹' };
  const SKILL_ICON = { 采矿: '矿', 伐木: '木', 采集: '采', 钓鱼: '鱼' };
  const SKILLS = ['采矿', '伐木', '采集', '钓鱼'];
  const $ = s => panel.querySelector(s);

  const saved = LS.get('fq_state', {});
  const state = Object.assign({
    mode: 'craft', prof: 'Artisan', cat: '', skill: '采矿', area: '', tier: '', q: '', dens: 0,
    target: 10000, hours: 24, acc: 0, yieldMode: 'avg', matMode: 'self', open: null, mcat: ''
  }, saved);
  state.open = null;
  const priceStore = LS.get('fq_prices', {});
  const selfMats = LS.get('fq_selfmats', {});      // 外购模式下仍自产的直接材料
  const accMap = LS.get('fq_accmap', {});          // 'c:类别' / 's:技能' -> 百分比
  const myStore = LS.get('fq_myprice', {});        // 我填的售价（金/件）
  const myOf = n => { const v = parseFloat(myStore[n]); return isNaN(v) ? 0 : v; };
  function revOf(name, perDay, mc) {
    const p = myOf(name);
    if (!p || !perDay) return null;
    const net = Math.max(0, p - (mc || 0));   // 与「达标单价」同口径：扣掉外购材料成本
    const day = net * perDay;
    const min = state.hours ? day / (state.hours * 60) : 0;
    return { p, net, day, min };
  }

  /* ---------------- 计算 ---------------- */
  const memo = {};
  const accC = cat => { const v = accMap['c:' + cat]; return typeof v === 'number' ? v : state.acc; };
  const accS = sk => { const v = accMap['s:' + sk]; return typeof v === 'number' ? v : state.acc; };
  const priceOf = n => { const p = parseFloat(priceStore[n]); return isNaN(p) ? 0 : p; };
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
    const perDay = u === Infinity ? 0 : state.hours * 3600 / u;
    const mc = state.matMode === 'buy' ? matCost(name) : 0;
    return { name, r, u, perDay, mc, price: perDay > 0 ? state.target / perDay + mc : 0 };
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

  /* ---------------- 市场行情（30 分钟才请求一次） ---------------- */
  const MKT_TTL = 30 * 60 * 1000;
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
  // 30 分钟内不重复请求；manual=true 也只在已过期时才真正发请求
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
      })
      .catch(e => {
        mktBusy = false; mktErr = String((e && e.message) || e);
        if (state.mode === 'market') render();
      });
  }

  function mktCatOf(n) {
    if (recipes[n]) return recipes[n][0].profession;
    if (gather[n]) return 'gather';
    const meta = metaItems[n] || {};
    return meta.type === 'Crafted' ? 'other' : 'mat';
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
    const mktCnt = mkt ? mkt.list.filter(x => x.l === 0).length : 0;
    $('#fq-navMarket').innerHTML = `<a data-kind="market" class="${state.mode === 'market' ? 'on' : ''}">
      <span class="ic">市</span><span>行情榜</span><span class="n">${mktCnt || ''}</span></a>`;
    $('#fq-navMarket').querySelectorAll('a').forEach(a => a.onclick = () => {
      state.mode = 'market'; state.open = null; render();
      loadMarket(false);          // 只有超过 30 分钟才真正请求
    });
  }

  function buildMid() {
    if (state.mode === 'market') {
      const base = mkt ? mkt.list.filter(x => x.l === 0) : [];
      const cats = [['', '全部'], ['gather', '采集'], ['Artisan', '工匠'], ['Smithing', '锻造'],
                    ['Tailoring', '裁缝'], ['Cooking', '烹饪'], ['mat', '材料'], ['other', '其他']];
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
      ? `<div class="mktbar">行情更新于 <b>${hhmmss(mkt.updatedAt || mkt.at)}</b> · 30 分钟请求一次${left > 0
          ? `，${Math.ceil(left / 60000)} 分钟后可刷新` : '，现在可刷新'}${mktBusy ? ' · 请求中…' : ''}
          <button class="mktbtn" id="fq-mktRefresh" ${left > 0 || mktBusy ? 'disabled' : ''}>刷新</button>
          <a class="mktbd" href="${MKT_URL}" target="_blank" rel="noreferrer">原始接口</a></div>`
      : `<div class="mktbar">${mktBusy ? '正在读取行情…' : (mktErr ? '读取失败：' + mktErr : '还没有行情数据')}
          <button class="mktbtn" id="fq-mktRefresh" ${mktBusy ? 'disabled' : ''}>读取行情</button>
          <a class="mktbd" href="${MKT_URL}" target="_blank" rel="noreferrer">原始接口</a></div>`;

    let rows = (mkt ? mkt.list.filter(x => x.l === 0) : []).filter(it =>
      (!q || it.n.includes(q)) &&
      (!state.mcat || mktCatOf(it.n) === state.mcat) &&
      (!state.tier || String((metaItems[it.n] || {}).tier) === state.tier));
    rows = rows.map(it => ({ it, c: mktCalc(it) }));
    rows.sort((a, b) => (b.c.day - a.c.day) || ((b.it.s || 0) - (a.it.s || 0)) || a.it.n.localeCompare(b.it.n, 'zh'));

    const body = rows.map(({ it, c }) => {
      const tier = (metaItems[it.n] || {}).tier;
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
          <div class="mktnote">按当前参数（${state.hours} 小时 · 加速 ${state.acc}% · ${state.matMode === 'buy' ? '材料外购，已扣材料成本' : '全自产'}）用「卖价」估算日收益，无价格时退用「成交」；点有收益的行可看详情。共 ${rows.length} 项。</div>`
      : `<div class="fq-empty">${mkt ? '这个分类下没有匹配的物品' : '点上面的「读取行情」获取市场价'}</div>`;

    const paste = (!isGamePage && (!mkt || mktErr))
      ? `<div class="mktpaste"><textarea id="fq-mktJson" placeholder="网页版受浏览器跨域限制，读不到游戏接口。把 https://fishidle.com/api/market/prices 的整段 JSON 粘到这里点「导入」，或在游戏页用油猴脚本（同源，可直接读）。"></textarea>
         <button class="mktbtn" id="fq-mktImport">导入</button></div>` : '';

    g.className = 'fq-grid mkt';
    g.innerHTML = bar + table + paste;

    const rb = $('#fq-mktRefresh');
    if (rb) rb.onclick = () => loadMarket(true);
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

  function renderGrid() {
    const q = state.q.trim(), g = $('#fq-grid');
    if (state.mode === 'market') { renderMarket(g); return; }
    g.className = 'fq-grid';
    if (state.mode === 'craft') {
      let list = Object.keys(recipes).filter(n => {
        const r = recipes[n][0];
        if (state.prof && r.profession !== state.prof) return false;
        if (state.cat && r.category !== state.cat) return false;
        if (state.tier && String((metaItems[n] || {}).tier) !== state.tier) return false;
        if (q && !(n.includes(q) || (r.category || '').includes(q))) return false;
        return true;
      });
      list.sort((a, b) => (effTime(a) === Infinity ? 1 : 0) - (effTime(b) === Infinity ? 1 : 0) || a.localeCompare(b, 'zh'));
      g.innerHTML = list.length ? list.map(cardCraft).join('') : '<div class="fq-empty">这个类别下没有匹配的配方</div>';
    } else {
      const node = nodes.find(n => n.skill === state.skill && n.area === state.area);
      if (!node) { g.innerHTML = '<div class="fq-empty">未找到该区域</div>'; return; }
      let ys = node.yields.filter(y => !q || y.name.includes(q));
      if (state.tier && String(node.tier) !== ('T' + state.tier)) ys = [];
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

  function showDrawer(html) { $('#fq-drawer').className = 'fq-drawer show'; $('#fq-drawer').innerHTML = html; }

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
      matBlock = `<div class="fq-mats">直接材料：勾“自产”则按工时算，不勾按市场价扣成本` +
        r.ingredients.map(i => {
          const self = !!selfMats[i.name];
          return `<div class="fq-matrow">
            <label><input type="checkbox" class="fq-selfbox" data-m="${encodeURIComponent(i.name)}" ${self ? 'checked' : ''}>${i.name} × ${i.qty}</label>
            ${self ? '<span class="tag2">自产（按工时）</span>' : `<input type="number" class="fq-mp" data-m="${encodeURIComponent(i.name)}" step="0.01" value="${priceOf(i.name) || ''}" placeholder="市价 金/件">`}
          </div>`;
        }).join('') +
        `<div style="margin-top:6px">单件材料成本 <b style="color:#f5c451">${fmtMoney(c.mc)}</b> 金 · 自产部分已计入工时</div></div>`;
    }
    showDrawer(`
      <div class="fq-dh"><span class="t">${name}</span>
        <span style="color:#8fa0ae;font-size:11.5px">${PROF[r.profession]} · ${r.category} · 产出 ×${r.qty} · 经验 +${r.xp} · 加速 ${accC(r.category)}%</span>
        <button class="x" id="fq-closeDrawer">关闭</button></div>
      <div class="fq-dbody">
        <div class="fq-tree">${rows.map(x => `<div class="row" style="padding-left:${x.d * 14}px"><span class="k">${x.k}</span><span class="v">${x.v}</span></div>`).join('')}</div>
        <div>
          <div class="fq-price">
            <span class="k">我的售价（金/件）</span>
            <input id="fq-myprice" type="text" inputmode="decimal" placeholder="${fmtMoney(c.price)}" value="${myOf(name) ? fmtMoney(myOf(name)) : ''}">
            <span class="hint">填了按你的价算收益，留空按目标收益</span>
            ${state.matMode === 'buy' ? `<span class="net" id="fq-net"></span>` : ''}
            ${(() => { const m = mktOf(name); const p = m && (m.s || m.t); return p ? `<button class="fq-usemkt" data-p="${p}">用市价 ${fmtMoney(p)}</button>` : ''; })()}
          </div>
          <div class="fq-kpi">
            <div><div class="k">单件耗时（含前置，已加速）</div><div class="v">${c.u === Infinity ? '∞' : c.u.toFixed(2) + ' s'}</div></div>
            <div><div class="k">本工序基础</div><div class="v">${r.sec.toFixed(1)} s</div></div>
            <div><div class="k">日产量（${state.hours}小时）</div><div class="v">${fmt(c.perDay)} 件</div></div>
            <div><div class="k">达标单价${state.matMode === 'buy' ? '（含材料成本）' : ''}</div><div class="v g">${fmtMoney(c.price)}</div></div>
            <div><div class="k">${state.matMode === 'buy' ? '日净收益（已扣材料）' : '日收益'}</div><div class="v g" id="fq-revDay">—</div></div>
            <div><div class="k">${state.matMode === 'buy' ? '分均净收益' : '分均收益'}</div><div class="v" id="fq-revMin">—</div></div>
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
        <div class="fq-tree">
          <div class="row"><span class="k">采集基础时间</span><span class="v">${node.sec.toFixed(1)} 秒/次</span></div>
          <div class="row"><span class="k">${node.skill} 加速 ${accS(node.skill)}% 后</span><span class="v">${(node.sec / (1 + accS(node.skill) / 100)).toFixed(2)} 秒/次</span></div>
          <div class="row"><span class="k">单次产量</span><span class="v">×${y.min}–${y.max}（按${state.yieldMode === 'min' ? '保底' : '平均'}）</span></div>
          <div class="row"><span class="k">单件耗时</span><span class="v">${c.unit.toFixed(3)} 秒</span></div>
          <div class="row"><span class="k">同区其他产出</span><span class="v">${node.yields.map(q => q.name).join('、')}</span></div>
        </div>
        <div>
          <div class="fq-price">
            <span class="k">我的售价（金/件）</span>
            <input id="fq-myprice" type="text" inputmode="decimal" placeholder="${fmtMoney(c.price)}" value="${myOf(y.name) ? fmtMoney(myOf(y.name)) : ''}">
            <span class="hint">填了按你的价算收益，留空按目标收益</span>
            ${(() => { const m = mktOf(y.name); const p = m && (m.s || m.t); return p ? `<button class="fq-usemkt" data-p="${p}">用市价 ${fmtMoney(p)}</button>` : ''; })()}
          </div>
          <div class="fq-kpi">
          <div><div class="k">单件耗时</div><div class="v">${c.unit.toFixed(2)} s</div></div>
          <div><div class="k">日产量（${state.hours}小时）</div><div class="v">${fmt(c.perDay)} 件</div></div>
          <div><div class="k">达标单价</div><div class="v g">${fmtMoney(c.price)}</div></div>
          <div><div class="k">经验/次</div><div class="v">+${node.xp}</div></div>
          <div><div class="k">日收益</div><div class="v g" id="fq-revDay">—</div></div>
          <div><div class="k">分均收益</div><div class="v" id="fq-revMin">—</div></div>
        </div></div>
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
        <input type="number" step="1" class="fq-accinput" data-k="${key}" value="${typeof v === 'number' ? v : ''}" placeholder="默认">
        <em>默认 ${def}%</em></div>`;
    };
    $('#fq-accbox').innerHTML = `
      <div class="ah"><h3>分类加速设置</h3><button id="fq-accClose">关闭</button></div>
      <div class="hint">留空 = 用上面的「默认加速」。已填的分类单独生效，采集技能的加速也在此设置。</div>
      <h3 style="font-size:11.5px;color:#93a0ad;margin:6px 0 4px">采集技能</h3>
      ${SKILLS.map(s => row('s:' + s, s, state.acc)).join('')}
      <div class="fq-sep"></div>
      <h3 style="font-size:11.5px;color:#93a0ad;margin:6px 0 4px">制作类别</h3>
      ${cats.map(c => row('c:' + c, c, state.acc)).join('')}
      <div class="fq-sep"></div>
      <button class="fq-btn" id="fq-accClear">全部清空，只用默认</button>`;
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
  function render() {
    buildNav(); buildMid();
    $('#fq-tiers').innerHTML = ['', 1, 2, 3, 4, 5, 6, 7, 8].map(t =>
      `<button data-t="${t}" class="${(state.tier === String(t) || (!state.tier && !t)) ? 'on' : ''}">${t ? 'T' + t : '全部'}</button>`).join('');
    $('#fq-tiers').querySelectorAll('button').forEach(b => b.onclick = () => { state.tier = b.dataset.t; render(); });
    $('#fq-sum').innerHTML = state.mode === 'market'
      ? `行情 ${mkt ? `更新于 <b>${hhmmss(mkt.updatedAt || mkt.at)}</b> · 30 分钟一次` : '未读取'} · <b>${state.hours}</b>小时 · 加速 <b>${state.acc}%</b> · ${state.matMode === 'buy' ? '材料外购' : '全自产'} · 日收益按卖价估${Object.keys(myStore).length ? ` · 已填价 ${Object.keys(myStore).length} 个` : ''}`
      : `目标 <b>${fmtMoney(state.target)}</b>/天 · <b>${state.hours}</b>小时 · 默认加速 <b>${state.acc}%</b> · ${state.yieldMode === 'min' ? '保底产量' : '平均产量'} · ${state.matMode === 'buy' ? '材料外购' : '全自产'} · 分类加速 ${Object.keys(accMap).length} 项${Object.keys(myStore).length ? ` · 已填价 ${Object.keys(myStore).length} 个` : ''}`;
    renderGrid();
    buildAccBox();
    $('#fq-foot').innerHTML = `数据：${DATA.meta.recipes} 条配方 / ${DATA.meta.nodes} 个采集区域 · 版本 ${DATA.meta.versions.recipes} · 全部本地计算`;
    LS.set('fq_state', state);
  }
  // 刷新但保留当前打开的详情
  function refreshKeep() {
    memoClear();
    render();
    if (state.open && recipes[state.open]) openCraftDetail(state.open);
  }
  function refresh() { memoClear(); state.open = null; $('#fq-drawer').className = 'fq-drawer'; render(); }

  /* ---------------- 事件 ---------------- */
  $('#fq-target').value = fmtMoney(state.target).replace('—', '0');
  $('#fq-hours').value = state.hours;
  $('#fq-acc').value = state.acc;
  $('#fq-q').value = state.q || '';
  $('#fq-target').oninput = e => { const v = parseAmount(e.target.value); if (v > 0) { state.target = v; refreshKeep(); } };
  $('#fq-target').onblur = e => { e.target.value = fmtMoney(state.target).replace('—', '0'); };
  $('#fq-hours').oninput = e => { state.hours = +e.target.value || 0; refreshKeep(); };
  $('#fq-acc').oninput = e => { state.acc = +e.target.value || 0; refreshKeep(); };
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
      if (el.classList.contains('fq-panel') && el.classList.contains('fq-compact')) return; // 手机全屏不拖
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
  dragEl(launch, moved => { if (moved) LS.set('fq_pos', { x: parseFloat(launch.style.left), y: parseFloat(launch.style.top) }); });
  dragEl(panel, moved => { if (moved) LS.set('fq_box', { x: parseFloat(panel.style.left), y: parseFloat(panel.style.top) }); }, panel.querySelector('.fq-head'));

  const savedBox = LS.get('fq_box', null);

  /* ---------------- 布局模式：窄屏自动切手机版 ---------------- */
  function applyLayout() {
    const compact = window.innerWidth < 600 || panel.offsetWidth < 640;
    panel.classList.toggle('fq-compact', compact);
    if (!compact) {
      const w = Math.min(panel.offsetWidth || 1060, window.innerWidth - 12);
      const h = Math.min(panel.offsetHeight || 680, window.innerHeight - 12);
      panel.style.width = Math.max(700, w) + 'px';
      panel.style.height = Math.max(420, h) + 'px';
    }
    return compact;
  }

  function lockBg(on) {
    document.documentElement.style.overflow = on ? 'hidden' : '';
    document.body.style.overscrollBehavior = on ? 'none' : '';
  }

  launch.addEventListener('click', () => {
    panel.style.display = 'flex';
    const compact = applyLayout();
    lockBg(compact);
    if (state.mode === 'market') loadMarket(false);   // 超过 30 分钟才真正发请求
    if (compact) { panel.style.left = '0px'; panel.style.top = '0px'; return; }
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

  /* ---------------- 缩放 ---------------- */
  const size = LS.get('fq_size', null);
  if (size && size.w && size.h) {
    panel.style.width = Math.min(size.w, window.innerWidth - 24) + 'px';
    panel.style.height = Math.min(size.h, window.innerHeight - 24) + 'px';
  }
  const grip = $('#fq-resize');
  function startResize(ev) {
    if (panel.classList.contains('fq-compact')) return;
    ev.preventDefault(); ev.stopPropagation();
    const sw = panel.offsetWidth, sh = panel.offsetHeight;
    const sx = ev.clientX, sy = ev.clientY;
    const mm = e => {
      const w = Math.max(640, Math.min(window.innerWidth - 12, sw + (e.clientX - sx)));
      const h = Math.max(420, Math.min(window.innerHeight - 12, sh + (e.clientY - sy)));
      panel.style.width = w + 'px';
      panel.style.height = h + 'px';
      panel.classList.toggle('fq-compact', window.innerWidth < 600 || w < 640);
    };
    const mu = () => {
      document.removeEventListener('pointermove', mm);
      document.removeEventListener('pointerup', mu);
      if (!panel.classList.contains('fq-compact')) LS.set('fq_size', { w: panel.offsetWidth, h: panel.offsetHeight });
    };
    document.addEventListener('pointermove', mm);
    document.addEventListener('pointerup', mu);
  }
  grip.addEventListener('pointerdown', startResize);
  window.addEventListener('resize', () => {
    if (panel.style.display === 'none') return;
    const compact = applyLayout();
    lockBg(compact);
    if (compact) { panel.style.left = '0px'; panel.style.top = '0px'; return; }
    const w = Math.min(panel.offsetWidth, window.innerWidth - 12);
    const h = Math.min(panel.offsetHeight, window.innerHeight - 12);
    panel.style.width = w + 'px';
    panel.style.height = h + 'px';
  });

  render();
  if (state.mode === 'market') loadMarket(false);
  console.log('%c[FishIdle 定价器] v' + FQ_VER + ' 已就绪' +
    (document.getElementById('fq-root') ? '，左上角「价」图标点开即可' : '，但 #fq-root 没挂上'),
    'color:#4dd6b0');
})();
