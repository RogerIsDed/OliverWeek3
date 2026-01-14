/*
    Hi, the following tasks are created with an emphasis of making you use all the aspect of our basic syllabus (variables, conditionals, arrays, loops, functions and structures). 
    The tasks are not intended to be hard or time consuming. The intent is to give you the opportunity to create a beautiful solution, 
    think hard about naming and structure, think about how your code communicates when run, think really hard about what is actually being asked of you.
*/


/*
1. Daily Temperature Analyzer

    You are given an array of daily temperatures for one week.
    Loop through the array and count how many days were:
    *	below 5
    *	between 5 and 20
    *	above 20
	
    Store the counts in an object with meaningful property names.
    Write a function that returns a human-readable sentence summarizing the week (e.g. “There were 2 cold days, 3 mild days, and 2 warm days.”).
*/

const temperatures = JSON.parse(`[${document.querySelector("#temperatures").value}]`);

function analyzeTemperatures(temperatures) {
  const summary = {
    coldDays: 0,
    mildDays: 0,
    warmDays: 0,
  };

  for (let i = 0; i < temperatures.length; i++) {
    const temp = temperatures[i];

    if (temp < 5) {
      summary.coldDays++;
    } else if (temp <= 20) {
      summary.mildDays++;
    } else {
      summary.warmDays++;
    }
  }

  return `There were ${summary.coldDays} cold days, ${summary.mildDays} mild days, and ${summary.warmDays} warm days.`;
}

console.log(analyzeTemperatures(temperatures));

/*
2. Describe a lectureroom

    Create an object that represents a lectureroom. 
    The object should describe attributes like:
    * the room name
    * the number of students
    * whether the room has a projector
    * ....
	
    Create an array containing several lectureroom objects.
    Write a function that returns a sentence describing each lectureroom in natural language.
*/


const lectureRooms = [
  {
    name: "A3023",
    numberOfStudents: 50,
    hasProjector: true,
    hasWhiteboard: true,
    hasNaturalLight: true,
    floor: 3,
  },
  {
    name: "B2021",
    numberOfStudents: 18,
    hasProjector: false,
    hasWhiteboard: true,
    hasNaturalLight: false,
    floor: 2,
  },
  {
    name: "A3027",
    numberOfStudents: 40,
    hasProjector: true,
    hasWhiteboard: true,
    hasNaturalLight: false,
    floor: 3,
  },
];

function describeLectureRooms(rooms) {
  const descriptions = [];

  for (let i = 0; i < rooms.length; i++) {
    const room = rooms[i];

    const sentence =
      `Room ${room.name} is on floor ${room.floor} and has ${room.numberOfStudents} students. ` +
      `It ${room.hasProjector ? "has" : "does not have"} a projector, ` +
      `${room.hasWhiteboard ? "has" : "does not have"} a whiteboard, ` +
      `and ${
        room.hasNaturalLight ? "has" : "does not have"
      } access to natural light.`;

    descriptions.push(sentence);
  }

  return descriptions;
}

const roomDescriptions = describeLectureRooms(lectureRooms);
for (let i = 0; i < roomDescriptions.length; i++) {
  console.log(roomDescriptions[i]);
}






/*
3. Survey Result Interpreter

    Analyze responses from a short survey.
    Store numeric survey answers (1–5) in an array.
    * Loop through the answers and:
    * count how many are positive (4–5)
    * neutral (3)
    * negative (1–2)
    * Store the results in an object.
    *Write a function that returns a short interpretation of the results in plain language.

*/

const surveyData = JSON.parse(document.querySelector("#surveyData").value);


function interpretSurveyResults(data) {
  const result = {
    positive: 0,
    neutral: 0,
    negative: 0,
  };

  for (let i = 0; i < data.length; i++) {
    const answers = data[i];

    for (let j = 0; j < answers.length; j++) {
      const value = answers[j];

      if (value < 1 || value > 5) {
        continue;
      }

      if (value >= 4) {
        result.positive++;
      } else if (value === 3) {
        result.neutral++;
      } else {
        result.negative++;
      }
    }
  }

  let majority;

  if (result.positive > result.neutral && result.positive > result.negative) {
    majority = "positive";
  } else if (
    result.negative > result.positive &&
    result.negative > result.neutral
  ) {
    majority = "negative";
  } else if (
    result.neutral > result.positive &&
    result.neutral > result.negative
  ) {
    majority = "neutral";
  } else {
    majority = "mixed";
  }

  return (
    `The overall response is mostly ${majority}. ` +
    `There were ${result.positive} positive answers, ` +
    `${result.neutral} neutral answers, and ` +
    `${result.negative} negative answers.`
  );
}

console.log(interpretSurveyResults(surveyData));
