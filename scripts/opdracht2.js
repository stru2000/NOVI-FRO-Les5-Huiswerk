import { departments } from './main.js';

//Opdracht2a
const userInput = prompt('Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service].').toLowerCase();
console.log(userInput);

//Opdracht2b
switch (userInput) {
    case 'marketing':
        console.log(departments.marketing.description);
        break;
    case 'sales':
        console.log(departments.sales.description);
        break;
    case 'customer-service':
        console.log(departments['customer-service'].description);
        break;

//Opdracht2c
    default:
        console.log("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
}