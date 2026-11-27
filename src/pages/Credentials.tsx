import { HudPanel } from '../components/HudPanel';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { SkillGroup } from '../components/SkillGroup';
import { Timeline } from '../components/Timeline';
import { skillGroups } from '../data/skills';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useI18n } from '../hooks/useI18n';

export default function Credentials() {
  const { t } = useI18n();
  const c = t.credentials;
  useDocumentTitle(c.pageTitle);
  return (
    <>
      <Section
        id="credentials"
        level={1}
        eyebrow={t.nav.credentials}
        title={c.pageTitle}
        lead={c.pageLead}
      >
        <div className="grid grid-2">
          <Reveal>
            <HudPanel as="section" title={c.experienceTitle.toUpperCase()}>
              <h2 className="visually-hidden">{c.experienceTitle}</h2>
              <Timeline items={c.timeline} label={c.experienceTitle} activeIndex={2} />
            </HudPanel>
          </Reveal>
          <div className="stack">
            <Reveal delay={80}>
              <HudPanel as="section" title={c.educationTitle.toUpperCase()}>
                <h2 className="visually-hidden">{c.educationTitle}</h2>
                <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {c.education.map((e) => (
                    <li key={e.degree}>
                      <strong>{e.degree}</strong>
                      <br />
                      <span className="mono-label">{e.school}</span>
                    </li>
                  ))}
                </ul>
              </HudPanel>
            </Reveal>
            <Reveal delay={160}>
              <HudPanel as="section" title={c.languagesTitle.toUpperCase()}>
                <h2 className="visually-hidden">{c.languagesTitle}</h2>
                <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {c.languages.map((l) => (
                    <li
                      key={l.name}
                      style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}
                    >
                      <span>{l.name}</span>
                      <span className="mono-label">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </HudPanel>
            </Reveal>
          </div>
        </div>
      </Section>
      <Section id="skills" title={c.skillsTitle} lead={c.skillsLead}>
        <div className="grid">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 80}>
              <SkillGroup
                title={c.groups[g.id]}
                skills={g.skills.map((s) => ({
                  ...s,
                  name: c.skills[s.id as keyof typeof c.skills],
                }))}
                levels={c.levels}
                scaleLabel={c.scale}
              />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
