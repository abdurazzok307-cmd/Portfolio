import {
  SiCss,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

export const skills = [
  { name: 'HTML', icon: SiHtml5, color: '#E34F26', note: 'Semantik tuzilma' },
  { name: 'CSS', icon: SiCss, color: '#2965F1', note: 'Moslashuvchan dizayn' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', note: 'ES6+ va DOM' },
  { name: 'React', icon: SiReact, color: '#61DAFB', note: 'Komponentli UI' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E', note: 'Server tomoni' },
  { name: 'Express', icon: SiExpress, color: null, note: 'Tez va yengil API' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', note: 'NoSQL baza' },
  { name: 'Git', icon: SiGit, color: '#F05032', note: 'Versiya nazorati' },
  { name: 'REST API', icon: TbApi, color: '#22D3EE', note: 'Integratsiya' },
];
