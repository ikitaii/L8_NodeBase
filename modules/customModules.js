export function sortStringsIgnoreSpaces(arr) {
    return arr.sort((a, b) =>
        a.replace(/\s+/g, '').localeCompare(b.replace(/\s+/g, ''))
    );
}
export async function fetchData(url) {
    const result = { data: [], isLoading: true, error: null };
    try {
        result.isLoading = true;
        const res = await fetch(url);
        result.data = await res.json();
    } catch (e) {
        result.error = e;
    } finally {
        result.isLoading = false;
    }
    return result;
}
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function createFolder(folderPath) {
    await mkdir(folderPath, { recursive: true });
}

export async function writeFileData(filePath, data) {
    await writeFile(filePath, data, 'utf-8');
}

export function joinPath(...segments) {
    return path.join(...segments);
}
