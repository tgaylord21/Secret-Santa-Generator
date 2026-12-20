/*
Author: Thomas Gaylord

randomly generates secret santa assignments while avoiding same assignments in consecutive years
*/

//establish global variables
const participants = [];

//put the names that each person had last year
//eg. lastYearResults[0] corresponds to who participants[0] had last year
const lastYearResults = [];
let thisYearOutput = {};

//initial assignment of gifts so it can iterate through
generateSSOutcomes();

let isValid = false
while(!isValid) {

    let conflictFound = false;

    //establishes if the procured dictionary is invalid
    for (const [key, value] of Object.entries(thisYearOutput)) {
        const participantIndex = participants.indexOf(key);
        const lastYearMatch = lastYearResults[participantIndex];

        if (key === value || value === lastYearMatch) {
            conflictFound = true;
            break;
        }
    }

    //regenerates list if previous dictionary is invalid or exits the loop if is valid
    if(conflictFound || hasDuplicateValues(thisYearOutput)) {
        generateSSOutcomes();
    } else {
        isValid = true;
    }
}

//logs the final valid gift assignments
console.log(thisYearOutput);

//randomly generates gift assignments
function generateSSOutcomes() {
    thisYearOutput = {};
    for(let i = 0; i < 9; i++) {
        var randNumber = Math.floor(Math.random() * 9)
        thisYearOutput[participants[i]] = participants[randNumber];
    }
}

//checks if the multiple people are being given gifts
function hasDuplicateValues(obj) {
  const values = Object.values(obj);
  return new Set(values).size !== values.length;
}