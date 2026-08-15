import { easyTests } from './easy.js';
import { mediumTests } from './medium.js';
import { hardTests } from './hard.js';

export const allTests = [...easyTests, ...mediumTests, ...hardTests];
export { easyTests, mediumTests, hardTests };
export const testsData = allTests;
