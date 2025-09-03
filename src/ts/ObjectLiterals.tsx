interface Person {
  name: string;
  age: number;
  address:Address
}
interface Address {
  country: string;
  city: string;
  address?: string;
}

export const ObjectLiterals = () => {
  const person: Person = {
    name: 'Bruce',
    age: 43,
    address: {
      country: 'USA',
      city: 'New York',
    }
  };

  return (
    <div>
      <h3>Object Literals</h3>
      <span>Una serie de datos de objetos literales: </span>{`Name: ${person.name}, Age: ${person.age}, Country: ${person.address.country}, City: ${person.address.city}, Address: ${person.address.address ?? 'No address'}`}
    </div>
  )
}

