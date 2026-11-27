/** Skill proficiency (1 Learning … 5 Expert). Names live in i18n credentials.skills. */
export interface SkillGroupDatum {
  id: 'strategy' | 'troubleshooting' | 'analytics' | 'engineering' | 'ai' | 'leadership';
  skills: { id: string; level: 1 | 2 | 3 | 4 | 5 }[];
}

export const skillGroups: SkillGroupDatum[] = [
  {
    id: 'strategy',
    skills: [
      { id: 'systems-architecture', level: 5 },
      { id: 'solution-strategy', level: 4 },
    ],
  },
  {
    id: 'troubleshooting',
    skills: [
      { id: 'root-cause', level: 5 },
      { id: 'simplification', level: 5 },
    ],
  },
  {
    id: 'analytics',
    skills: [
      { id: 'sql', level: 5 },
      { id: 'reporting', level: 5 },
      { id: 'dashboards', level: 4 },
    ],
  },
  {
    id: 'engineering',
    skills: [
      { id: 'javascript', level: 5 },
      { id: 'html', level: 5 },
      { id: 'css', level: 4 },
      { id: 'java', level: 3 },
      { id: 'csharp', level: 3 },
      { id: 'python', level: 2 },
    ],
  },
  {
    id: 'ai',
    skills: [
      { id: 'master-prompts', level: 4 },
      { id: 'ai-workflows', level: 4 },
    ],
  },
  {
    id: 'leadership',
    skills: [
      { id: 'exec-alignment', level: 5 },
      { id: 'team-leadership', level: 4 },
    ],
  },
];
