
export const BasicTypes = () => {
    const name: string = 'Fernando';
    const age:  number = 35;
    const isActive = false;
    const powers: string[] = ['Nuevo poder', 'Otro poder', 'Un poder mas', 'Poder final'];
    const hero: {
        name: string;
        age: number;
        isActive?: boolean;
        powers: string[];
    } = {
        name: 'Spiderman',
        age: 35,
        isActive: true,
        powers: ['Web', 'Strength', 'Agility']
    };
  return (
    <div>
      nose que poner
      <br />
      {name} - {age} - {isActive ? 'Esta vaina esta activo xdxdxd' : 'No esta activo '}
      <br />
      {powers.join(', ')} {hero.name} - {hero.age} - {hero.isActive ? 'Active' : 'Inactive'} - {hero.powers.join(', ')}
    </div>
  )
}

export default BasicTypes
