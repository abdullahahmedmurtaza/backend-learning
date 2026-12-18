// There are many built-in modules in NodeJS, They can take up a lot of time. However, we only need a few of them and their methods/properties. For further exploration, we can refer to the docs.


// OS Module --. interact with the operating system.

const os = require('os');

// info about the current user
const user = os.userInfo();
console.log(user);

sysUptime = os.uptime();
console.log(sysUptime);

const osInfo = {
    name : os.type(),
    release : os.release(),
    totalmem : os.totalmem(),
    freemem : os.freemem()
}

console.log(osInfo);
