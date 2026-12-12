/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

/**pulling a random name
const freelancerName = Math.floor(Math.random() * NAMES.length)
// pulling a random occupation
const freelancerOcc = Math.floor(Math.random() * OCCUPATIONS.length)
//pulling a random price
const freelancerPrice = Math.floor(Math.random(PRICE_RANGE.max - PRICE_RANGE.min))
*/

function createFreelancer() {
  //pulling a random name
  const freelancerName = NAMES[Math.floor(Math.random() * NAMES.length)];
  // pulling a random occupation
  const freelancerOcc =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  //pulling a random price
  const freelancerPrice =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;
  return {
    name: freelancerName,
    occupation: freelancerOcc,
    price: freelancerPrice,
  };
}

//console.log(createFreelancer());

const freelancers = [];

const 

for (let i = 0; i < NUM_FREELANCERS; i++) {
  freelancers.push(createFreelancer());
}

function getAvgRate(items) {
  const avgRate = items.reduce((accumulator, current) => {
    accumulator = current.rate + accumulator;
    return accumulator;
  }, 0);
  return avgRate / items.length;
}