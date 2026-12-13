declare module '*.vue' {
  import type { DefineComponent } from 'vue';

  const component: DefineComponent;
  export default component;
}

declare module '*.css' {
  const content: string;
  export default content;
}

declare module 'qrcode-generator' {
  export interface QRCodeModel {
    addData(data: string, mode?: string): void;
    make(): void;
    getModuleCount(): number;
    isDark(row: number, col: number): boolean;
    createDataURL(cellSize?: number, margin?: number): string;
    createSvgTag(options?: { cellSize?: number; margin?: number; scalable?: boolean }): string;
  }
  export default function qrcode(
    typeNumber: number,
    errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H'
  ): QRCodeModel;
}
