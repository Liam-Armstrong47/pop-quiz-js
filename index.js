alert("Welcome to the POP-Quiz!");

let score = 0;

const question1 = prompt(`What was Calvin Johnson's jersey number in Detroit?
  [1]88
  [2]18
  [3]81
  `);

let userAnswer = Number(question1);

if (userAnswer === 3) score += 1;
if (Number.isNaN(userAnswer)) alert("Must pick a number");
if (userAnswer < 1 || userAnswer > 3)
  alert("Must pick a number between 1 and 3");
{
}
if (userAnswer === 3) alert("Correct!");
{
}
if (userAnswer === 1 || userAnswer === 2) alert("Incorrect!");

const question2 = prompt(`Who was the first official director of the FBI?
  [1]J Edgar Hoover
  [2]George Washington
  [3]Dolly Parton
  `);

userAnswer = Number(question2);

if (userAnswer === 1) score += 1;
if (Number.isNaN(userAnswer)) alert("Must pick a number");
if (userAnswer < 1 || userAnswer > 3)
  alert("Must pick a number between 1 and 3");
{
}
if (userAnswer === 1) alert("Correct!");
{
}
if (userAnswer === 2 || userAnswer === 3) alert("Incorrect!");

const question3 = prompt(`What era did Banksy begin his art career
  [1] late 1870s
  [2] early 1990s
  [3] late 2000s
`);
userAnswer = Number(question3);

if (userAnswer === 2) score += 1;
if (Number.isNaN(userAnswer)) alert("Must pick a number");
if (userAnswer < 1 || userAnswer > 3)
  alert("Must pick a number between 1 and 3");
{
}
if (userAnswer === 2) alert("Correct!");
{
}
if (userAnswer === 1 || userAnswer === 3) alert("Incorrect!");
{
}

if (score === 0) alert("Sorry! your score was 0 out of 3");
if (score === 1) alert("Nice Try! your score was 1 out of 3");
if (score === 2) alert("Not Bad! your score was 2 out of 3");
if (score === 3) alert("Great Job! you went 3 for 3!");

console.log(`SCORE:`, score);
