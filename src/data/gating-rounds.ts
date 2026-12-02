// Per-round record of the complete MUSE run on APPWorld with Qwen3.5-9B.
// Evidence, diagnoses and component selection follow the paper's Figure 12
// (metacognitive gating case study). Rollouts and candidate success rates
// come from experiment-charts.json (rollouts / performance series).
import charts from './experiment-charts.json';

export const gatingComponents = [
  { id: 'experience', icon: 'Experience.svg', name: 'Experiences', kind: 'Symbolic asset', color: '#3f7fc4', role: 'Know-how from past tasks' },
  { id: 'principle', icon: 'Principle.svg', name: 'Principles', kind: 'Symbolic asset', color: '#7a68c9', role: 'General rules distilled from experiences' },
  { id: 'tool', icon: 'Tool.svg', name: 'Tools', kind: 'Symbolic asset', color: '#2f9a68', role: 'Reusable functions for repeated procedures' },
  { id: 'weights', icon: 'ModelWeight.svg', name: 'Model weights', kind: 'Parametric core', color: '#d9772a', role: 'The executor model itself' },
] as const;

export type GatingComponentId = (typeof gatingComponents)[number]['id'];

type Round = {
  evidence: string[];
  diagnosis: Partial<Record<GatingComponentId, string>>;
};

const rounds: Round[] = [
  {
    evidence: ['Duplicate notes: HTTP 409', 'Repeated note retrieval', 'Undefined token variables'],
    diagnosis: { experience: 'Conflict recovery', tool: 'Reusable note retrieval', weights: 'Reliable token initialization' },
  },
  {
    evidence: ['Credential and format errors', 'Pagination before aggregation', 'Omitted playback actions'],
    diagnosis: { experience: 'API conventions', principle: 'Generalize pagination guidance', weights: 'Action completion' },
  },
  {
    evidence: ['Successful pagination across tasks', 'Variable and credential errors'],
    diagnosis: { experience: 'Consolidate pagination guidance', weights: 'Variable and credential handling' },
  },
  {
    evidence: ['Duplicate title conflicts', 'Repeated pagination loops', 'Inconsistent variable correction'],
    diagnosis: { experience: 'Conflict recovery', tool: 'Pagination encapsulation', weights: 'Consistent correction' },
  },
  {
    evidence: ['Lookup resolves identity errors', 'Actions precede identity checks'],
    diagnosis: { experience: 'Identity recovery', weights: 'Identity validation' },
  },
  {
    evidence: ['Pagination before filtering', 'Repeated retrieval loops', 'Omitted actions and schedule lookup'],
    diagnosis: { experience: 'Consolidate pagination guidance', tool: 'Retrieval encapsulation', weights: 'Action and constraint checking' },
  },
  {
    evidence: ['Directory passed as file', 'Missing tokens and unclosed calls'],
    diagnosis: { experience: 'Path validation', weights: 'Argument and syntax accuracy' },
  },
  {
    evidence: ['Shared pagination and aggregation', 'Recipe found, reply omitted'],
    diagnosis: { principle: 'Generalize aggregation guidance', weights: 'Required action completion' },
  },
];

const series = (group: 'rollouts' | 'performance', name: string) =>
  charts[group].find((item) => item.name === name)!.values;

// The figure lists each round's evidence in the same order as the diagnoses it led to
// (experiences, principles, tools, model weights), so the i-th trace pairs with the
// i-th selected component.
export const gatingRounds = rounds.map((round, index) => ({
  round: index + 1,
  ...round,
  routes: gatingComponents
    .filter((component) => component.id in round.diagnosis)
    .map((component, i) => ({ trace: round.evidence[i], to: component.id, fix: round.diagnosis[component.id]! })),
  rollouts: series('rollouts', 'Metacognitive')[index],
  alwaysOn: series('rollouts', 'Always-on')[index],
  success: series('performance', 'Metacognitive')[index],
}));

export const gatingTotals = {
  rollouts: gatingRounds.reduce((sum, round) => sum + round.rollouts, 0),
  alwaysOn: gatingRounds.reduce((sum, round) => sum + round.alwaysOn, 0),
  counts: Object.fromEntries(
    gatingComponents.map((component) => [
      component.id,
      gatingRounds.filter((round) => component.id in round.diagnosis).length,
    ]),
  ) as Record<GatingComponentId, number>,
};
