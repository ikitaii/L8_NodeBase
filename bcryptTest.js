import bcrypt from 'bcrypt';

const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);
const saltRounds = 10;

for (const password of passwords) {
    const start = Date.now();
    await bcrypt.hash(password, saltRounds);
    console.log(`Пароль зашифрован за ${Date.now() - start} мс`);
}

console.log(
  'Время разное, потому что bcrypt — вычислительно сложный алгоритм, ' +
  'нагружающий CPU.'
);