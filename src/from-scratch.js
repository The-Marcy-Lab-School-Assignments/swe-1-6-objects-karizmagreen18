const coolGreeting = (person) => {
  if (person.isCool) {
    return `What is UP ${person.name.toUpperCase()}? How you been doin'?`;
  } else {
    return `Greetings ${person.name}, how have you been lately?`;
  }
};

const haveBirthday = (person) => {
  person.age++;
};

const becomeSecretAgent = (person, spyHandle) => {
  person.spyHandle = spyHandle;
  delete person.name;
};

const carMaker = (name, maker, year) => {
  const car = {
    name: name,
    maker: maker,
    year: year,
    needsOilChange: false,
  }
  return car;
};

const weAreNotFriends = (person) => {
  return person.friends.pop();
};

const listHobbies = (person) => {
  for (let hobby of person.hobbies) {
    console.log(`${person.name} likes ${hobby}.`);
  }
};

const getNextOpponent = (team) => {
  if (team.matches[0]) {
    return team.matches[0].teamName;
  }
  return null;
};

const listAllKeys = (object) => {
  return Object.keys(object);
};

const listAllValues = (object) => {
  return Object.values(object);
};


const users = [
  {
    name: 'Sara',
    age: 30,
    bio: 'What a legend',
  },
  {
    name: 'Bob',
    age: 30,
    bio: "Kind of mean if we're being honest",
  },
];

const convertToMatrix = (arrays) => {
let output = [];
  if (arrays.length <= 0) {
    return output;
  }
  output.push(Object.keys(arrays[0]));
  for (let object of arrays) {
    output.push(Object.values(object));
  }
  return output;
};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
