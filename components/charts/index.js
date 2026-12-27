'use client';

import React from 'react';
import ScientificChart from '@/components/scientificChart';
import {
  KitscenesFig1Interactive,
  KitscenesScenarioDistChart,
  KitscenesRQ1MetricsChart,
  KitscenesRQ2GeneralizationChart,
  KitscenesRQ3CoherenceChart,
  KitscenesRQ4KinematicChart,
  KitscenesRQ5InterventionsChart,
} from '@/components/charts/kitscenesCharts';
import {
  ScobotsFig1Interactive,
  ScobotsArchDiagram,
  ScobotsRQ1PerformanceChart,
  ScobotsRQ2InspectionChart,
  ScobotsRQ3GuidanceChart,
  ScobotsRQ4NoiseChart,
  ScobotsRQ5RelationsChart,
} from '@/components/charts/scobotsCharts';
import {
  JaxatariFig1Showcase,
  JaxatariArchDiagram,
  JaxatariRQ1ParityChart,
  JaxatariRQ2ThroughputChart,
  JaxatariRQ3ModsChart,
  JaxatariNeurosymbolicChart,
} from '@/components/charts/jaxatariCharts';
import {
  NudgeFig1Interactive,
  NudgeArchDiagram,
  NudgeRQ1PerformanceChart,
  NudgeRQ2AdaptationChart,
  NudgeRQ3ExplainabilityChart,
  NudgeJaxQ2AdaptationChart,
  NudgeJaxQ3ExplainabilityChart,
  NudgeOriginalAppendix,
} from '@/components/charts/nudgeCharts';
import {
  BlendrlFig1Interactive,
  BlendrlArchDiagram,
  BlendrlQ1PerformanceChart,
  BlendrlQ2ExplanationsChart,
  BlendrlQ3RobustnessChart,
  BlendrlQ4InteractionChart,
  BlendrlOriginalAppendix,
} from '@/components/charts/blendrlCharts';
import { SharedNeurosymbolicBenchmarkCard } from '@/components/charts/NeurosymbolicBenchmarkTable';
import {
  RationalFig1Explorer,
  RationalQ1AtariChart,
  RationalQ2RainbowChart,
  RationalQ3OverestimationChart,
  RationalQ4EfficiencyChart,
} from '@/components/charts/rationalRlCharts';
import {
  MocFig1TypeErrors,
  MocArchDiagram,
  MocQ1DiscoveryChart,
  MocQ2AmiChart,
  MocQ3DownstreamChart,
  MocOriginalAppendix,
} from '@/components/charts/mocCharts';
import {
  RlvrFig1Anatomy,
  RlvrMethodDiagram,
  RlvrRQ1Dichotomy,
  RlvrRQ2Complexity,
  RlvrRQ3Compute,
  RlvrRQ4Training,
} from '@/components/charts/rlvrCharts';
import {
  SacxSchedulerChart,
  GraspSemanticExplorer,
} from '@/components/charts/roboticsPaperCharts';
import {
  OcatariDualPipelineChart,
  OcatariEvalChart,
} from '@/components/charts/ocatariCharts';
import {
  HackatariParadoxChart,
  HackatariHumanStudyChart,
  HackatariGapChart,
  HackatariMatrixChart,
  HackatariDiagnosticsChart,
} from '@/components/charts/hackatariCharts';
import {
  SmallVlaTaxonomyChart,
  SmallVlaPipelineExplorer,
  SmallVlaAttentionInspector,
  SmallVlaActionStepper,
  SmallVlaBridgePreview,
} from '@/components/charts/smallVlaCharts';
import {
  SmallVlaBenchFig1,
  SmallVlaBenchProtocol,
  SmallVlaBenchRq1Language,
  SmallVlaBenchRq2Robustness,
  SmallVlaBenchRq3Chunking,
  SmallVlaBenchRq4Transfer,
  SmallVlaBenchRq5Efficiency,
  SmallVlaBenchEfficiencyAppendix,
} from '@/components/charts/smallVlaBenchCharts';
import {
  VlaPrimerTokensChart,
  VlaPrimerWiringChart,
  SmallVlaWiringPlayground,
  VlaPrimerFlowChart,
} from '@/components/charts/smallVlaPrimerCharts';
import {
  NcPrimerProbeOverviewChart,
  NcPrimerResidualChart,
  NcPrimerArchitecturesChart,
  NcPrimerCalibrationChart,
  NcPrimerBlindspotsChart,
} from '@/components/charts/neuralChameleonsPrimerCharts';
import {
  CadHouseViewer,
  CadScultaViewer,
  CadFigureViewer,
  CadHouseSlider,
  CadScultaSlider,
  CadEyesSlider,
  CadPaintingPipeline,
} from '@/components/charts/cadAsterixCharts';

