let studentsScore = [
    {
        name : 'Andi',
        Score: 90 
    },

    {
        name : 'Rudi',
        Score: 80 
    },
    {
        name : 'Dira',
        Score: 100
    },
]
let Score_tertinggi = 0;
let nama_tertinggi ="";

for(let i=0; i <studentsScore.length; i++) {
    if (studentsScore[i].Score > Score_tertinggi){
        Score_tertinggi = studentsScore[i].Score;
        nama_tertinggi = studentsScore[i].name;
    }
}

console.log(`nilai tertinggi: ${nama_tertinggi}, ${Score_tertinggi}`);
