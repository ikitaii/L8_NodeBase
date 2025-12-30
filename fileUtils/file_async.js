const fs = require('fs/promises');
const path = require('path'); 
async function writeFile(filePath, data) {
    await fs.writeFile(filePath, data, 'utf-8');
} 
async function readFile(filePath) {
    return await fs.readFile(filePath, 'utf-8');
} 
async function replaceFile(filePath, data) {
    await fs.writeFile(filePath, data, 'utf-8');
} 
async function clearFile(filePath) {
    await fs.writeFile(filePath, '', 'utf-8');
} 
async function cleanNoise(filePath) {
    let data = await fs.readFile(filePath, 'utf-8');
    data = data.replace(/\d+/g, '').toLowerCase();
    await fs.writeFile(filePath, data, 'utf-8');
} 
async function copyFile(src, dest) {
    await fs.copyFile(src, dest);
}
async function createFolder(folderPath) {
    await fs.mkdir(folderPath, { recursive: true });
}
async function removeFolder(folderPath) {
    await fs.rm(folderPath, { recursive: true, force: true });
}
async function listFiles(dir, result = []) {
    const ignore = ['node_modules', '.git', '.idea'];
    const items = await fs.readdir(dir, { withFileTypes: true });
    for (const item of items) {
        if (ignore.includes(item.name)) continue;
        const fullPath = path.join(dir, item.name);

        if (item.isDirectory()) {
            await listFiles(fullPath, result);
        } else {
            result.push(fullPath);
        }
    }
    return result;
}
async function clearProject(dir) {
    const ignore = ['node_modules', '.git', '.idea'];
    const items = await fs.readdir(dir, { withFileTypes: true });

    for (const item of items) {
        if (ignore.includes(item.name)) continue;
        await fs.rm(path.join(dir, item.name), { recursive: true, force: true });
    }
}
module.exports = {
    writeFile,
    readFile,
    replaceFile,
    clearFile,
    cleanNoise,
    copyFile,
    createFolder,
    removeFolder,
    listFiles,
    clearProject
};
