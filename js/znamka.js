// Tabulka
const gradeCategories = [
    { subject: 'matematika', limit: [30, 50, 70, 85] },
    { subject: 'čeština', limit: [35, 50, 70, 85] },
    { subject: 'angličtina', limit: [40, 55, 70, 85] },
    { subject: 'informatika', limit: [30, 45, 60, 80] }
];
console.log(gradeCategories.find(function(obj) { return obj.subject === 'matematika'} ));
console.log(gradeCategories.find(obj => obj.subject === 'čeština'));


let person = {
    firstname: '',
    subject: '',
    points: 0,
    max: 0,
    onePercent: function(m) {
        return m / 100;
    },
    percent: function(p = this.points, m = this.max) {
        return (p / this.onePercent(m)).toFixed(2);
    },

    

    grade: function() {
        let percent = this.percent();
        let category = gradeCategories.find(obj => obj.subject === this.subject);
        if (percent > 100) return 'špatné zadání';
        if (percent === 'NaN') return 'špatné zadání';
        if (percent < category.limit[0]) return 'nedostatečný (5)';
        if ((percent >= category.limit[0]) && (percent < category.limit[1])) return 'dostatečný (4)';
        if ((percent >= category.limit[1]) && (percent < category.limit[2])) return 'dobrý (3)';
        if ((percent >= category.limit[2]) && (percent < category.limit[3])) return 'chvalitebný (2)';
        return 'výborný (1)';
    }
}

console.log(person.percent(15,20));
person.firstname = 'Ruda';
person.subject = 'matematika';
person.points = 17;
person.max = 20;
console.log(person);
console.log(person.percent());
console.log(person.grade());



document.getElementById('calc').addEventListener('click', function() {
    person.firstname = document.getElementById('firstname').value;
    person.subject = document.getElementById('subject').value;
    person.points = document.getElementById('points').value;
    person.max = document.getElementById('max').value;
    document.getElementById('result').innerHTML = `${person.firstname ? `${person.firstname}: ` : ''}${person.percent()} %, ${person.grade()}`;
});