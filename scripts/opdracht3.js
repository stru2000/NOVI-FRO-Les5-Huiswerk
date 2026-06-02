import { departments } from './main.js';

//Opdracht3a
const userInput = prompt('Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.\n' +
    `0: [${departments.marketing.jobs[0].title}],\n` +
    `1: [${departments.marketing.jobs[1].title}],\n` +
    `2: [${departments.marketing.jobs[2].title}],\n` +
    `3: [${departments.marketing.jobs[3].title}]`);
console.log(userInput);

//Opdracht3b
const userInputInteger = parseInt(userInput);
console.log(userInputInteger);
const indexMax = departments.marketing.jobs.length -2;
console.log(`Hoogst geldige index: ${indexMax}`);

if ((userInputInteger >= 0) && (userInputInteger <= indexMax )) {
    const jobTitle = departments.marketing.jobs[userInputInteger].title;
    const jobDescription = departments.marketing.jobs[userInputInteger].description;
    console.log(`Je koos ${jobTitle}. Een uitdagende rol! ${jobDescription}`);
}

//Opdracht3c
    else {
        console.log("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
}
