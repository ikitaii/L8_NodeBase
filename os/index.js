import os from 'os';

export function showOSInfo() {
    console.log('Платформа:', os.platform());
    console.log('Свободная память (GB):', (os.freemem() / 1024 ** 3).toFixed(2));
    console.log('Директория:', os.homedir());
    console.log('Имя ПК:', os.hostname());
    console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

export function checkMemory() {
    return os.freemem() > 4 * 1024 ** 3;
}

export function secureShowOSInfo() {
    if (process.env.MODE === 'admin') {
        showOSInfo();
    } else {
        console.log('Недостаточно прав доступа');
    }
}
