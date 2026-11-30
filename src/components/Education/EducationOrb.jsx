import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import EducationStars from './EducationStars.jsx';

const defaultOrbitIcons = [
  { icon: <AutoStoriesRoundedIcon />, position: 'top' },
  { icon: <LightbulbRoundedIcon />, position: 'right' },
  { icon: <ScienceRoundedIcon />, position: 'bottom' },
  { icon: <SchoolRoundedIcon />, position: 'left' },
];

export default function EducationOrb({
  orbitIcons = defaultOrbitIcons,
  className = '',
  brainIcon = <PsychologyRoundedIcon />,
  label = 'Curiosity, learning, and knowledge',
  stars,
  starsClassName = '',
}) {
  return (
    <div className={`education-orb ${className}`.trim()} role="img" aria-label={label}>
      <EducationStars stars={stars} className={starsClassName} />
      <div className="education-orb-halo" />
      <div className="education-orbit education-orbit--outer" />
      <div className="education-orbit education-orbit--inner">
        {orbitIcons.map((item, index) => {
          const orbitItem = item?.icon ? item : { icon: item, position: `item-${index}` };
          return (
            <span
              className={`education-orbit-icon education-orbit-icon--${orbitItem.position}`}
              key={orbitItem.id ?? orbitItem.position ?? index}
            >
              {orbitItem.icon}
            </span>
          );
        })}
      </div>
      <div className="education-brain-bubble">
        <span className="education-brain-icon">{brainIcon}</span>
        <span className="education-brain-shine" />
      </div>
      <span className="education-orb-caption">STAY CURIOUS · KEEP LEARNING</span>
    </div>
  );
}
