const ESCRITOS_PATH = "./data/escritos.json";
let bancoEscritos = null;
let escritosPromise = null;

async function cargarEscritos() {
    if (bancoEscritos) return bancoEscritos;
    if (escritosPromise) return escritosPromise;
    escritosPromise = fetch(ESCRITOS_PATH, { cache: "default" })
        .then(response => {
            if (!response.ok) throw new Error("No se pudo cargar el banco de escritos.");
            return response.json();
        })
        .then(data => {
            if (data?.schemaVersion !== 1 || !Array.isArray(data.authors)) {
                throw new Error("El banco de escritos tiene un esquema inválido.");
            }
            bancoEscritos = data;
            return data;
        })
        .catch(error => { escritosPromise = null; throw error; });
    return escritosPromise;
}

function obtenerEscritosAutor(authorId) {
    return bancoEscritos?.authors?.find(item => item.authorId === authorId) || null;
}

function obtenerTextoEscrito(author, dayNumber) {
    return author?.dailyTexts?.find(item => Number(item.day) === Number(dayNumber)) || null;
}
