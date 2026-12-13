export type CharacterId =
  | 'cisti'
  | 'geri'
  | 'rachele'
  | 'servo'
  | 'ambasciatori'
  | 'pampinea';

export interface CharacterTheme {
  glowRgba: string;
  accentHex: string;
  cardBgHex: string;
  badgeText: string;
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  roleTitle: string;
  eraTag: string;
  shortQuote: string;
  summary: string;
  symbolicObject: string;
  puppetMechanism: string;
  puppetJointsSummary: string;
  theme: CharacterTheme;
}

export type ScriptBlock =
  | {
      type: 'dialogue';
      speaker: string;
      direction?: string;
      text: string;
    }
  | {
      type: 'stage-direction';
      text: string;
    };

export type StageLightingMood =
  | 'oven-amber'
  | 'banquet-indigo'
  | 'arno-teal'
  | 'finale-crimson';

export interface ScriptScene {
  sceneNumber: number;
  title: string;
  setting: string;
  mood?: StageLightingMood;
  blocks: ScriptBlock[];
}

export interface StagePropSpec {
  id: string;
  title: string;
  category: string;
  description: string;
  lightingTip: string;
}

export interface TeamCredit {
  id: string;
  role: string;
  names: string;
}

export interface StagePhotoRecord {
  id: string;
  caption: string;
  blob: Blob;
  createdAt: number;
}

export interface BuiltInGalleryItem {
  id: string;
  src: string;
  phase: string;
  caption: string;
}

export interface DesignSheetSpec {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  note: string;
}

