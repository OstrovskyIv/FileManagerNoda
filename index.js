import { showHelp } from './src/utils/helpers.js';
import readline from 'node:readline';
import os from 'node:os';
import path from 'node:path';
import { lstat } from 'node:fs/promises';

import { list } from './src/handlers/nwd.js';
import * as basic from './src/handlers/basic.js';
import { handleOs } from './src/handlers/os.js';
import { calculateHash } from './src/handlers/hash.js';
import * as zlib from './src/handlers/zlib.js';

const args = process.argv.slice(2);
const usernameArg = args.find(arg => arg.startsWith('--username='));
const username = usernameArg ? usernameArg.split('=')[1] : 'User';

let currentDir = os.homedir();
const printCurrentDir = () => console.log(`\nYou are currently in ${currentDir}`);

console.log(`Welcome to the File Manager, ${username}!`);
printCurrentDir();

const rl = readline.createInterface({ input: process.stdin, terminal: false });

rl.on('line', async (line) => {
    const [command, ...args] = line.trim().split(/\s+/);

    try {
        switch (command) {
            case '.exit': rl.close(); return;
            case 'up':
                const parent = path.resolve(currentDir, '..');
                if (parent !== currentDir) currentDir = parent;
                break;
            case 'cd':
                const target = path.resolve(currentDir, args.join(' '));
                if ((await lstat(target)).isDirectory()) currentDir = target;
                else throw new Error();
                break;
            case 'help':showHelp();break;
            case 'ls': await list(currentDir); break;
            case 'cat': await basic.cat(currentDir, args[0]); break;
            case 'add': await basic.add(currentDir, args[0]); break;
            case 'rn': await basic.rn(currentDir, args[0], args[1]); break;
            case 'cp': await basic.cp(currentDir, args[0], args[1]); break;
            case 'mv': await basic.mv(currentDir, args[0], args[1]); break;
            case 'rm': await basic.rm(currentDir, args[0]); break;
            case 'os': handleOs(args); break;
            case 'hash': await calculateHash(currentDir, args[0]); break;
            case 'compress': await zlib.compress(currentDir, args[0], args[1]); break;
            case 'decompress': await zlib.decompress(currentDir, args[0], args[1]); break;

            default: console.log('Invalid input');
        }
    } catch (err) {
        console.log('Operation failed');
    }
    printCurrentDir();
});

rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${username}, goodbye!`);
    process.exit(0);
});

process.on('SIGINT', () => rl.close());