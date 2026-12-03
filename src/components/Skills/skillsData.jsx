import CloudQueueRoundedIcon from '@mui/icons-material/CloudQueueRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import ApiRoundedIcon from '@mui/icons-material/ApiRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import JavascriptRoundedIcon from '@mui/icons-material/JavascriptRounded';
import SettingsEthernetRoundedIcon from '@mui/icons-material/SettingsEthernetRounded';
import SyncAltRoundedIcon from '@mui/icons-material/SyncAltRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import WebRoundedIcon from '@mui/icons-material/WebRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import presentationAudio from '../../assets/audio/Presentation.mp3';
import presentacionAudio from '../../assets/audio/Presentacion.mp3';

const createSkill = (label, Icon, color) => ({
  label,
  icon: <Icon />,
  color,
});

export const defaultSkillGroups = [
  {
    title: 'Frontend & UX/UI',
    icon: <WebRoundedIcon />,
    skills: [
      createSkill('JavaScript', JavascriptRoundedIcon, '#f7df1e'),
      createSkill('React.js', WebRoundedIcon, '#61dafb'),
      createSkill('Frontend development', CodeRoundedIcon, '#e9b64d'),
      createSkill('Visual interface design', WebRoundedIcon, '#dd89e8'),
    ],
    position: 'top-left',
  },
  {
    title: 'Backend & Web Services',
    icon: <TerminalRoundedIcon />,
    skills: [
      createSkill('Node.js', SettingsEthernetRoundedIcon, '#68a063'),
      createSkill('npm', JavascriptRoundedIcon, '#cb3837'),
      createSkill('Web application development', ApiRoundedIcon, '#e57373'),
      createSkill('Web services', HubRoundedIcon, '#f0c808'),
    ],
    position: 'top-right',
  },
  {
    title: 'Performance & Quality',
    icon: <BoltRoundedIcon />,
    skills: [
      createSkill('Performance optimization', BoltRoundedIcon, '#f0c808'),
      createSkill('Debugging', CodeRoundedIcon, '#61dafb'),
      createSkill('Software reliability', SecurityRoundedIcon, '#6db33f'),
      createSkill('Concurrent testing', SyncAltRoundedIcon, '#e57373'),
    ],
    position: 'bottom-left',
  },
  {
    title: 'Tools & Systems',
    icon: <CloudQueueRoundedIcon />,
    skills: [
      createSkill('Git / GitHub', AccountTreeRoundedIcon, '#f05032'),
      createSkill('Docker', Inventory2RoundedIcon, '#2496ed'),
      createSkill('GitLab', HubRoundedIcon, '#fc6d26'),
      createSkill('Systems analysis', TerminalRoundedIcon, '#e9b64d'),
    ],
    position: 'bottom-right',
  },
];

export const defaultLanguages = [
  { id: 'english', label: 'English', lang: 'en-US', level: 'C1', audioSrc: presentationAudio },
  { id: 'spanish', label: 'Spanish', lang: 'es-ES', level: 'Native', audioSrc: presentacionAudio },
];

export const defaultConnectorPaths = [
  'M 320 145 C 370 145, 365 240, 415 270',
  'M 680 145 C 630 145, 635 240, 585 270',
  'M 320 535 C 370 535, 365 440, 415 410',
  'M 680 535 C 630 535, 635 440, 585 410',
];
