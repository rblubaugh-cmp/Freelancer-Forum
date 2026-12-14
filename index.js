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
//-------creating one freelancer with all parameters name, occ and rate-------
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
    rate: freelancerPrice,
  };
}

//console.log(createFreelancer());

//-------creating an array for all freelancers to live-------
const freelancers = [];

for (let i = 0; i < NUM_FREELANCERS; i++) {
  freelancers.push(createFreelancer());
}
//-------creating the average rate of all freelancers-------
const averageRate = getAvgRate(freelancers);

function getAvgRate(items) {
  const avgRate = items.reduce((accumulator, current) => {
    accumulator = current.rate + accumulator;
    return accumulator;
  }, 0);
  return avgRate / items.length;
}

//console.log(averageRate);

//---------------------DOM COMPONENTS-----------------------------------

//-------creating the rows in my HTML-------
function freelancerRow(freelancer) {
  const tr = document.createElement("tr");
  console.log(tr);
  tr.innerHTML = `<td>${freelancer.name}</td> <td>${freelancer.occupation}</td> <td>$${freelancer.rate}</td>`;
  return tr;
}
//console.log(freelancers[0]);

//-------putting all 100 rows into the ** <tbody> **-------
function freelancerAllRows() {
  const tbody = document.createElement("tbody");
  const rows = freelancers.map(freelancerRow);
  tbody.append(...rows);

  return tbody;
}
console.log(freelancerAllRows());

//-------displaying the average rate of the freelancers-------

function freelancerAvgRate() {
  const p = document.createElement("p");
  p.textContent = `The average rage is $${averageRate.toFixed(2)}`;
  return p;
}

//-------calling render function-------------------------------

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
  <h1>Freelancer Forum</h1>
  <p id="freelancerAvgRate"></p> 
  <table> 
  <thead>
    <tr>
        <th>Name</th>
        <th>Occupation</th>
        <th>Rate</th>
    </tr>
    </thead>
  <tbody id="freelancerAllRows"></tbody>
  </table>
  `;
  $app.querySelector("#freelancerAllRows").replaceWith(freelancerAllRows());
  $app.querySelector("#freelancerAvgRate").replaceWith(freelancerAvgRate());
}

render();
