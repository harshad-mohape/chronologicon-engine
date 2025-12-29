import fs from 'fs';

export function readLines(filePath) {
  return fs.readFileSync(filePath, 'utf8').split('\n');
}
