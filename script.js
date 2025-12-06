const students = [{
        name: 'John',
        score: 52
    }, {
        name: 'Rita',
        score: 65
    }, {
        name: 'Henry',
        score: 89
    }, {
        name: 'Silas',
        score: 53
    }, {
        name: 'Peter',
        score: 59
    }, {
        name: 'Mary',
        score: 57.5
    }
]

(function updateStudentGrade(students = []) {
    for(let student of students) {
        let score = student.score;
        student.grade = getGradeForAScore(score)
    }
})();

function getGradeForAScore(score) {
    if (score > 70)
        return 'A';
    else if (score > 60)
        return 'B';
    else if (score > 50)
        return 'C';
    else
        return 'D';
}

function printStudentsProfile(){
	let text = '';
	for(let student of students){
		 text += `<p style="border: 2px solid #ccc; border-radius: 10px; padding: 10px; margin: 10px 0;">
                    Name: ${student.name}, 
                    Score: ${student.score}, 
                    Grade: ${student.grade}
                 </p>`;
		}
	document.getElementById('displayStudentsProfile').innerHTML = text;
}
