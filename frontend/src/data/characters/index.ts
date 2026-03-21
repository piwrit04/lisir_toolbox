// 导入所有角色数据
import { berenica } from './berenica';
import { daphne } from './daphne';
import { fina } from './fina';
import { fushu } from './fushu';
import { hellfire } from './hellfire';
import { kezhou } from './kezhou';
import { ladynifle } from './ladynifle';
import { lisbell } from './lisbell';
import { lynn } from './lynn';
import { margie } from './margie';
import { outsider } from './outsider';
import { phantasio } from './phantasio';
import { phoxhunter } from './phoxhunter';
import { psyche } from './psyche';
import { randy } from './randy';
import { rebecca } from './rebecca';
import { rhythm } from './rhythm';
import { sibylle } from './sibylle';
import { tabethe } from './tabethe';
import { truffleandfilbert } from './truffleandfilbert';
import { yaleandoliver } from './yaleandoliver';
import { yuming } from './yuming';
import { zhiliu } from './zhiliu';
import type { Character } from '../types';

// 导出所有角色数据数组
export const allCharacters: Character[] = [
  berenica,
  daphne,
  fina,
  fushu,
  hellfire,
  kezhou,
  ladynifle,
  lisbell,
  lynn,
  margie,
  outsider,
  phantasio,
  phoxhunter,
  psyche,
  randy,
  rebecca,
  rhythm,
  sibylle,
  tabethe,
  truffleandfilbert,
  yaleandoliver,
  yuming,
  zhiliu,
];

// 导出角色数据 Map，便于按 ID 查询
export const characterDataMap: { [key: string]: Character } = {
  [berenica.id]: berenica,
  [daphne.id]: daphne,
  [fina.id]: fina,
  [fushu.id]: fushu,
  [hellfire.id]: hellfire,
  [kezhou.id]: kezhou,
  [ladynifle.id]: ladynifle,
  [lisbell.id]: lisbell,
  [lynn.id]: lynn,
  [margie.id]: margie,
  [outsider.id]: outsider,
  [phantasio.id]: phantasio,
  [phoxhunter.id]: phoxhunter,
  [psyche.id]: psyche,
  [randy.id]: randy,
  [rebecca.id]: rebecca,
  [rhythm.id]: rhythm,
  [sibylle.id]: sibylle,
  [tabethe.id]: tabethe,
  [truffleandfilbert.id]: truffleandfilbert,
  [yaleandoliver.id]: yaleandoliver,
  [yuming.id]: yuming,
  [zhiliu.id]: zhiliu,
};
