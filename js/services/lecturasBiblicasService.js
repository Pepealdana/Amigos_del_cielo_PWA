/* ==========================================
   LECTURAS BÍBLICAS PARA LAS NOVENAS
   Guías de lectura y meditación.
   No reproduce traducciones bíblicas protegidas:
   identifica el pasaje y ofrece una síntesis editorial.
========================================== */

const LECTURAS_BIBLICAS = [
    { keys: ["misericordia", "compasion", "perdon", "reconciliacion"], book: "Lucas", passage: "10,25-37", focus: "Jesús enseña que el prójimo no es una idea abstracta: es la persona concreta cuya necesidad encontramos en el camino. La misericordia se demuestra acercándose, cuidando y comprometiéndose.", question: "¿A quién puedo acercarme hoy con una ayuda concreta?" },
    { keys: ["caridad", "amor", "fraternidad", "amistad"], book: "1 Juan", passage: "4,7-21", focus: "El amor cristiano nace de Dios y se hace visible en la manera de tratar a los demás. No basta afirmar que amamos: la relación con Dios debe transformar nuestras relaciones.", question: "¿Qué gesto verificable puede expresar hoy mi amor por otra persona?" },
    { keys: ["servicio", "servir", "apostolado", "mision", "evangelizacion", "celo apostolico"], book: "Marcos", passage: "10,35-45", focus: "Jesús presenta el servicio como el camino de quien desea seguirlo. La autoridad y los dones no son instrumentos para imponerse, sino oportunidades para ponerse al servicio.", question: "¿Qué responsabilidad puedo asumir sin buscar reconocimiento?" },
    { keys: ["fe", "fidelidad", "confianza", "esperanza", "abandono", "providencia"], book: "Hebreos", passage: "11,1-6", focus: "La fe orienta la vida hacia Dios incluso cuando todavía no vemos el resultado. No elimina las preguntas, pero permite caminar con confianza y actuar con fidelidad.", question: "¿Qué paso bueno puedo dar aunque todavía no tenga todas las respuestas?" },
    { keys: ["oracion", "contemplacion", "silencio", "adoracion", "vida interior"], book: "Mateo", passage: "6,5-13", focus: "Jesús invita a una oración sincera, sin exhibición, que reconoce a Dios como Padre y ordena las necesidades cotidianas alrededor de su voluntad.", question: "¿Cómo puedo reservar hoy un tiempo real de oración sin distracciones?" },
    { keys: ["perseverancia", "fortaleza", "valentia", "constancia", "prueba"], book: "Romanos", passage: "5,1-5", focus: "La esperanza cristiana no niega el sufrimiento. La prueba puede ejercitar la perseverancia y fortalecer una esperanza que no depende únicamente de las circunstancias.", question: "¿Qué actitud necesito sostener para no abandonar el bien?" },
    { keys: ["humildad", "sencillez", "pobreza", "desprendimiento"], book: "Filipenses", passage: "2,1-11", focus: "El camino de Jesús es el de la humildad y la entrega. La grandeza cristiana no consiste en ponerse por encima de los demás, sino en aprender a servir.", question: "¿En qué situación necesito dejar de buscar el primer lugar?" },
    { keys: ["paz", "unidad", "reconciliacion", "no violencia"], book: "Mateo", passage: "5,1-12", focus: "Las bienaventuranzas describen una forma de vivir que busca la justicia, la misericordia y la paz. La felicidad que propone Jesús no depende del poder ni de la venganza.", question: "¿Qué decisión puede ayudar a reducir un conflicto en mi entorno?" },
    { keys: ["justicia", "dignidad", "respeto", "integridad", "verdad"], book: "Miqueas", passage: "6,6-8", focus: "La vida fiel a Dios se reconoce por la justicia, la misericordia y la humildad. La práctica religiosa no sustituye el compromiso con el bien y con la dignidad de las personas.", question: "¿Qué situación requiere que actúe con mayor justicia y coherencia?" },
    { keys: ["discernimiento", "sabiduria", "busqueda de la verdad", "estudio", "formacion"], book: "Santiago", passage: "1,5-8 y 19-25", focus: "La sabiduría se pide a Dios y se demuestra escuchando con atención y llevando la Palabra a la práctica. Conocer el bien exige convertirlo en decisiones.", question: "¿Qué decisión debo examinar con calma y llevar después a la práctica?" },
    { keys: ["vocacion", "disponibilidad", "llamada", "entrega"], book: "1 Samuel", passage: "3,1-10", focus: "La vocación comienza con la disposición a escuchar. Samuel aprende a reconocer la llamada y a responder con apertura.", question: "¿Qué necesito silenciar para escuchar mejor y responder con responsabilidad?" },
    { keys: ["alegria", "gratitud", "alabanza"], book: "Lucas", passage: "1,39-56", focus: "María reconoce la acción de Dios y responde con alabanza. La alegría cristiana no es superficial: nace de descubrir que Dios acompaña la historia y sostiene a los pequeños.", question: "¿Qué motivo concreto tengo hoy para agradecer y compartir esperanza?" },
    { keys: ["pureza", "castidad", "cuidado del corazon"], book: "Mateo", passage: "5,8 y 27-30", focus: "Jesús invita a una limpieza interior que alcanza las intenciones y la mirada. La pureza no reduce a las personas a objetos: reconoce su dignidad.", question: "¿Qué hábito o mirada debo ordenar para tratar a todos con dignidad?" },
    { keys: ["responsabilidad", "trabajo", "deber", "diligencia"], book: "Colosenses", passage: "3,12-17 y 23-24", focus: "La vida cotidiana puede convertirse en servicio a Dios cuando se realiza con responsabilidad, gratitud y respeto por los demás.", question: "¿Qué tarea pendiente puedo realizar hoy con cuidado y buena voluntad?" },
    { keys: ["familia", "amor filial", "educacion", "acompanamiento"], book: "Efesios", passage: "6,1-4", focus: "Las relaciones familiares requieren respeto, cuidado y una educación que no humille ni provoque. La autoridad debe ayudar a crecer.", question: "¿Qué conversación o gesto puede fortalecer hoy un vínculo familiar?" },
    { keys: ["enfermo", "salud", "cuidado", "hospitalidad", "acogida"], book: "Mateo", passage: "25,31-46", focus: "Jesús se identifica con quienes tienen hambre, sed, enfermedad o están solos. El servicio al vulnerable tiene un valor espiritual concreto.", question: "¿Cómo puedo acompañar a una persona vulnerable sin invadir su dignidad?" },
    { keys: ["eucaristia", "comunion"], book: "1 Corintios", passage: "11,23-29", focus: "La Eucaristía recuerda la entrega de Cristo y llama a vivir en comunión. No puede separarse del reconocimiento y cuidado de los hermanos.", question: "¿Qué cambio en mi trato hacia los demás debe nacer de mi vida eucarística?" },
    { keys: ["maria", "madre de dios", "rosario"], book: "Lucas", passage: "1,26-38", focus: "María escucha, pregunta y responde con libertad y confianza. Su disponibilidad no es pasividad: es una decisión consciente de colaborar con Dios.", question: "¿Qué respuesta concreta puedo dar al bien que hoy reconozco?" },
    { keys: ["martirio", "testimonio", "sacrificio"], book: "1 Pedro", passage: "3,13-17", focus: "El testimonio cristiano exige mantener la esperanza y actuar con respeto, incluso ante la oposición. La fidelidad no justifica el odio ni la violencia.", question: "¿Cómo puedo defender mis convicciones sin agredir ni despreciar a nadie?" },
    { keys: ["miedo", "luz", "claridad"], book: "Juan", passage: "8,12 y 12,35-36", focus: "Jesús se presenta como luz para el mundo. Caminar en esa luz implica revisar las propias decisiones y abandonar aquello que conduce a la oscuridad.", question: "¿Qué aspecto de mi vida necesita mayor verdad y claridad?" },
    { keys: ["creacion", "ecologia", "naturaleza"], book: "Génesis", passage: "2,4-15", focus: "La creación es presentada como un don que debe ser cultivado y cuidado. La responsabilidad humana no es destruir ni apropiarse sin medida, sino custodiar.", question: "¿Qué acción concreta puedo realizar para cuidar la creación?" },
    { keys: ["mision", "pueblos", "universalidad"], book: "Mateo", passage: "28,16-20", focus: "La misión nace del encuentro con Cristo y se realiza acompañando, enseñando y haciendo discípulos. No se reduce a hablar: incluye vivir lo que se anuncia.", question: "¿A quién puedo acercar al Evangelio mediante mi ejemplo y servicio?" },
    { keys: ["penitencia", "conversion", "cambio de vida"], book: "Lucas", passage: "19,1-10", focus: "El encuentro con Jesús mueve a Zaqueo a cambiar sus decisiones y reparar el daño. La conversión se verifica en frutos concretos.", question: "¿Qué debo corregir o reparar para que mi cambio sea verdadero?" },
    { keys: ["intercesion", "difuntos", "sufrimiento"], book: "Romanos", passage: "8,18-27", focus: "La esperanza cristiana acompaña el sufrimiento y la fragilidad. El Espíritu sostiene incluso cuando no encontramos palabras para orar.", question: "¿Por quién necesito orar hoy y qué gesto de acompañamiento puedo ofrecer?" },
    { keys: ["perdon", "reconciliacion"], book: "Mateo", passage: "18,21-35", focus: "El perdón recibido de Dios llama a abandonar el deseo de venganza. Perdonar no significa negar el daño ni renunciar a buscar justicia y protección.", question: "¿Qué paso prudente puede abrir un camino de reconciliación?" }
];

