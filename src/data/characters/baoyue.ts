// src/data/characters/baoyue.ts
import type { Character } from '../characterTypes';

export const BAOYUE: Character = {
  id: 'baoyue',
  name: '贾宝玉',
  source: '《红楼梦》',
  chapters: [

    // ── Chapter 1: 少年 (第1-20回) ──────────────────────────────────
    {
      chapter: 1,
      title: '少年宝玉',
      subtitle: '第1–20回',
      nebs: [
        { seed:201, cx:4.0,  cy:6.0,  sc:2.2, cOuter:'#130218', cMid:'#601288', cCore:'#cc58ff', aMax:0.38 },
        { seed:202, cx:12.0, cy:7.0,  sc:1.8, cOuter:'#200802', cMid:'#903818', cCore:'#ff8840', aMax:0.28 },
        { seed:203, cx:8.0,  cy:14.0, sc:1.6, cOuter:'#021508', cMid:'#0a5030', cCore:'#38d090', aMax:0.20 },
        { seed:204, cx:2.5,  cy:15.0, sc:1.4, cOuter:'#180a00', cMid:'#703808', cCore:'#ffb838', aMax:0.16 },
        { seed:205, cx:13.5, cy:14.5, sc:1.5, cOuter:'#020a18', cMid:'#084068', cCore:'#2898e8', aMax:0.18 },
      ],
      consts: [
        { name:'诗词才情', color:'#e8a0ff', stars:[
          {x:2.5,  y:17.5, label:'吟诗',   sz:20},
          {x:4.5,  y:18.5, label:'填词',   sz:17},
          {x:3.0,  y:16.0, label:'读书',   sz:14},
          {x:6.0,  y:17.0, label:'博学',   sz:13},
          {x:1.8,  y:19.0, label:'才气',   sz:16},
        ]},
        { name:'情感世界', color:'#ff78a8', stars:[
          {x:7.0,  y:16.0, label:'黛玉',   sz:22},
          {x:9.0,  y:17.5, label:'宝钗',   sz:18},
          {x:5.5,  y:15.0, label:'众姐妹', sz:15},
          {x:10.5, y:15.5, label:'情义',   sz:14},
          {x:8.0,  y:14.5, label:'心动',   sz:13},
        ]},
        { name:'大观园', color:'#35d8c0', stars:[
          {x:12.0, y:17.0, label:'园中嬉戏', sz:18},
          {x:13.5, y:18.5, label:'自在',   sz:16},
          {x:11.0, y:19.0, label:'繁华',   sz:14},
          {x:14.0, y:16.5, label:'无忧',   sz:13},
          {x:12.5, y:15.5, label:'天真',   sz:20},
        ]},
        { name:'贵族生活', color:'#ffc840', stars:[
          {x:5.0,  y:10.5, label:'锦衣',   sz:15},
          {x:7.5,  y:11.5, label:'玉食',   sz:14},
          {x:4.0,  y:12.5, label:'侍从',   sz:12},
          {x:9.0,  y:10.8, label:'荣华',   sz:13},
        ]},
        { name:'内心挣扎', color:'#9878f8', stars:[
          {x:10.0, y:11.0, label:'仕途压力', sz:14},
          {x:12.0, y:12.5, label:'科举',   sz:12},
          {x:8.5,  y:9.5,  label:'父命',   sz:13},
          {x:11.5, y:10.0, label:'逃避',   sz:15},
        ]},
        { name:'玄幻根源', color:'#78e858', stars:[
          {x:3.5,  y:7.5,  label:'通灵宝玉', sz:18},
          {x:6.0,  y:8.0,  label:'前世因缘', sz:15},
          {x:2.0,  y:9.0,  label:'神瑛侍者', sz:13},
          {x:5.0,  y:6.5,  label:'赤霞宫',  sz:12},
        ]},
        { name:'梦想', color:'#f88040', stars:[
          {x:7.0,  y:23.0, label:'自由',   sz:16},
          {x:10.0, y:24.0, label:'与黛玉白首', sz:15},
          {x:4.5,  y:24.5, label:'远离俗世', sz:14},
        ]},
        { name:'根基', color:'#ffa060', stars:[
          {x:4.5,  y:5.5,  label:'家族荣耀', sz:16},
          {x:7.0,  y:6.0,  label:'名门之后', sz:14},
          {x:2.5,  y:6.5,  label:'祖母疼爱', sz:15},
          {x:6.5,  y:4.5,  label:'贾府核心', sz:13},
        ]},
      ],
      surf: [
        { x:8.0,  y:23.0, label:'初识黛玉',  color:'#ff78a8', rGlow:2.4 },
        { x:3.5,  y:21.0, label:'通灵宝玉',  color:'#e8a0ff', rGlow:2.0 },
        { x:12.5, y:22.0, label:'大观园落成', color:'#35d8c0', rGlow:1.9 },
        { x:5.5,  y:19.5, label:'诗社成立',  color:'#ffc840', rGlow:1.8 },
        { x:11.0, y:20.0, label:'与姐妹嬉游', color:'#78e858', rGlow:1.7 },
      ],
    },

    // ── Chapter 2: 鼎盛 (第30-60回) ──────────────────────────────────
    {
      chapter: 40,
      title: '情深鼎盛',
      subtitle: '第30–60回',
      nebs: [
        { seed:201, cx:4.0,  cy:6.0,  sc:2.4, cOuter:'#130218', cMid:'#601288', cCore:'#cc58ff', aMax:0.45 },
        { seed:202, cx:12.0, cy:7.0,  sc:2.0, cOuter:'#200802', cMid:'#903818', cCore:'#ff8840', aMax:0.34 },
        { seed:203, cx:8.0,  cy:14.0, sc:1.8, cOuter:'#021508', cMid:'#0a5030', cCore:'#38d090', aMax:0.28 },
        { seed:204, cx:2.5,  cy:15.0, sc:1.5, cOuter:'#180a00', cMid:'#703808', cCore:'#ffb838', aMax:0.20 },
        { seed:205, cx:13.5, cy:14.5, sc:1.6, cOuter:'#020a18', cMid:'#084068', cCore:'#2898e8', aMax:0.22 },
      ],
      consts: [
        { name:'诗词才情', color:'#e8a0ff', stars:[
          {x:2.5,  y:17.5, label:'吟诗',   sz:22},
          {x:4.5,  y:18.5, label:'填词',   sz:20},
          {x:3.0,  y:16.0, label:'读书',   sz:16},
          {x:6.0,  y:17.0, label:'博学',   sz:15},
          {x:1.8,  y:19.0, label:'才气',   sz:18},
        ]},
        { name:'情感世界', color:'#ff78a8', stars:[
          {x:7.0,  y:16.0, label:'黛玉',   sz:22},
          {x:9.0,  y:17.5, label:'宝钗',   sz:20},
          {x:5.5,  y:15.0, label:'众姐妹', sz:17},
          {x:10.5, y:15.5, label:'情义',   sz:16},
          {x:8.0,  y:14.5, label:'心动',   sz:15},
        ]},
        { name:'大观园', color:'#35d8c0', stars:[
          {x:12.0, y:17.0, label:'园中嬉戏', sz:20},
          {x:13.5, y:18.5, label:'自在',   sz:18},
          {x:11.0, y:19.0, label:'繁华',   sz:17},
          {x:14.0, y:16.5, label:'无忧',   sz:15},
          {x:12.5, y:15.5, label:'天真',   sz:22},
        ]},
        { name:'贵族生活', color:'#ffc840', stars:[
          {x:5.0,  y:10.5, label:'锦衣',   sz:16},
          {x:7.5,  y:11.5, label:'玉食',   sz:15},
          {x:4.0,  y:12.5, label:'侍从',   sz:13},
          {x:9.0,  y:10.8, label:'荣华',   sz:15},
        ]},
        { name:'内心挣扎', color:'#9878f8', stars:[
          {x:10.0, y:11.0, label:'仕途压力', sz:16},
          {x:12.0, y:12.5, label:'科举',   sz:14},
          {x:8.5,  y:9.5,  label:'父命',   sz:15},
          {x:11.5, y:10.0, label:'逃避',   sz:17},
        ]},
        { name:'玄幻根源', color:'#78e858', stars:[
          {x:3.5,  y:7.5,  label:'通灵宝玉', sz:16},
          {x:6.0,  y:8.0,  label:'前世因缘', sz:14},
          {x:2.0,  y:9.0,  label:'神瑛侍者', sz:12},
          {x:5.0,  y:6.5,  label:'赤霞宫',  sz:11},
        ]},
        { name:'梦想', color:'#f88040', stars:[
          {x:7.0,  y:23.0, label:'自由',   sz:18},
          {x:10.0, y:24.0, label:'与黛玉白首', sz:18},
          {x:4.5,  y:24.5, label:'远离俗世', sz:16},
        ]},
        { name:'危机前兆', color:'#ffa060', stars:[
          {x:4.5,  y:5.5,  label:'家族暗流', sz:16},
          {x:7.0,  y:6.0,  label:'经济拮据', sz:15},
          {x:2.5,  y:6.5,  label:'政治风险', sz:14},
          {x:6.5,  y:4.5,  label:'长辈压力', sz:16},
        ]},
      ],
      surf: [
        { x:8.0,  y:23.0, label:'宝黛共读',  color:'#ff78a8', rGlow:2.6 },
        { x:3.5,  y:21.0, label:'诗社雅集',  color:'#e8a0ff', rGlow:2.1 },
        { x:12.5, y:22.0, label:'家宴繁华',  color:'#35d8c0', rGlow:2.0 },
        { x:5.5,  y:19.5, label:'黛玉葬花',  color:'#ff78a8', rGlow:1.9 },
        { x:11.0, y:20.0, label:'宝钗扑蝶',  color:'#ffc840', rGlow:1.8 },
      ],
    },

    // ── Chapter 3: 危机 (第80-100回) ──────────────────────────────────
    {
      chapter: 80,
      title: '家道中落',
      subtitle: '第80–100回',
      nebs: [
        { seed:201, cx:4.0,  cy:6.0,  sc:2.0, cOuter:'#130218', cMid:'#601288', cCore:'#cc58ff', aMax:0.32 },
        { seed:202, cx:12.0, cy:7.0,  sc:1.5, cOuter:'#200802', cMid:'#903818', cCore:'#ff8840', aMax:0.18 },
        { seed:203, cx:8.0,  cy:14.0, sc:2.0, cOuter:'#021508', cMid:'#0a5030', cCore:'#38d090', aMax:0.36 },
        { seed:204, cx:2.5,  cy:15.0, sc:1.8, cOuter:'#180a00', cMid:'#703808', cCore:'#ffb838', aMax:0.30 },
        { seed:205, cx:13.5, cy:14.5, sc:1.4, cOuter:'#020a18', cMid:'#084068', cCore:'#2898e8', aMax:0.14 },
      ],
      consts: [
        { name:'诗词才情', color:'#e8a0ff', stars:[
          {x:2.5,  y:17.5, label:'吟诗',   sz:16},
          {x:4.5,  y:18.5, label:'填词',   sz:14},
          {x:3.0,  y:16.0, label:'读书',   sz:12},
          {x:6.0,  y:17.0, label:'博学',   sz:12},
          {x:1.8,  y:19.0, label:'才气',   sz:14},
        ]},
        { name:'情感世界', color:'#ff78a8', stars:[
          {x:7.0,  y:16.0, label:'黛玉',   sz:20},
          {x:9.0,  y:17.5, label:'宝钗',   sz:16},
          {x:5.5,  y:15.0, label:'众姐妹', sz:13},
          {x:10.5, y:15.5, label:'情义',   sz:12},
          {x:8.0,  y:14.5, label:'别离之痛', sz:16},
        ]},
        { name:'大观园残影', color:'#35d8c0', stars:[
          {x:12.0, y:17.0, label:'往昔繁华', sz:14},
          {x:13.5, y:18.5, label:'人去楼空', sz:12},
          {x:11.0, y:19.0, label:'凋零',   sz:12},
          {x:14.0, y:16.5, label:'追忆',   sz:13},
          {x:12.5, y:15.5, label:'消逝',   sz:15},
        ]},
        { name:'家族危机', color:'#ffc840', stars:[
          {x:5.0,  y:10.5, label:'被抄家',  sz:18},
          {x:7.5,  y:11.5, label:'入狱',   sz:16},
          {x:4.0,  y:12.5, label:'败落',   sz:17},
          {x:9.0,  y:10.8, label:'流离失所', sz:15},
        ]},
        { name:'内心挣扎', color:'#9878f8', stars:[
          {x:10.0, y:11.0, label:'失去一切', sz:20},
          {x:12.0, y:12.5, label:'质疑命运', sz:18},
          {x:8.5,  y:9.5,  label:'麻木',   sz:16},
          {x:11.5, y:10.0, label:'求道之心', sz:17},
        ]},
        { name:'玄幻根源', color:'#78e858', stars:[
          {x:3.5,  y:7.5,  label:'通灵失灵', sz:14},
          {x:6.0,  y:8.0,  label:'前世记忆', sz:16},
          {x:2.0,  y:9.0,  label:'虚幻本质', sz:15},
          {x:5.0,  y:6.5,  label:'色即是空', sz:17},
        ]},
        { name:'深层悟道', color:'#f88040', stars:[
          {x:7.0,  y:23.0, label:'放下',   sz:18},
          {x:10.0, y:24.0, label:'空',     sz:20},
          {x:4.5,  y:24.5, label:'解脱之路', sz:17},
        ]},
        { name:'根基', color:'#ffa060', stars:[
          {x:4.5,  y:5.5,  label:'家族瓦解', sz:14},
          {x:7.0,  y:6.0,  label:'失去庇护', sz:13},
          {x:2.5,  y:6.5,  label:'孤立无援', sz:15},
          {x:6.5,  y:4.5,  label:'根基动摇', sz:16},
        ]},
      ],
      surf: [
        { x:8.0,  y:23.0, label:'黛玉离世',  color:'#ff78a8', rGlow:2.5 },
        { x:3.5,  y:21.0, label:'家族被抄',  color:'#ffc840', rGlow:2.2 },
        { x:12.5, y:22.0, label:'宝钗成婚',  color:'#aaaaff', rGlow:2.0 },
        { x:5.5,  y:19.5, label:'众人离散',  color:'#9878f8', rGlow:1.8 },
        { x:11.0, y:20.0, label:'癫狂悲痛',  color:'#ff8850', rGlow:1.9 },
      ],
    },

    // ── Chapter 4: 归空 (第110-120回) ──────────────────────────────────
    {
      chapter: 120,
      title: '归空顿悟',
      subtitle: '第110–120回',
      nebs: [
        { seed:201, cx:4.0,  cy:6.0,  sc:1.5, cOuter:'#130218', cMid:'#601288', cCore:'#cc58ff', aMax:0.18 },
        { seed:202, cx:12.0, cy:7.0,  sc:1.0, cOuter:'#200802', cMid:'#903818', cCore:'#ff8840', aMax:0.10 },
        { seed:203, cx:8.0,  cy:14.0, sc:2.2, cOuter:'#021508', cMid:'#0a5030', cCore:'#38d090', aMax:0.42 },
        { seed:204, cx:2.5,  cy:15.0, sc:2.0, cOuter:'#180a00', cMid:'#703808', cCore:'#ffb838', aMax:0.40 },
        { seed:205, cx:13.5, cy:14.5, sc:1.0, cOuter:'#020a18', cMid:'#084068', cCore:'#2898e8', aMax:0.08 },
      ],
      consts: [
        { name:'禅悟境界', color:'#78e858', stars:[
          {x:3.5,  y:17.5, label:'色空',   sz:22},
          {x:5.5,  y:18.5, label:'无我',   sz:20},
          {x:2.5,  y:16.0, label:'虚幻',   sz:18},
          {x:7.0,  y:17.0, label:'解脱',   sz:16},
          {x:1.5,  y:19.0, label:'超然',   sz:20},
        ]},
        { name:'情感余韵', color:'#ff78a8', stars:[
          {x:7.0,  y:16.0, label:'黛玉记忆', sz:16},
          {x:9.0,  y:17.5, label:'情之执念', sz:13},
          {x:8.0,  y:14.5, label:'放下',   sz:18},
          {x:10.5, y:15.5, label:'慈悲',   sz:16},
        ]},
        { name:'空', color:'#aaaaff', stars:[
          {x:12.0, y:17.0, label:'万境归空', sz:20},
          {x:13.5, y:18.5, label:'无常',   sz:18},
          {x:11.0, y:19.0, label:'幻灭',   sz:16},
          {x:12.5, y:15.5, label:'出尘',   sz:20},
        ]},
        { name:'世俗残影', color:'#ffc840', stars:[
          {x:5.0,  y:10.5, label:'功名',   sz:12},
          {x:7.5,  y:11.5, label:'富贵',   sz:11},
          {x:4.0,  y:12.5, label:'世俗',   sz:10},
        ]},
        { name:'归途', color:'#9878f8', stars:[
          {x:10.0, y:11.0, label:'出家',   sz:22},
          {x:12.0, y:12.5, label:'回归太虚', sz:18},
          {x:8.5,  y:9.5,  label:'了悟',   sz:20},
          {x:11.5, y:10.0, label:'最终自由', sz:18},
        ]},
        { name:'玄幻本源', color:'#e8a0ff', stars:[
          {x:3.5,  y:7.5,  label:'石归青埂', sz:20},
          {x:6.0,  y:8.0,  label:'神话圆满', sz:18},
          {x:2.0,  y:9.0,  label:'天命',   sz:16},
        ]},
        { name:'使命', color:'#f88040', stars:[
          {x:7.0,  y:23.0, label:'留下足迹', sz:18},
          {x:10.0, y:24.0, label:'警世之作', sz:20},
          {x:4.5,  y:24.5, label:'以情悟道', sz:22},
        ]},
        { name:'空无', color:'#ffa060', stars:[
          {x:4.5,  y:5.5,  label:'一切皆空', sz:18},
          {x:7.0,  y:6.0,  label:'回归本源', sz:16},
          {x:6.5,  y:4.5,  label:'无始无终', sz:14},
        ]},
      ],
      surf: [
        { x:8.0,  y:23.0, label:'悬崖撒手',  color:'#ffffff', rGlow:2.6 },
        { x:3.5,  y:21.0, label:'出家为僧',  color:'#aaaaff', rGlow:2.2 },
        { x:12.5, y:22.0, label:'太虚幻境',  color:'#78e858', rGlow:2.0 },
        { x:5.5,  y:19.5, label:'顿悟空性',  color:'#e8a0ff', rGlow:2.1 },
        { x:11.0, y:20.0, label:'石头记终',  color:'#ff8844', rGlow:1.9 },
      ],
    },

  ],
};