function SharedJax15ScobotsCard() {
  return <SharedNeurosymbolicBenchmarkCard currentPost="scobots" />;
}

/**
 * Interactive reproduction of Streufert & Driver's Theory (Optimal Incongruity)
 * coupled directly with Oudeyer & Kaplan's Intermediate Level of Novelty Motivation (ILNM),
 * with optional toggleable overlays for Predictive Novelty (NM) and Familiarity (FM).
 */
export function StreufertDriverChart() {
  const halfWidth = (sigma) => sigma * Math.sqrt(2 * Math.log(2));

  const affectFn = (x, { mu, sigma }) =>
    1.9 * Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)) - 0.95;

  return (
    <ScientificChart
      title="Streufert & Driver's Theory — Optimal Incongruity & ILNM"
      subtitle="Hover or drag across the curve to explore all four regions, adjust the optimal incongruity threshold Eᵣ*, or toggle NM / FM overlays."
      height={350}
      initialProbeX={0.34}
      xAxis={{
        label: 'Incongruity / Prediction Error (Eᵣ)',
        shortLabel: 'Incongruity Eᵣ',
        domain: [0, 1],
        ticks: [0, 0.25, 0.5, 0.75, 1],
      }}
      yAxis={{
        domain: [-1.05, 1.1],
        ticks: [-1, -0.5, 0, 0.5, 1],
        zeroLine: true,
        bidirectional: true,
        hideNumericTicks: true,
        posLabel: 'Positive',
        zeroLabel: 'Zero',
        negLabel: 'Negative',
      }}
      regions={({ mu, sigma }) => {
        const hw = halfWidth(sigma);
        const z1 = Math.max(0.02, mu - hw);
        const z2 = Math.min(0.98, mu + hw);
        return [
          {
            id: 'r1',
            x0: 0,
            x1: z1,
            label: 'Region 1',
            tone: 'negative',
            description: 'Too predictable / trivial — Negative affect (boredom).',
          },
          {
            id: 'r2',
            x0: z1,
            x1: mu,
            label: 'Region 2',
            tone: 'positive',
            description: 'Moderate rising incongruity — Positive affect climbing toward optimal curiosity.',
          },
          {
            id: 'r3',
            x0: mu,
            x1: z2,
            label: 'Region 3',
            tone: 'positive-alt',
            description: 'Beyond optimal novelty — Positive affect tapering as complexity grows.',
          },
          {
            id: 'r4',
            x0: z2,
            x1: 1,
            label: 'Region 4',
            tone: 'negative',
            description: 'Excessive incongruity / random noise — Negative affect (anxiety or unlearnable chaos).',
          },
        ];
      }}
      vLines={({ mu }) => [
        {
          x: mu,
          label: `Optimal Eᵣ* = ${mu.toFixed(2)}`,
          color: '#2563eb',
        },
      ]}
      curves={[
        {
          id: 'driver',
          label: "Streufert & Driver (Affect)",
          color: '#2563eb',
          strokeWidth: 2.75,
          area: true,
          fn: affectFn,
        },
        {
          id: 'ilnm',
          label: 'ILNM Reward',
          color: '#0d9488',
          strokeWidth: 2,
          dashed: true,
          defaultHidden: true,
          fn: (x, { mu, sigma }) => Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)),
        },
        {
          id: 'nm',
          label: 'Novelty (NM)',
          color: '#d97706',
          strokeWidth: 1.9,
          dashed: true,
          defaultHidden: true,
          fn: (x) => x,
        },
        {
          id: 'fm',
          label: 'Familiarity (FM)',
          color: '#7c3aed',
          strokeWidth: 1.9,
          dashed: true,
          defaultHidden: true,
          fn: (x) => 1 / (1 + 6 * x),
        },
      ]}
      controls={[
        {
          key: 'mu',
          label: 'Optimal Incongruity (Eᵣ*)',
          min: 0.25,
          max: 0.75,
          step: 0.01,
          defaultValue: 0.45,
        },
        {
          key: 'sigma',
          label: 'Tolerance Width (σ)',
          min: 0.11,
          max: 0.30,
          step: 0.01,
          defaultValue: 0.20,
        },
      ]}
    />
  );
}

