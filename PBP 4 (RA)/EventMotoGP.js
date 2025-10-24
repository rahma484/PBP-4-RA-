var motoGP = [
    {
        circuit: 'losail',
        location: 'Qatar',
        winner: {
            firstName: 'Andrea',
            LastName: 'Dovizioso',
            country: 'Italy'
        }
    },
    {
        circuit: 'Autodromo',
        location: 'Argentine',
        winner: {
            firstName: 'Cal',
            LastName: 'Crutchlow',
            country: 'UK'
        }
    },
    {
        circuit: 'De Jerez',
        location: 'Spain',
        winner: {
            firstName: 'Valentino',
            LastName: 'Rossi',
            country: 'Italy'
        }
    },
    {
        circuit: 'Mugello',
        location: 'Italy',
        winner: {
            firstName: 'Andrea',
            LastName: 'Dovizioso',
            country: 'Italy'
        }
    }
]

let result = {};
for (let i=0; i < motoGP.length; i++){
    let country = motoGP[i].winner.country;
    let name = motoGP[i].winner.firstName + " " + motoGP[i].winner.LastName;
    let location = motoGP[i].circuit +", "+ motoGP[i].location;


    if (!result[country]) {
        result[country] = {
            winningCircuit : [],
            totalWin: 0
        };
    }

let index = result[country].winningCircuit.length;
result[country].winningCircuit[index]={
    name: name,
    lokasipemenang: location 
};

result[country].totalWin++;
}

for (let country in result){
    console.log(`${country}:`);
    console.log("WinningCircuits: ");
    
    for (let j = 0; j < result[country].winningCircuit.length; j++){
        let pemenang = result[country].winningCircuit[j];
        console.log(`name: ${pemenang.name}, winlocation: (${pemenang.lokasipemenang})`);
    
    }
    console.log(`TotalWin: ${result[country].totalWin}`);
    console.log(`\n`);
}
