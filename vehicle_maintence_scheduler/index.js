const { getDepots, getVehicles } = require("./services/api");
const solve = require("./scheduler");

async function main() {

    const depots = await getDepots();
    const vehicles = await getVehicles();

    for (let depot of depots) {

        let answer = solve(
            vehicles,
            depot.MechanicHours
        );

        console.log(
            "Depot",
            depot.ID,
            "Maximum Impact =",
            answer
        );
    }
}

main();