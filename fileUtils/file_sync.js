const fs = require('fs');
const path = require('path');
function writeFile(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf-8');
}
function readFile(filePath) {
    return fs.readFileSync(filePath, 'utf-8');
}
function replaceFile(filePath, data) {
    fs.writeFileSync(filePath, data, 'utf-8');
}
function clearFile(filePath) {
    fs.writeFileSync(filePath, '', 'utf-8');
}
function cleanNoise(filePath) {
    let data = fs.readFileSync(filePath, 'utf-8');
    data = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFileSync(filePath, data, 'utf-8');
}
function copyFile(src, dest) {
    fs.copyFileSync(src, dest);
}
function createFolder(folderPath) {
    fs.mkdirSync(folderPath, { recursive: true });
}
function removeFolder(folderPath) {
    fs.rmSync(folderPath, { recursive: true, force: true });
}
function listFiles(dir, result = []) {
    const ignore = ['node_modules', '.git', '.idea'];
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
        if (ignore.includes(item.name)) continue;
        const fullPath = path.join(dir, item.name);

        if (item.isDirectory()) {
            listFiles(fullPath, result);
        } else {
            result.push(fullPath);
        }
    }
    return result;
}
function clearProject(dir) {
    const ignore = ['node_modules', '.git', '.idea'];
    const items = fs.readdirSync(dir, { withFileTypes: true });

    for (const item of items) {
        if (ignore.includes(item.name)) continue;
        fs.rmSync(path.join(dir, item.name), { recursive: true, force: true });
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
