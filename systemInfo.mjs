import os from 'os';
import { bytesToSize } from './FreeMemory.mjs';

const osType = os.type();
const osPlatform = os.platform();
const osRelease = os.release();
const freeMem = os.freemem();
const totalMem = os.totalmem();

console.log('System Information:');
console.log(`Operation System: ${osType} (${osPlatform} ${osRelease})`);
console.log(`Free Memory: ${bytesToSize(freeMem)}`);
console.log(`Total Memory: ${bytesToSize(totalMem)}`);