const LECTURAS_POR_SANTO = {
    "san-agustin-de-hipona": { book: "Lucas", passage: "15,11-32", focus: "La parábola del padre misericordioso ilumina el camino de regreso, la conversión y la alegría de ser recibido por Dios.", question: "¿Qué necesito reconocer y entregar para volver a Dios?" },
    "san-benito-abad": { book: "Mateo", passage: "6,25-34", focus: "Jesús enseña a ordenar las preocupaciones y buscar primero el Reino. La estabilidad espiritual crece cuando la oración, el trabajo y la vida comunitaria tienen un lugar justo.", question: "¿Qué desorden cotidiano puedo corregir para buscar primero a Dios?" },
    "san-francisco-de-asis": { book: "Mateo", passage: "10,7-10", focus: "La misión de los discípulos se vive con sencillez y confianza, sin convertir los bienes en el centro de la vida.", question: "¿Qué puedo compartir para vivir con mayor libertad y fraternidad?" },
    "san-ignacio-de-loyola": { book: "Romanos", passage: "12,1-2", focus: "Pablo invita a renovar la mente para reconocer la voluntad de Dios. El discernimiento requiere examinar los deseos y orientar las decisiones hacia el bien.", question: "¿Qué deseo necesita ser examinado antes de tomar una decisión?" },
    "san-juan-bosco": { book: "1 Corintios", passage: "13,1-13", focus: "La caridad paciente y concreta es el fundamento de toda tarea educativa. Acompañar a los jóvenes exige respeto, cercanía y esperanza.", question: "¿Cómo puedo corregir o acompañar sin humillar?" },
    "santa-clara-de-asis": { book: "Lucas", passage: "12,22-34", focus: "Jesús invita a vivir sin quedar dominados por la acumulación. La pobreza evangélica libera para amar y poner el corazón en Dios.", question: "¿Qué apego me impide vivir con mayor libertad?" },
    "san-oscar-romero": { book: "Isaías", passage: "1,16-18 y 21-27", focus: "La fe exige defender al oprimido y buscar la justicia. La voz profética debe conducir a la conversión, no al odio.", question: "¿Qué acción concreta puede proteger la dignidad de alguien vulnerable?" },
    "san-jose-sanchez-del-rio": { book: "Juan", passage: "15,18-21 y 26-27", focus: "Jesús prepara a sus discípulos para la oposición y les promete el auxilio del Espíritu. El testimonio se sostiene en la fidelidad, no en la violencia.", question: "¿Cómo puedo permanecer fiel a mis convicciones con respeto y paz?" },
    "santa-teresita-de-lisieux": { book: "Mateo", passage: "18,1-5", focus: "Jesús coloca a los pequeños en el centro y enseña a recibir el Reino con sencillez. La pequeñez espiritual no es desprecio de uno mismo, sino confianza y amor en lo cotidiano.", question: "¿Qué pequeño acto de amor puedo realizar hoy sin buscar reconocimiento?" },
    "san-francisco-javier": { book: "Hechos", passage: "13,1-5 y 44-49", focus: "La misión cristiana nace de una comunidad que ora y envía. El anuncio exige disponibilidad, trabajo compartido y respeto por quienes reciben el mensaje.", question: "¿Qué puedo hacer para servir más allá de mi círculo habitual?" },
    "san-patricio": { book: "Hechos", passage: "9,1-22", focus: "La conversión de Pablo muestra que Dios puede transformar una vida y orientar sus capacidades hacia una misión nueva.", question: "¿Qué parte de mi historia puede convertirse en servicio?" },
    "santa-monica": { book: "Lucas", passage: "18,1-8", focus: "La parábola invita a perseverar en la oración sin desesperar. La confianza no consiste en controlar los resultados, sino en permanecer fieles.", question: "¿Por quién necesito seguir orando con paciencia y respeto por su libertad?" },
    "santa-marta-de-betania": { book: "Juan", passage: "11,17-27", focus: "Marta expresa su dolor y también su fe en Jesús. La confianza cristiana puede convivir con las preguntas y el sufrimiento.", question: "¿Qué dolor puedo presentar a Cristo con sinceridad?" },
    "santa-teresa-de-avila": { book: "Lucas", passage: "10,38-42", focus: "El encuentro de Jesús con Marta y María invita a integrar el servicio y la escucha, sin perder el centro de la vida espiritual.", question: "¿Qué necesito ordenar para escuchar mejor a Dios?" },
    "santa-teresa-de-calcuta": { book: "Mateo", passage: "25,31-46", focus: "Cristo se hace cercano en quienes sufren. El amor se concreta en acciones pequeñas, constantes y respetuosas.", question: "¿A quién puedo servir hoy con una acción sencilla y real?" },
    "san-maximiliano-maria-kolbe": { book: "Juan", passage: "15,9-17", focus: "Jesús llama a permanecer en su amor y a amar como Él. La entrega cristiana busca el bien del otro y rechaza el odio.", question: "¿Qué gesto de amor puede romper hoy una cadena de hostilidad?" },
    "san-alberto-hurtado": { book: "Santiago", passage: "2,14-18", focus: "La fe se vuelve visible cuando responde a necesidades concretas. Las obras no compran el amor de Dios: expresan una fe viva.", question: "¿Qué necesidad cercana puedo atender con responsabilidad?" },
    "beata-clara-fey": { book: "Marcos", passage: "10,13-16", focus: "Jesús recibe y bendice a los niños. Educar y acompañar exige reconocer su dignidad y ofrecerles cuidado, respeto y esperanza.", question: "¿Qué necesita un niño o joven de mi entorno para crecer con dignidad?" },
    "beata-chiara-luce-badano": { book: "Juan", passage: "15,9-17", focus: "Permanecer en el amor de Cristo transforma la amistad, la alegría y la manera de atravesar la prueba.", question: "¿Cómo puedo convertir hoy mi amistad en una forma concreta de amor?" },
    "beato-ceferino-namuncura": { book: "Lucas", passage: "2,41-52", focus: "Jesús crece en sabiduría y responsabilidad. La formación puede convertirse en preparación para servir sin renunciar a las propias raíces.", question: "¿Qué aprendizaje puedo poner al servicio de mi comunidad?" },
    "beata-laura-vicuna": { book: "Lucas", passage: "2,41-52", focus: "La vida de Jesús en familia recuerda el valor del crecimiento, la fidelidad y el cuidado de los vínculos.", question: "¿Cómo puedo buscar el bien de quienes amo sin dejar de cuidar mi dignidad?" },
    "beata-guadalupe-ortiz-de-landazuri": { book: "Colosenses", passage: "3,12-17 y 23-24", focus: "La vida cotidiana y el trabajo pueden vivirse con unidad interior, generosidad y sentido de servicio.", question: "¿Cómo puedo realizar mi trabajo de hoy con mayor amor y responsabilidad?" },
    "beato-michael-mcgivney": { book: "Gálatas", passage: "6,2-10", focus: "La comunidad cristiana está llamada a llevar las cargas unos de otros y a no cansarse de hacer el bien.", question: "¿Qué carga de otra persona puedo ayudar a llevar?" },
    "beato-padre-marianito": { book: "Lucas", passage: "4,16-21", focus: "La misión de Jesús se dirige especialmente a quienes necesitan liberación, consuelo y esperanza. La pastoral se vuelve cercana cuando escucha las necesidades reales.", question: "¿Qué persona necesita hoy una palabra de esperanza y una ayuda concreta?" },
    "beato-fulton-j-sheen": { book: "1 Pedro", passage: "3,15-16", focus: "La razón de la esperanza cristiana se comunica con respeto y buena conciencia. La claridad del mensaje debe ir unida a la caridad.", question: "¿Cómo puedo explicar mis convicciones con claridad y respeto?" }
};

