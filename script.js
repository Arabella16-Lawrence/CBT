let answers = {
  q1:"b", q2:"c", q3:"b", q4:"b", q5:"c", q6:"c", q7:"c", q8:"c", q9:"c", q10:"b",
  q11:"b", q12:"b", q13:"c", q14:"b", q15:"c", q16:"b", q17:"c", q18:"c", q19:"b", q20:"b",
  q21:"b", q22:"b", q23:"b", q24:"b", q25:"b", q26:"a", q27:"b", q28:"a", q29:"b", q30:"a",
  q31:"b", q32:"a", q33:"b", q34:"b", q35:"c", q36:"d", q37:"a", q38:"a", q39:"b", q40:"c",
  q41:"b", q42:"a", q43:"b", q44:"b", q45:"b", q46:"c", q47:"c", q48:"b", q49:"b", q50:"b"
};

function submitQuiz() {
  let score = 0;
  let total = document.querySelectorAll(".question").length;

  for (let question in answers) {
    let selected = document.querySelector('input[name="' + question + '"]:checked');

    if (selected !== null && selected.value === answers[question]) {
      score = score + 1;
    }
  }

  let percentage = (score / total) * 100;

  if (percentage >= 60) {
    alert("YOU PASSED! You got " + score + " out of " + total + " which is " + percentage + "%. Well done!");
  } else {
    alert("YOU FAILED! You got " + score + " out of " + total + " which is " + percentage + "%. You need at least 60% to pass. Do better next time");
  }
}