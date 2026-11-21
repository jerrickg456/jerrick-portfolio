import {
  SiAndroid,
  SiApachespark,
  SiBitcoin,
  SiC,
  SiClaude,
  SiCss,
  SiDart,
  SiEthereum,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiFlutter,
  SiGithub,
  SiHtml5,
  SiHuggingface,
  SiIpfs,
  SiJavascript,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiSolidity,
  SiStreamlit,
  SiSupabase,
  SiTypescript,
  SiYolo,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  TbAtom,
  TbBolt,
  TbBrain,
  TbChartLine,
  TbCode,
  TbMicrophone,
  TbRobot,
  TbRoute,
  TbWaveSine,
  TbBrandVscode,
  TbCube,
  TbTestPipe,
  TbScan,
  TbUsersGroup,
  TbClock,
  TbBulb,
  TbFlag,
  TbRocket,
  TbMountain,
} from 'react-icons/tb';

// key = lower-cased tech name. [Icon, brand colour]
const MAP = {
  python: [SiPython, '#3776AB'],
  java: [FaJava, '#F89820'],
  typescript: [SiTypescript, '#3178C6'],
  javascript: [SiJavascript, '#F7DF1E'],
  kotlin: [SiKotlin, '#7F52FF'],
  dart: [SiDart, '#0175C2'],
  c: [SiC, '#A8B9CC'],
  html: [SiHtml5, '#E34F26'],
  'html/css': [SiHtml5, '#E34F26'],
  css: [SiCss, '#663399'],
  react: [SiReact, '#61DAFB'],
  'react.js': [SiReact, '#61DAFB'],
  'next.js': [SiNextdotjs, '#ffffff'],
  'node.js': [SiNodedotjs, '#5FA04E'],
  'node/express': [SiNodedotjs, '#5FA04E'],
  express: [SiExpress, '#ffffff'],
  fastapi: [SiFastapi, '#009688'],
  flask: [SiFlask, '#ffffff'],
  flutter: [SiFlutter, '#02569B'],
  streamlit: [SiStreamlit, '#FF4B4B'],
  pytorch: [SiPytorch, '#EE4C2C'],
  'scikit-learn': [SiScikitlearn, '#F7931E'],
  pandas: [SiPandas, '#B7A9F7'],
  numpy: [SiNumpy, '#4DABCF'],
  prophet: [TbChartLine, '#1877F2'],
  yolov8: [SiYolo, '#00FFFF'],
  'ml': [TbBrain, '#f472b6'],
  'machine learning': [TbBrain, '#f472b6'],
  llms: [TbRobot, '#a78bfa'],
  'llms & agents': [TbRobot, '#a78bfa'],
  'ai agents': [TbRobot, '#a78bfa'],
  genai: [TbBrain, '#f472b6'],
  'diffusion/gans': [TbCube, '#c084fc'],
  diffusion: [TbCube, '#c084fc'],
  gan: [TbCube, '#c084fc'],
  'llm evals': [TbTestPipe, '#38bdf8'],
  claude: [SiClaude, '#D97757'],
  'groq ai': [TbBolt, '#F55036'],
  groq: [TbBolt, '#F55036'],
  pennylane: [TbAtom, '#22d3ee'],
  'pennylane (qml)': [TbAtom, '#22d3ee'],
  'quantum ml': [TbAtom, '#22d3ee'],
  'u-net': [TbScan, '#fbbf24'],
  'computer vision': [SiOpencv, '#5C3EE8'],
  ocr: [TbScan, '#34d399'],
  'resnet-34': [SiPytorch, '#EE4C2C'],
  'kokoro-82m': [SiHuggingface, '#FFD21E'],
  tts: [TbWaveSine, '#f87171'],
  'voice ai': [TbMicrophone, '#4ade80'],
  vapi: [TbMicrophone, '#5dfeca'],
  nlp: [TbBrain, '#4ade80'],
  multilingual: [TbBrain, '#4ade80'],
  dsp: [TbWaveSine, '#00e5ff'],
  fsk: [TbWaveSine, '#00e5ff'],
  android: [SiAndroid, '#3DDC84'],
  n8n: [TbRoute, '#EA4B71'],
  aws: [FaAws, '#FF9900'],
  'aws (lambda, s3, athena)': [FaAws, '#FF9900'],
  spark: [SiApachespark, '#E25A1C'],
  mongodb: [SiMongodb, '#47A248'],
  mysql: [SiMysql, '#4479A1'],
  postgres: [SiPostgresql, '#4169E1'],
  supabase: [SiSupabase, '#3FCF8E'],
  'git & github': [SiGithub, '#ffffff'],
  github: [SiGithub, '#ffffff'],
  'vs code': [TbBrandVscode, '#007ACC'],
  antigravity: [TbRocket, '#a78bfa'],
  blockchain: [SiEthereum, '#8C8CF7'],
  'smart contracts': [SiSolidity, '#9ca3af'],
  solidity: [SiSolidity, '#9ca3af'],
  avalanche: [TbMountain, '#E84142'],
  'web3.js': [SiEthereum, '#F16822'],
  metamask: [SiEthereum, '#F6851B'],
  crypto: [SiBitcoin, '#F7931A'],
  ocpp: [TbBolt, '#22d3ee'],
  pinata: [SiIpfs, '#65C2CB'],
  'data analysis': [TbChartLine, '#94a3b8'],
  leadership: [TbFlag, '#fbbf24'],
  teamwork: [TbUsersGroup, '#34d399'],
  'time management': [TbClock, '#38bdf8'],
  'problem solving': [TbBulb, '#f472b6'],
};

function techMeta(name) {
  return MAP[String(name).toLowerCase()] || [TbCode, '#94a3b8'];
}

export function TechIcon({ name, size = 16 }) {
  const [Icon, color] = techMeta(name);
  return <Icon size={size} color={color} aria-hidden="true" />;
}

/** A pill with the technology's logo + name */
export function TechChip({ name, className = 'tchip' }) {
  return (
    <span className={className}>
      <TechIcon name={name} />
      {name}
    </span>
  );
}

/** Large tile: logo + name, glowing in the brand colour on hover */
export function TechTile({ name, delay = 0 }) {
  const [Icon, color] = techMeta(name);
  return (
    <div className="ttile" style={{ '--c': color, animationDelay: `${delay}s` }}>
      <span className="ttile__ico">
        <Icon size={30} color={color} aria-hidden="true" />
      </span>
      <span className="ttile__name">{name}</span>
    </div>
  );
}
