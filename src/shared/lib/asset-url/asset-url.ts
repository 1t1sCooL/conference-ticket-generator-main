import { ASSETS_DIR } from '../../config/conference';

export const assetUrl = (fileName: string): string => `${ASSETS_DIR}/${fileName}`;
