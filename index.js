const fs = require(`fs`);
const heros = fs.readFileSync('./heros.csv', 'utf8');

const herosArray = heros.split('\r\n')
const cabecera = herosArray[0].split(',');

const heroObject = herosArray.slice(1).map((fila) =>{
    const values = fila.split(',');

    const heroObj ={}
    cabecera.forEach((key, value) => {
        heroObj[key] = values[value];
    })
    return heroObj
});

fs.writeFile('trasnformado.json', JSON.stringify(heroObject), (error) =>{
    if(error){
        console.log('Fallaste: ', error)
    }
    console.log('File created')
});
