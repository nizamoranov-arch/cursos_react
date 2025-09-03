const addtwoNumbers = (a: number, b: number): number => {
  return a + b
};

const BasicFunction = () => {
    // Funcion para sumar dos numeros

    // Uso de la funcion en la interfaz
  return (
    <div>
      <h3>Funciones Clasicas</h3>
      <span>La suma de 17 y 25 es: {addtwoNumbers(17,25)}</span>
    </div>
  )
}

export default BasicFunction
