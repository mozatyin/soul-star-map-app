// src/data/soulData.ts
import { NebulaData, ConstellationGroup, SurfaceStar } from './types';

export const NEBS: NebulaData[] = [
  { seed:101, cx:3.5,  cy:7.5,  sc:2.0, cOuter:'#200802', cMid:'#903818', cCore:'#ff8840', aMax:0.32 },
  { seed:102, cx:8.5,  cy:5.5,  sc:2.2, cOuter:'#130218', cMid:'#601288', cCore:'#cc58ff', aMax:0.32 },
  { seed:103, cx:13.2, cy:8.0,  sc:1.9, cOuter:'#021508', cMid:'#0a5030', cCore:'#38d090', aMax:0.29 },
  { seed:104, cx:2.8,  cy:14.5, sc:1.8, cOuter:'#180a00', cMid:'#703808', cCore:'#ffb838', aMax:0.29 },
  { seed:105, cx:13.5, cy:14.0, sc:1.8, cOuter:'#020a18', cMid:'#084068', cCore:'#2898e8', aMax:0.29 },
];

export const CONSTS: ConstellationGroup[] = [
  { name:'创意宇宙', color:'#35d8c0', stars:[
    {x:2.2, y:16.2, label:'写作',  sz:22},
    {x:4.0, y:17.2, label:'音乐',  sz:17},
    {x:1.5, y:17.8, label:'摄影',  sz:15},
    {x:5.5, y:16.5, label:'审美',  sz:14},
    {x:3.5, y:15.0, label:'艺术',  sz:13},
    {x:5.0, y:14.5, label:'设计',  sz:12},
  ]},
  { name:'成长星群', color:'#ffc840', stars:[
    {x:7.8, y:17.0, label:'学习成长', sz:20},
    {x:9.5, y:18.2, label:'职业发展', sz:17},
    {x:7.0, y:18.5, label:'金融自由', sz:14},
    {x:10.5,y:16.5, label:'创业梦想', sz:16},
    {x:9.0, y:15.5, label:'技能提升', sz:13},
  ]},
  { name:'身心星座', color:'#78e858', stars:[
    {x:12.8,y:16.8, label:'冥想',    sz:18},
    {x:14.5,y:18.0, label:'健身',    sz:15},
    {x:12.0,y:18.2, label:'心理健康', sz:14},
    {x:14.2,y:15.8, label:'与自然',  sz:13},
    {x:13.5,y:14.5, label:'睡眠质量', sz:12},
  ]},
  { name:'关系星座', color:'#ff78a8', stars:[
    {x:2.8, y:11.5, label:'友情',    sz:18},
    {x:5.0, y:12.8, label:'家庭',    sz:20},
    {x:3.5, y:13.8, label:'社会贡献', sz:14},
    {x:6.5, y:11.2, label:'爱与归属', sz:15},
    {x:4.5, y:10.2, label:'亲密关系', sz:13},
    {x:1.8, y:12.8, label:'社群连接', sz:12},
  ]},
  { name:'探索星座', color:'#9878f8', stars:[
    {x:10.5,y:12.0, label:'旅行',    sz:18},
    {x:12.5,y:13.2, label:'精神探索', sz:16},
    {x:11.2,y:10.8, label:'创新实验', sz:14},
    {x:13.5,y:11.8, label:'内在对话', sz:13},
    {x:14.5,y:13.5, label:'哲学思考', sz:12},
    {x:10.0,y:14.2, label:'文化体验', sz:12},
  ]},
  { name:'根基星座', color:'#f88040', stars:[
    {x:6.2, y:9.5,  label:'独立自主', sz:17},
    {x:8.5, y:10.8, label:'深度思考', sz:15},
    {x:7.2, y:12.2, label:'真实表达', sz:14},
    {x:9.8, y:10.2, label:'人生意义', sz:16},
    {x:8.0, y:8.5,  label:'文化认同', sz:13},
    {x:10.5,y:9.0,  label:'价值驱动', sz:12},
  ]},
  { name:'梦想星座', color:'#e8a0ff', stars:[
    {x:6.0, y:21.8, label:'写一本书', sz:16},
    {x:10.5,y:22.0, label:'环球旅行', sz:15},
    {x:4.5, y:22.8, label:'创办公司', sz:14},
    {x:12.0,y:23.5, label:'找到使命', sz:15},
    {x:7.5, y:25.0, label:'留下遗产', sz:13},
  ]},
  { name:'本能星座', color:'#ffa060', stars:[
    {x:3.8, y:6.8,  label:'安全需求', sz:16},
    {x:5.8, y:7.5,  label:'自我保护', sz:14},
    {x:2.2, y:8.8,  label:'情感依附', sz:13},
    {x:7.5, y:6.5,  label:'认可欲望', sz:15},
    {x:5.5, y:5.2,  label:'归属本能', sz:12},
  ]},
];

export const SURF: SurfaceStar[] = [
  { x:8.0,  y:23.5, label:'职业转型', color:'#ffffff', rGlow:2.6 },
  { x:3.0,  y:21.5, label:'新关系',   color:'#ffd070', rGlow:2.1 },
  { x:13.2, y:22.0, label:'搬家计划', color:'#80c8ff', rGlow:2.0 },
  { x:5.5,  y:20.0, label:'健康习惯', color:'#ff8850', rGlow:1.8 },
  { x:11.0, y:20.5, label:'创意项目', color:'#40e0a0', rGlow:1.8 },
];
