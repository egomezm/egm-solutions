import { HudPanel } from './HudPanel';
import { SkillMeter } from './SkillMeter';

export interface SkillGroupProps {
  title: string;
  skills: { id: string; name: string; level: 1 | 2 | 3 | 4 | 5 }[];
  /** Level labels indexed by level-1. */
  levels: string[];
  scaleLabel: string;
}

/** HUD panel grouping several SkillMeters under one capability. */
export function SkillGroup({ title, skills, levels, scaleLabel }: SkillGroupProps) {
  return (
    <HudPanel as="article">
      <h3>{title}</h3>
      {skills.map((s) => (
        <SkillMeter
          key={s.id}
          name={s.name}
          level={s.level}
          levelLabel={levels[s.level - 1]}
          scaleLabel={scaleLabel}
        />
      ))}
    </HudPanel>
  );
}
