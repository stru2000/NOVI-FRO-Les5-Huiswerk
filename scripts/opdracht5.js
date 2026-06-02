//Opdracht 5a
document.getElementById('role-title').textContent = 'banaan!';
document.getElementById('role-title').textContent = 'Robin';
document.getElementById('department-description').textContent = 'soms bananen';

//Opdracht 5b
import { departments } from './main.js';

const chosenDepartment = prompt('Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service].').toLowerCase();

    if (departments[chosenDepartment]) {
        const indexMax = departments[chosenDepartment].jobs.length - 1;
        console.log(`Hoogst geldige index: ${indexMax}`);
        const jobsArray = departments[chosenDepartment].jobs;
        let jobList = '';

        for (let i = 0; i < jobsArray.length; i++) {
            jobList += `${i}: [ ${jobsArray[i].title}],\n`        }

        const userInput = prompt(`Je koos ${chosenDepartment}. Over welke functie wil je meer weten? Voer een getal tussen 0 en ${indexMax} in.\n\n${jobList}`);

        console.log(userInput);
        const userInputInteger = parseInt(userInput);
        console.log(userInputInteger);

        if ((userInputInteger >= 0) && (userInputInteger <= indexMax)) {
            const jobTitle = departments[chosenDepartment].jobs[userInputInteger].title;
            const jobDescription = departments[chosenDepartment].jobs[userInputInteger].description;
            // console.log(`Je koos . Een uitdagende rol! ${jobDescription}`);
            document.getElementById('role-title').textContent = jobTitle;
            document.getElementById('department-description').textContent = jobDescription;
        } else {
            // console.log("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
            document.getElementById('error-message').textContent = "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
        }
    } else {
        document.getElementById('error-message').textContent = "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
    }
