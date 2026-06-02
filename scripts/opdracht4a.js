import { departments } from './main.js';

const userInput = prompt('Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service].').toLowerCase();
console.log(userInput);

// Log de afdeling-beschrijving van de ingevoerde afdeling uit de eerste prompt in de console, in het volgende format: "[afdeling-naam] is een leuke afdeling om te werken. Er werken op dit moment [aantal] medewerkers." Tip: gebruik hiervoor de blokhaak notatie.

const obj = {
    departmentName: [userInput],
    departmentEmployees: departments[userInput].numberOfEmployees,
};

const departmentKey = 'departmentName';
const employeesKey = 'departmentEmployees';
const output = `${obj[departmentKey]} is een leuke afdeling om te werken. Er werken op dit moment ${obj[employeesKey]} medewerkers.`;

switch (userInput) {
    case 'marketing':
        console.log(output);
        break;
    case 'sales':
        console.log(output);
        break;
    case 'customer-service':
        console.log(output);
        break;

    default:
        console.log("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
}