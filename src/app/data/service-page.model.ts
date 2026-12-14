import { ContentSectionData } from './content-section.model';

export interface GalleryText {
  tag: 'h5' | 'h6' | 'p';
  text: string;
}

export type ServiceBlock =
  | { kind: 'content'; data: ContentSectionData }
  | { kind: 'gallery'; images: [string, string]; texts: GalleryText[]; large?: boolean }
  | { kind: 'cta'; bg: string; title?: string; spaced?: boolean };
