const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let contador = 0;
    for (const mutant of mutants) {
        if (mutant["power"] == power) contador++;
    }
    contador > 0 ? console.log(`Se ha/n encontrado ${contador} mutante/s con ese poder`) : console.log(`No se han encontrado mutantes con ese poder`);
}

findMutantByPower(mutants, "magnetism")