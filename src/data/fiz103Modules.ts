import { FIZ103_MODULES_PART1 } from './fiz103ModulesPart1';
import { FIZ103_MODULES_PART2 } from './fiz103ModulesPart2';
import { FIZ103Module } from '../types/fiz103';

export const SERWAY_PDF_FILE = 'serway_ing_1-8__nite_c0fa08cc.pdf';
export const SERWAY_PDF_LABEL = 'Serway Physics I (Ch. 1–7)';
export const SERWAY_TOTAL_PAGES = 246;

export const FIZ103_MODULES: FIZ103Module[] = [
  ...FIZ103_MODULES_PART1,
  ...FIZ103_MODULES_PART2,
];