/**
 * Registry of named scientific charts embeddable from Markdown via:
 *   <div data-scientific-chart="streufert-driver"></div>
 */
export const SCIENTIFIC_CHARTS = {
  'streufert-driver': StreufertDriverChart,
  'kitscenes-fig1': KitscenesFig1Interactive,
  'kitscenes-scenario-dist': KitscenesScenarioDistChart,
  'kitscenes-rq1-metrics': KitscenesRQ1MetricsChart,
  'kitscenes-rq2-generalization': KitscenesRQ2GeneralizationChart,
  'kitscenes-rq3-coherence': KitscenesRQ3CoherenceChart,
  'kitscenes-rq4-kinematic': KitscenesRQ4KinematicChart,
  'kitscenes-rq5-interventions': KitscenesRQ5InterventionsChart,
  'scobots-fig1': ScobotsFig1Interactive,
  'scobots-architecture': ScobotsArchDiagram,
  'scobots-rq1-performance': ScobotsRQ1PerformanceChart,
  'scobots-rq2-inspection': ScobotsRQ2InspectionChart,
  'scobots-rq3-guidance': ScobotsRQ3GuidanceChart,
  'scobots-rq4-noise': ScobotsRQ4NoiseChart,
  'scobots-rq5-relations': ScobotsRQ5RelationsChart,
  'jaxatari-fig1': JaxatariFig1Showcase,
  'jaxatari-architecture': JaxatariArchDiagram,
  'jaxatari-rq1-parity': JaxatariRQ1ParityChart,
  'jaxatari-rq2-throughput': JaxatariRQ2ThroughputChart,
  'jaxatari-rq3-mods': JaxatariRQ3ModsChart,
  'jaxatari-neurosymbolic': JaxatariNeurosymbolicChart,
  'nudge-fig1': NudgeFig1Interactive,
  'nudge-architecture': NudgeArchDiagram,
  'nudge-rq1-performance': NudgeRQ1PerformanceChart,
  'nudge-rq2-adaptation': NudgeRQ2AdaptationChart,
  'nudge-rq3-explainability': NudgeRQ3ExplainabilityChart,
  'nudge-jax-q2': NudgeJaxQ2AdaptationChart,
  'nudge-jax-q3': NudgeJaxQ3ExplainabilityChart,
  'nudge-original-appendix': NudgeOriginalAppendix,
  'blendrl-fig1': BlendrlFig1Interactive,
  'blendrl-architecture': BlendrlArchDiagram,
  'blendrl-q1-performance': BlendrlQ1PerformanceChart,
  'blendrl-q2-explanations': BlendrlQ2ExplanationsChart,
  'blendrl-q3-robustness': BlendrlQ3RobustnessChart,
  'blendrl-q4-interaction': BlendrlQ4InteractionChart,
  'blendrl-original-appendix': BlendrlOriginalAppendix,
  'shared-jax15-scobots': SharedJax15ScobotsCard,
  'rational-fig1': RationalFig1Explorer,
  'rational-q1': RationalQ1AtariChart,
  'rational-q2': RationalQ2RainbowChart,
  'rational-q3': RationalQ3OverestimationChart,
  'rational-q4': RationalQ4EfficiencyChart,
  'moc-fig1': MocFig1TypeErrors,
  'moc-architecture': MocArchDiagram,
  'moc-q1': MocQ1DiscoveryChart,
  'moc-q2': MocQ2AmiChart,
  'moc-q3': MocQ3DownstreamChart,
  'moc-original-appendix': MocOriginalAppendix,
  'rlvr-fig1-anatomy': RlvrFig1Anatomy,
  'rlvr-ipt-method': RlvrMethodDiagram,
  'rlvr-rq1-dichotomy': RlvrRQ1Dichotomy,
  'rlvr-rq2-complexity': RlvrRQ2Complexity,
  'rlvr-rq3-compute': RlvrRQ3Compute,
  'rlvr-rq4-training': RlvrRQ4Training,
  'sacx-scheduler': SacxSchedulerChart,
  'grasp-semantic-3d': GraspSemanticExplorer,
  'ocatari-pipeline': OcatariDualPipelineChart,
  'ocatari-eval': OcatariEvalChart,
  'hackatari-paradox': HackatariParadoxChart,
  'hackatari-human-study': HackatariHumanStudyChart,
  'hackatari-gap': HackatariGapChart,
  'hackatari-matrix': HackatariMatrixChart,
  'hackatari-diagnostics': HackatariDiagnosticsChart,
  'vla-primer-tokens': VlaPrimerTokensChart,
  'vla-primer-wiring': VlaPrimerWiringChart,
  'vla-primer-flow': VlaPrimerFlowChart,
  'nc-primer-probe-overview': NcPrimerProbeOverviewChart,
  'nc-primer-residual': NcPrimerResidualChart,
  'nc-primer-architectures': NcPrimerArchitecturesChart,
  'nc-primer-calibration': NcPrimerCalibrationChart,
  'nc-primer-blindspots': NcPrimerBlindspotsChart,
  'small-vla-taxonomy': SmallVlaTaxonomyChart,
  'small-vla-pipeline': SmallVlaPipelineExplorer,
  'small-vla-attention': SmallVlaAttentionInspector,
  'small-vla-wiring': SmallVlaWiringPlayground,
  'small-vla-action-gen': SmallVlaActionStepper,
  'small-vla-bridge': SmallVlaBridgePreview,
  'small-vla-bench-fig1': SmallVlaBenchFig1,
  'small-vla-bench-protocol': SmallVlaBenchProtocol,
  'small-vla-bench-rq1-language': SmallVlaBenchRq1Language,
  'small-vla-bench-rq2-robustness': SmallVlaBenchRq2Robustness,
  'small-vla-bench-rq3-chunking': SmallVlaBenchRq3Chunking,
  'small-vla-bench-rq4-transfer': SmallVlaBenchRq4Transfer,
  'small-vla-bench-rq5-efficiency': SmallVlaBenchRq5Efficiency,
  'small-vla-bench-efficiency-appendix': SmallVlaBenchEfficiencyAppendix,
  'cad-house-viewer': CadHouseViewer,
  'cad-sculta-viewer': CadScultaViewer,
  'cad-figure-viewer': CadFigureViewer,
  'cad-house-slider': CadHouseSlider,
  'cad-sculta-slider': CadScultaSlider,
  'cad-eyes-slider': CadEyesSlider,
  'cad-painting-pipeline': CadPaintingPipeline,
};

