import {buildDormSuite} from '../dorm/suite.mjs';
export const LIFE_SCENES=Object.freeze([
 ['LIFE-STUDENT','student','通用六人虚构生活样板（含干湿分间）'],
 ['LIFE-STUDENT-A','student-a','学生阳台A与卫浴 · 匿名游戏展项'],
 ['LIFE-STUDENT-B','student-b','学生阳台B与卫浴 · 匿名游戏展项'],
 ['LIFE-TEACHER','teacher','教师公寓与阳台 · 匿名游戏展项（无学生卫浴）']]);
export function buildLifeArt(T,h){const row=LIFE_SCENES.find(v=>v[1]===h.family);if(!row)throw Error('未知生活展项');const k=row[1],teach=k==='teacher',g=buildDormSuite(T,{variant:teach?'teacher':'student',width:teach?5.4:4.08,depth:teach?6.4:9.2,ceilingHeight:3.10,doorsOpen:true,washSuite:!teach,balcony:k==='student'?{verified:false,depth:1.36}:{verified:false,type:k}});if(!!g.features.sanitary===teach)throw Error('学生/教师卫浴范围异常');return{group:g.group,scope:'同源生活套间，阳台与卫浴按匿名游戏设计展示，非现实楼号/寝室平面。'}}