function obtenerLecturaBiblica(novena, dia) {
    if (!novena || !dia) return null;
    const id = String(novena.id || "");
    const normalize = value => String(value || "").toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const virtue = normalize(dia.virtue);
    const title = normalize(dia.title);
    const theme = normalize(dia.theme);
    const search = virtue + " " + title + " " + theme;
    const specific = LECTURAS_POR_SANTO[id];
    let selected = (Number(dia.day) === 1 ? specific : null) || LECTURAS_BIBLICAS.find(item =>
        item.keys.some(key => search.includes(key))
    );
    if (!selected) {
        selected = {
            book: "Juan",
            passage: "15,1-11",
            focus: "Jesús invita a permanecer unidos a Él para dar fruto. La vida cristiana no se sostiene solo con esfuerzo individual: necesita una relación viva con Cristo que transforme las decisiones y las obras.",
            question: "¿Qué hábito puede ayudarme a permanecer unido a Cristo y dar fruto en mi vida cotidiana?"
        };
    }
    return {
        label: "Palabra de Dios",
        book: selected.book,
        passage: selected.passage,
        focus: selected.focus,
        question: selected.question,
        reference: ["Mateo", "Marcos", "Lucas", "Juan"].includes(selected.book)
            ? "Evangelio según " + ({
                Mateo: "san Mateo",
                Marcos: "san Marcos",
                Lucas: "san Lucas",
                Juan: "san Juan"
            })[selected.book] + " " + selected.passage
            : selected.book + " " + selected.passage
    };
}
