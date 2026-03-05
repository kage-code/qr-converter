import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';
import writeFile from 'fs';

inquirer
    .prompt([
        /* Pass your questions in here */
        {
            message: 'type url here',
            name: 'url',
        }
    ])
    .then((answers) => {
        // Use user feedback for... whatever!!
        var qr_svg = qr.image(answers.url);
        qr_svg.pipe(fs.createWriteStream('url.png'));
        fs.writeFile('url.txt', answers.url, (err) => {
            if (err) throw err;
            console.log('The file has been saved!');
        });
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment

        } else {
            // Something else went wrong
        }
    });