export function ScientificChartByName({ name }) {
  switch (name) {
    case 'streufert-driver':
      return <StreufertDriverChart />;
    case 'kitscenes-fig1':
      return <KitscenesFig1Interactive />;
    case 'kitscenes-scenario-dist':
      return <KitscenesScenarioDistChart />;
    case 'kitscenes-rq1-metrics':
      return <KitscenesRQ1MetricsChart />;
    case 'kitscenes-rq2-generalization':
      return <KitscenesRQ2GeneralizationChart />;
    case 'kitscenes-rq3-coherence':
      return <KitscenesRQ3CoherenceChart />;
    case 'kitscenes-rq4-kinematic':
      return <KitscenesRQ4KinematicChart />;
    case 'kitscenes-rq5-interventions':
      return <KitscenesRQ5InterventionsChart />;
    case 'scobots-fig1':
      return <ScobotsFig1Interactive />;
    case 'scobots-architecture':
      return <ScobotsArchDiagram />;
    case 'scobots-rq1-performance':
      return <ScobotsRQ1PerformanceChart />;
    case 'scobots-rq2-inspection':
      return <ScobotsRQ2InspectionChart />;
    case 'scobots-rq3-guidance':
      return <ScobotsRQ3GuidanceChart />;
    case 'scobots-rq4-noise':
      return <ScobotsRQ4NoiseChart />;
    case 'scobots-rq5-relations':
      return <ScobotsRQ5RelationsChart />;
    case 'jaxatari-fig1':
      return <JaxatariFig1Showcase />;
    case 'jaxatari-architecture':
      return <JaxatariArchDiagram />;
    case 'jaxatari-rq1-parity':
      return <JaxatariRQ1ParityChart />;
    case 'jaxatari-rq2-throughput':
      return <JaxatariRQ2ThroughputChart />;
    case 'jaxatari-rq3-mods':
      return <JaxatariRQ3ModsChart />;
    case 'jaxatari-neurosymbolic':
      return <JaxatariNeurosymbolicChart />;
    case 'nudge-fig1':
      return <NudgeFig1Interactive />;
    case 'nudge-architecture':
      return <NudgeArchDiagram />;
    case 'nudge-rq1-performance':
      return <NudgeRQ1PerformanceChart />;
    case 'nudge-rq2-adaptation':
      return <NudgeRQ2AdaptationChart />;
    case 'nudge-rq3-explainability':
      return <NudgeRQ3ExplainabilityChart />;
    case 'nudge-jax-q2':
      return <NudgeJaxQ2AdaptationChart />;
    case 'nudge-jax-q3':
      return <NudgeJaxQ3ExplainabilityChart />;
    case 'nudge-original-appendix':
      return <NudgeOriginalAppendix />;
    case 'blendrl-fig1':
      return <BlendrlFig1Interactive />;
    case 'blendrl-architecture':
      return <BlendrlArchDiagram />;
    case 'blendrl-q1-performance':
      return <BlendrlQ1PerformanceChart />;
    case 'blendrl-q2-explanations':
      return <BlendrlQ2ExplanationsChart />;
    case 'blendrl-q3-robustness':
      return <BlendrlQ3RobustnessChart />;
    case 'blendrl-q4-interaction':
      return <BlendrlQ4InteractionChart />;
    case 'blendrl-original-appendix':
      return <BlendrlOriginalAppendix />;
    case 'shared-jax15-scobots':
      return <SharedJax15ScobotsCard />;
    case 'rational-fig1':
      return <RationalFig1Explorer />;
    case 'rational-q1':
      return <RationalQ1AtariChart />;
    case 'rational-q2':
      return <RationalQ2RainbowChart />;
    case 'rational-q3':
      return <RationalQ3OverestimationChart />;
    case 'rational-q4':
      return <RationalQ4EfficiencyChart />;
    case 'moc-fig1':
      return <MocFig1TypeErrors />;
    case 'moc-architecture':
      return <MocArchDiagram />;
    case 'moc-q1':
      return <MocQ1DiscoveryChart />;
    case 'moc-q2':
      return <MocQ2AmiChart />;
    case 'moc-q3':
      return <MocQ3DownstreamChart />;
    case 'moc-original-appendix':
      return <MocOriginalAppendix />;
    case 'rlvr-fig1-anatomy':
      return <RlvrFig1Anatomy />;
    case 'rlvr-ipt-method':
      return <RlvrMethodDiagram />;
    case 'rlvr-rq1-dichotomy':
      return <RlvrRQ1Dichotomy />;
    case 'rlvr-rq2-complexity':
      return <RlvrRQ2Complexity />;
    case 'rlvr-rq3-compute':
      return <RlvrRQ3Compute />;
    case 'rlvr-rq4-training':
      return <RlvrRQ4Training />;
    case 'sacx-scheduler':
      return <SacxSchedulerChart />;
    case 'grasp-semantic-3d':
      return <GraspSemanticExplorer />;
    case 'ocatari-pipeline':
      return <OcatariDualPipelineChart />;
    case 'ocatari-eval':
      return <OcatariEvalChart />;
    case 'hackatari-paradox':
      return <HackatariParadoxChart />;
    case 'hackatari-human-study':
      return <HackatariHumanStudyChart />;
    case 'hackatari-gap':
      return <HackatariGapChart />;
    case 'hackatari-matrix':
      return <HackatariMatrixChart />;
    case 'hackatari-diagnostics':
      return <HackatariDiagnosticsChart />;
    case 'vla-primer-tokens':
      return <VlaPrimerTokensChart />;
    case 'vla-primer-wiring':
      return <VlaPrimerWiringChart />;
    case 'vla-primer-flow':
      return <VlaPrimerFlowChart />;
    case 'nc-primer-probe-overview':
      return <NcPrimerProbeOverviewChart />;
    case 'nc-primer-residual':
      return <NcPrimerResidualChart />;
    case 'nc-primer-architectures':
      return <NcPrimerArchitecturesChart />;
    case 'nc-primer-calibration':
      return <NcPrimerCalibrationChart />;
    case 'nc-primer-blindspots':
      return <NcPrimerBlindspotsChart />;
    case 'small-vla-taxonomy':
      return <SmallVlaTaxonomyChart />;
    case 'small-vla-pipeline':
      return <SmallVlaPipelineExplorer />;
    case 'small-vla-attention':
      return <SmallVlaAttentionInspector />;
    case 'small-vla-wiring':
      return <SmallVlaWiringPlayground />;
    case 'small-vla-action-gen':
      return <SmallVlaActionStepper />;
    case 'small-vla-bridge':
      return <SmallVlaBridgePreview />;
    case 'small-vla-bench-fig1':
      return <SmallVlaBenchFig1 />;
    case 'small-vla-bench-protocol':
      return <SmallVlaBenchProtocol />;
    case 'small-vla-bench-rq1-language':
      return <SmallVlaBenchRq1Language />;
    case 'small-vla-bench-rq2-robustness':
      return <SmallVlaBenchRq2Robustness />;
    case 'small-vla-bench-rq3-chunking':
      return <SmallVlaBenchRq3Chunking />;
    case 'small-vla-bench-rq4-transfer':
      return <SmallVlaBenchRq4Transfer />;
    case 'small-vla-bench-rq5-efficiency':
      return <SmallVlaBenchRq5Efficiency />;
    case 'small-vla-bench-efficiency-appendix':
      return <SmallVlaBenchEfficiencyAppendix />;
    case 'cad-house-viewer':
      return <CadHouseViewer />;
    case 'cad-sculta-viewer':
      return <CadScultaViewer />;
    case 'cad-figure-viewer':
      return <CadFigureViewer />;
    case 'cad-house-slider':
      return <CadHouseSlider />;
    case 'cad-sculta-slider':
      return <CadScultaSlider />;
    case 'cad-eyes-slider':
      return <CadEyesSlider />;
    case 'cad-painting-pipeline':
      return <CadPaintingPipeline />;
    default:
      return null;
  }
}
