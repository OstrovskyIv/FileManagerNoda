import os from 'node:os';

export const handleOs = (args) => {
    const command = args[0];
    switch (command) {
        case '--EOL':
            console.log(JSON.stringify(os.EOL));
            break;
        case '--cpus':
            const cpus = os.cpus();
            console.log(`Total CPUs: ${cpus.length}`);
            console.table(cpus.map(cpu => ({
                Model: cpu.model,
                Speed: `${(cpu.speed / 1000).toFixed(2)} GHz`
            })));
            break;
        case '--homedir':
            console.log(os.homedir());
            break;
        case '--username':
            console.log(os.userInfo().username);
            break;
        case '--architecture':
            console.log(os.arch());
            break;
        default:
            console.log('Invalid input');
    }
};