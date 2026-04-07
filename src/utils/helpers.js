export const showHelp = () => {
    console.log('\n--- Доступные команды ---');
    console.table([
        { Command: 'up', Description: 'Перейти на уровень выше' },
        { Command: 'cd <path>', Description: 'Перейти в папку' },
        { Command: 'ls', Description: 'Показать файлы и папки' },
        { Command: 'cat <path>', Description: 'Прочитать файл (Stream)' },
        { Command: 'add <name>', Description: 'Создать новый файл' },
        { Command: 'rn <old> <new>', Description: 'Переименовать файл' },
        { Command: 'cp <src> <dest>', Description: 'Копировать файл (Stream)' },
        { Command: 'mv <src> <dest>', Description: 'Переместить файл (Stream)' },
        { Command: 'rm <path>', Description: 'Удалить файл' },
        { Command: 'os --EOL', Description: 'Инфо: End Of Line' },
        { Command: 'os --cpus', Description: 'Инфо: Процессоры' },
        { Command: 'os --homedir', Description: 'Инфо: Домашняя папка' },
        { Command: 'os --username', Description: 'Инфо: Имя юзера' },
        { Command: 'os --architecture', Description: 'Инфо: Архитектура ЦП' },
        { Command: 'hash <path>', Description: 'Рассчитать SHA256' },
        { Command: 'compress <src> <dest>', Description: 'Сжать (Brotli)' },
        { Command: 'decompress <src> <dest>', Description: 'Распаковать (Brotli)' },
        { Command: 'help', Description: 'Показать это меню' },
        { Command: '.exit', Description: 'Выйти из программы' }
    ]);
};