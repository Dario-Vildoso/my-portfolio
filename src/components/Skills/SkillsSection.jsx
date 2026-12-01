import { Container } from '@mui/material';
import goldenImage from '../../assets/images/Golden.jpeg';
import LanguageCard from './LanguageCard.jsx';
import LanguageAudioPlayer from './LanguageAudioPlayer.jsx';
import SkillsCore from './SkillsCore.jsx';
import SkillsNetwork from './SkillsNetwork.jsx';
import { defaultConnectorPaths, defaultLanguages, defaultSkillGroups } from './skillsData.jsx';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import CloudRoundedIcon from '@mui/icons-material/CloudRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import useSectionMount from '../../hooks/useSectionMount.js';
import useStaggeredCount from '../../hooks/useStaggeredCount.js';
import './skills.css';

export default function SkillsSection({
  id = 'habilidades',
  sectionIndex = '02 — SKILLS & TECHNOLOGIES',
  sectionIndexClassName = '',
  title = 'Technologies I use',
  highlight = 'to build.',
  headingClassName = '',
  titleClassName = '',
  highlightClassName = '',
  groups = defaultSkillGroups,
  connectorPaths = defaultConnectorPaths,
  connectorsFollowCards = true,
  connectorViewBox,
  connectorPreserveAspectRatio,
  image = goldenImage,
  imageAlt = 'Golden personal emblem',
  languageTitle = 'Language skills',
  languageSubtitle = 'Native Spanish · English (C1)',
  languageAudioSrc = '',
  languageAudioType = 'audio/mpeg',
  languageAudioTitle = 'Play a language sample',
  languages = defaultLanguages,
  languageButtonLabel = 'Listen',
  containerMaxWidth = 'lg',
  className = '',
  containerClassName = '',
  imageClassName = '',
  imageFrameClassName = '',
  languageCardClassName = '',
  languageSectionClassName = '',
  languageAudioPlayerClassName = '',
  languageAudioButtonClassName = '',
  networkClassName = '',
  connectorClassName = '',
  coreClassName = '',
  languageHeadingClassName = '',
  languageUnavailableMessage = 'Audio playback is not available in this browser.',
  floatingIcons,
  floatingIconCount = 12,
  floatingIconTrajectories,
  floatingIconsClassName = '',
}) {
  
  const decorativeIcons = floatingIcons ?? [
    <AutoAwesomeRoundedIcon key="sparkles" />,
    <RocketLaunchRoundedIcon key="rocket" />,
    <MemoryRoundedIcon key="memory" />,
    <BoltRoundedIcon key="bolt" />,
    <TerminalRoundedIcon key="terminal" />,
    <DataObjectRoundedIcon key="data" />,
    <CloudRoundedIcon key="cloud" />,
    <SecurityRoundedIcon key="security" />,
    <StorageRoundedIcon key="storage" />,
    <HubRoundedIcon key="hub" />,
  ];
  const {
    isMounted,
    reservedHeight,
    sectionRef,
    sectionStyle,
  } = useSectionMount({
    desktopHeight: 1200,
    mobileHeight: 1550,
  });
  const visibleSkillGroupCount = useStaggeredCount(groups.length, isMounted, 95);
  const visibleFloatingIconCount = useStaggeredCount(floatingIconCount, isMounted, 45);
  const contentIsRevealing = isMounted && (
    visibleSkillGroupCount < groups.length || visibleFloatingIconCount < floatingIconCount
  );
  const mountStyle = contentIsRevealing
    ? { minHeight: `${reservedHeight}px` }
    : sectionStyle;

  return (
    <section
      className={`skills-section section-pad ${className}`.trim()}
      id={id}
      ref={sectionRef}
      style={mountStyle}
    >
      {isMounted && <Container maxWidth={containerMaxWidth} className={`section-reveal ${containerClassName}`.trim()}>
        <div className={`skills-section-heading section-heading ${headingClassName}`.trim()}>
          <span className={`section-index ${sectionIndexClassName}`.trim()}>{sectionIndex}</span>
          <h2 className={titleClassName}>
            {title} <em className={highlightClassName}>{highlight}</em>
          </h2>
        </div>
        <SkillsNetwork
          groups={groups.slice(0, visibleSkillGroupCount)}
          connectorPaths={connectorPaths}
          connectorsFollowCards={connectorsFollowCards}
          className={networkClassName}
          connectorClassName={connectorClassName}
          connectorViewBox={connectorViewBox}
          connectorPreserveAspectRatio={connectorPreserveAspectRatio}
        >
          <SkillsCore
            image={image}
            imageAlt={imageAlt}
            imageClassName={imageClassName}
            frameClassName={imageFrameClassName}
            className={coreClassName}
            floatingIcons={decorativeIcons}
            floatingIconCount={visibleFloatingIconCount}
            floatingIconTrajectories={floatingIconTrajectories}
            floatingIconsClassName={floatingIconsClassName}
          />
        </SkillsNetwork>
        <section
          className={`skills-language-section section-reveal ${languageSectionClassName}`.trim()}
          aria-label={languageTitle}
        >
          <h3 className={`language-heading ${languageHeadingClassName}`.trim()}>{languageTitle}</h3>
          {languageSubtitle && <p className="language-subtitle">{languageSubtitle}</p>}
          <div className="skills-language-content section-reveal">
            <LanguageAudioPlayer
              src={languageAudioSrc}
              type={languageAudioType}
              title={languageAudioTitle}
              className={languageAudioPlayerClassName}
            />
            <LanguageCard
              languages={languages}
              buttonLabel={languageButtonLabel}
              audioButtonClassName={languageAudioButtonClassName}
              className={languageCardClassName}
              unavailableMessage={languageUnavailableMessage}
            />
          </div>
        </section>
      </Container>}
    </section>
  );
}
