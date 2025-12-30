import { fetchData, sortStringsIgnoreSpaces, createFolder, writeFileData, joinPath } from './modules/customModules.js';

async function main() {
    const result = await fetchData('https://jsonplaceholder.typicode.com/users');
    if (result.error) {
        console.error('Ошибка загрузки данных:', result.error);
        return;
    }

    const users = result.data;
    const names = users.map(u => u.name);
    const emails = users.map(u => u.email);
    const sortedNames = sortStringsIgnoreSpaces(names);
    const folderPath = 'users';
    await createFolder(folderPath);
    await writeFileData(joinPath(folderPath, 'names.txt'), sortedNames.join('\n'));
    await writeFileData(joinPath(folderPath, 'emails.txt'), emails.join('\n'));

    console.log('Папка users и файлы names.txt и emails.txt успешно созданы!');
}

main();
