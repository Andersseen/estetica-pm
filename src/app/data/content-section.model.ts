export type ImgSide = 'L' | 'R';

export interface ContentSectionData {
  backgroundFlip: boolean;
  imgSrc: string;
  imgAlt?: string;
  imgSide: ImgSide;
  button: boolean;
  pageTitle: boolean;
  title: string;
  description: string[];
}
