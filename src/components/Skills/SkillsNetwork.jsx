import { useCallback, useEffect, useRef, useState } from 'react';
import SkillGroupCard from './SkillGroupCard.jsx';

function getEdgePoint(rect, targetX, targetY, isEllipse = false) {
  const centerX = (rect.left + rect.right) / 2;
  const centerY = (rect.top + rect.bottom) / 2;
  const deltaX = targetX - centerX;
  const deltaY = targetY - centerY;
  if (deltaX === 0 && deltaY === 0) return { x: centerX, y: centerY };

  if (isEllipse) {
    const scale = 1 / Math.sqrt(
      (deltaX / (rect.width / 2)) ** 2 + (deltaY / (rect.height / 2)) ** 2,
    );
    return {
      x: centerX + deltaX * scale,
      y: centerY + deltaY * scale,
    };
  }

  const scale = Math.min(
    deltaX === 0 ? Infinity : rect.width / 2 / Math.abs(deltaX),
    deltaY === 0 ? Infinity : rect.height / 2 / Math.abs(deltaY),
  );

  return {
    x: centerX + deltaX * scale,
    y: centerY + deltaY * scale,
  };
}

function createConnectorPath(networkRect, coreRect, cardRect, viewBox) {
  const coreCenterX = (coreRect.left + coreRect.right) / 2;
  const coreCenterY = (coreRect.top + coreRect.bottom) / 2;
  const cardCenterX = (cardRect.left + cardRect.right) / 2;
  const cardCenterY = (cardRect.top + cardRect.bottom) / 2;
  const start = getEdgePoint(coreRect, cardCenterX, cardCenterY, true);
  const end = getEdgePoint(cardRect, coreCenterX, coreCenterY);
  const scaleX = viewBox.width / networkRect.width;
  const scaleY = viewBox.height / networkRect.height;
  const startX = (start.x - networkRect.left) * scaleX + viewBox.x;
  const startY = (start.y - networkRect.top) * scaleY + viewBox.y;
  const endX = (end.x - networkRect.left) * scaleX + viewBox.x;
  const endY = (end.y - networkRect.top) * scaleY + viewBox.y;
  const controlOffset = (endX - startX) * 0.4;

  return `M ${startX} ${startY} C ${startX + controlOffset} ${startY}, ${endX - controlOffset} ${endY}, ${endX} ${endY}`;
}

export default function SkillsNetwork({
  groups = [],
  connectorPaths = [],
  connectorsFollowCards = true,
  children,
  className = '',
  connectorClassName = '',
  connectorViewBox = '0 0 1000 680',
  connectorPreserveAspectRatio = 'none',
}) {
  const networkRef = useRef(null);
  const animationFrameRef = useRef(null);
  const [measuredPaths, setMeasuredPaths] = useState([]);

  const updateConnectorGeometry = useCallback(() => {
    const network = networkRef.current;
    const core = network?.querySelector('.skills-emblem');
    const cards = network?.querySelectorAll('.skill-group-card');
    if (!network || !core || !cards) return;

    const networkRect = network.getBoundingClientRect();
    const coreRect = core.getBoundingClientRect();
    const viewBoxValues = connectorViewBox.trim().split(/[\s,]+/).map(Number);
    const viewBox = {
      x: viewBoxValues[0] || 0,
      y: viewBoxValues[1] || 0,
      width: viewBoxValues[2] || 1000,
      height: viewBoxValues[3] || 680,
    };
    setMeasuredPaths(
      Array.from(cards, (card) => createConnectorPath(
        networkRect,
        coreRect,
        card.getBoundingClientRect(),
        viewBox,
      )),
    );
  }, [connectorViewBox]);

  const scheduleConnectorUpdate = useCallback(() => {
    if (!connectorsFollowCards) return;

    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = requestAnimationFrame(updateConnectorGeometry);
  }, [connectorsFollowCards, updateConnectorGeometry]);

  useEffect(() => {
    if (!connectorsFollowCards || !networkRef.current) return undefined;

    const network = networkRef.current;
    const observer = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(scheduleConnectorUpdate);
    observer?.observe(network);
    network.querySelectorAll('.skills-emblem, .skill-group-card').forEach((element) => {
      observer?.observe(element);
    });
    window.addEventListener('resize', scheduleConnectorUpdate);
    scheduleConnectorUpdate();

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', scheduleConnectorUpdate);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [connectorsFollowCards, groups.length, scheduleConnectorUpdate]);

  return (
    <div ref={networkRef} className={`skills-network section-reveal-list ${className}`.trim()}>
      {connectorPaths.length > 0 && (
        <svg
          className={`skills-connectors ${connectorClassName}`.trim()}
          viewBox={connectorViewBox}
          preserveAspectRatio={connectorPreserveAspectRatio}
          aria-hidden="true"
        >
          {connectorPaths.map((connector, index) => {
            const connectorProps = typeof connector === 'string' ? {} : connector;
            const path = connectorsFollowCards
              ? measuredPaths[index]
              : typeof connector === 'string' ? connector : connector.d;
            if (!path) return null;

            return (
              <path
                key={connectorProps.id ?? connectorProps.d ?? index}
                {...connectorProps}
                d={path}
              />
            );
          })}
        </svg>
      )}
      {groups.map((group, index) => (
        <SkillGroupCard
          key={group.id ?? group.title ?? index}
          {...group}
          position={group.position ?? ['top-left', 'top-right', 'bottom-left', 'bottom-right'][index]}
          onChange={(event, expanded) => {
            group.onChange?.(event, expanded);
            scheduleConnectorUpdate();
          }}
          onPositionChange={(position) => {
            group.onPositionChange?.(position);
            scheduleConnectorUpdate();
          }}
        />
      ))}
      {children}
    </div>
  );
}
