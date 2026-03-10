const wppconnect = require('@wppconnect-team/wppconnect');
const express = require('express');
const app = express();

wppconnect.create({
    session: 'Ahmed_WhatsApp',
    puppeteerOptions: {
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        executablePath: '/usr/bin/google-chrome'
    },
    catchQR: (base64Qrimg, asciiQR, attempts, urlCode) => {
        console.log('\n--- SCAN THIS QR CODE ---\n');
        console.log(asciiQR); 
        console.log('\n-------------------------\n');
    },
}).then((client) => {
    console.log('WhatsApp is READY!');
    app.get('/', (req, res) => res.send('WhatsApp Engine is Running!'));
    app.listen(process.env.PORT || 10000, () => console.log('Server is online'));
}).catch((err) => console.log(err));
