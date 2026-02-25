interface MongoId {
  $oid: string;
}

interface Codigos {
  number: number;
  string: string;
  boolean: boolean;
}

interface FechaObj {
  $date: string;
}

interface Respuesta {
  name: string;
  email: string;
  movie_id: MongoId;
  text: string;
  codes: Codigos;
  date: FechaObj;
}

export default Respuesta;
console.log("Respuesta interface defined successfully.");