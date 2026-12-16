export type ImgSide = 'L' | 'R';

export interface ContentSectionData {
  backgroundFlip: boolean;
  imgSrc: string;
  imgAlt?: string;
  responsiveImage?: {
    width: number;
    height: number;
    srcset: string;
  };
  imgSide: ImgSide;
  button: boolean;
  pageTitle: boolean;
  title: string;
  description: string[];
}
