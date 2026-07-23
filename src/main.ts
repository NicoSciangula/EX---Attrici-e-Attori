type Person = {
  readonly id: number;
  readonly name: string;
  birth_year: number;
  death_year?: number;
  biography: string;
  image: string;
};

type Actress = Person & {
  most_famous_movies: [string, string, string];
  awards: string;
  nationality:
    | "American"
    | "British"
    | "Australian"
    | "Israeli-American"
    | "South African"
    | "French"
    | "Indian"
    | "Israeli"
    | "Spanish"
    | "South Korean"
    | "Chinese";
};

function isActress(data: unknown): data is Actress {
  return (
    typeof data === "object" &&
    data !== null &&
    "id" in data &&
    typeof data.id === "number" &&
    "name" in data &&
    typeof data.name === "string" &&
    "birth_year" in data &&
    typeof data.birth_year === "number" &&
    "biography" in data &&
    typeof data.biography === "string" &&
    "image" in data &&
    typeof data.image === "string" &&
    "most_famous_movies" in data &&
    Array.isArray(data.most_famous_movies) &&
    data.most_famous_movies.length === 3 &&
    data.most_famous_movies.every((m) => typeof m === "string") &&
    "awards" in data &&
    typeof data.awards === "string" &&
    "nationality" in data &&
    typeof data.nationality === "string" &&
    [
      "American",
      "British",
      "Australian",
      "Israeli-American",
      "South African",
      "French",
      "Indian",
      "Israeli",
      "Spanish",
      "South Korean",
      "Chinese",
    ].includes(data.nationality)
  );
}

async function getActress(id: number): Promise<Actress | null> {
  try {
    const response = await fetch(`http://localhost:3333/actresses/${id}`);

    const dataResponse: unknown = await response.json();

    if (!isActress(dataResponse)) {
      throw new Error("Formato non valido");
    }
    return dataResponse;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
    }
    return null;
  }
}

getActress(1).then((data) => console.log(data));

async function getAllActress(): Promise<Actress[]> {
  try {
    const response = await fetch("http://localhost:3333/actresses");

    const dataResponse: unknown = await response.json();

    if (!Array.isArray(dataResponse)) {
      throw new Error("Formato non valido, deve essere un array");
    }
    const validActress = dataResponse.filter(isActress);
    return validActress;
  } catch (err) {
    if (err instanceof Error) {
      console.error("Errore get", err);
    }
    return [];
  }
}

getAllActress().then((res) => console.log(res));

async function getActresses(ids: number[]): Promise<(Actress | null)[]> {
  try {
    const promises = ids.map((id) => getActress(id));
    return await Promise.all(promises);
  } catch (err) {
    if (err instanceof Error) {
      console.error("Errore get", err);
    }
    return [];
  }
}

getActresses([1, 2, 3, 4]).then((res) => console.log(res));
