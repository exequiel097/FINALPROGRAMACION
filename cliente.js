async function pedirAnimales() {
  const respuesta = await fetch("http://localhost:3000/animales");
  const datos = await respuesta.json();
  console.log("Animales recibidos:", datos);
}

pedirAnimales();
