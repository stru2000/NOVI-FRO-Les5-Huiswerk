
import { departments } from './main.js';

// Opdracht 1a
console.log("Opdracht1a");
const numberEmployeesSalesDepartment = departments.sales.numberOfEmployees;
console.log(`De afdeling Sales heeft ${numberEmployeesSalesDepartment} medewerkers`);
console.log();

//Odracht 1b
console.log("Opdracht1b");
const descriptionMarketingDepartment = departments.marketing.description;
console.log(`Marketing is een leuke afdeling om te werken. ${descriptionMarketingDepartment}`);
console.log();

//Opdracht 1c
console.log("Opdracht1c");
const numberEmployeesCustomerServicesDepartment = departments["customer-service"].numberOfEmployees
console.log(`De afdeling Customer Services heeft ${numberEmployeesCustomerServicesDepartment} medewerkers`);
console.log();

//Opdracht 1d
console.log("Opdracht1d");
const descriptionSalesManager = departments.sales.jobs[1].description;
console.log(`Sales is een uitdagende afdeling om te werken als Verkoopmanager. ${descriptionSalesManager}`);
console.log();

console.log("-----------------------TEST Opdracht1d----------------------------")
const departmentsTest = {
    marketing: {
        description: "Moet op de markt staan.",
        numberOfEmployees: 45,
        jobs: [
            {
                title: "Marktkramer",
                description: "Moet luid kunnen roepen."
            },
            {
                title: "SpamKoning",
                description: "Verstuurt ongevraagd 4 miljoen nieuwsbrieven per dag."
            }
        ]
    },
    sales: {
        description: "Praten als Brugman om lucht te verkopen.",
        numberOfEmployees: 23,
        jobs: [
            {
                title: "Verkoopmanager",
                description: "Zit de hele dag met z'n voeten op tafel targets te schreeuwen."
            },
            {
                title: "Stofzuigergigant",
                description: "Zet altijd zijn voet tussen de deur."
            }
        ]
    },
    "customer-service": {
        description: "De boksbal van het bedrijf.",
        numberOfEmployees: 32,
        jobs: [
            {
                title: "Excuusguus",
                description: "Zegt de hele dag sorry tegen boze mensen."
            },
            {
                title: "Wachtmuziek-DJ",
                description: "Verantwoordelijk voor het selecteren van de meest irritante panfluitmuziek."
            }
        ]
    }
};


const checkJobDescription = (validation) =>
    validation !== "Zit de hele dag met z'n voeten op tafel targets te schreeuwen."
        ? `   ==> INCORRECT. Dit is voor: ${departmentsTest.sales.jobs[0].title.toUpperCase()}`
        : "   ==> Juiste beschrijving voor Verkoopsmanager.";

const runtTestJobTitleMatch = () => {
    const jobDescription = [
        departmentsTest.sales.jobs[0].description,
        departmentsTest.sales.jobs.find(job => job.title === "Verkoopmanager").description
    ];
    jobDescription.forEach((jobResultValidation, index) => {
        const prefix = index === 0
            ? "Zoeken op index:"
            : "Zoeken op matching job:";

        console.log(`${prefix} Sales is een uitdagende afdeling om te werken als Verkoopmanager. ${jobResultValidation} `);
        console.log(checkJobDescription(jobResultValidation));
    });
};

runtTestJobTitleMatch();
console.log();

console.log("///Swap posities in array///");
console.log();
[departmentsTest.sales.jobs[0], departmentsTest.sales.jobs[1]] = [departmentsTest.sales.jobs[1], departmentsTest.sales.jobs[0]];

runtTestJobTitleMatch();

