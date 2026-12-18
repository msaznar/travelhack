# TravelHack

Guía de lifehacks para viajar por Europa con poco presupuesto.

- **Web:** https://travelhack-tawny.vercel.app
- **Repositorio:** https://github.com/msaznar/travelhack

## Por qué este tema

Elegí este tema porque, al preparar un viaje, la información está repartida entre páginas web y redes sociales. Muchas veces son vídeos muy largos, con datos que sobran, o consejos que no te solucionan nada. Por ejemplo, te recomiendan sitios para mirar el cambio de moneda, pero no puedes hacerlo ahí mismo.

Por eso quería hacer una web sencilla, que fuera al grano, con contenido útil y de acceso rápido.

## Tabla de planificación

| Requisito | Respuesta |
|---|---|
| Temática | Guía de lifehacks de viaje |
| Objetivo | Buscar y filtrar trucos de viaje por categorías, convertir euros a la moneda del destino, consultar precios por país y proponer trucos con un formulario |
| Target | Jóvenes de 18 a 30 años que viajan solos o con amigos y con poco presupuesto |
| Alcance | Europeo |
| Nombre del sitio | TravelHack |
| Logo del sitio | [assets/logo.svg](assets/logo.svg) |
| Paleta de colores | Primario: Indigo #3F51B5 (oscuro #303F9F, claro #C5CAE9). Acento: Orange #FF9800. Texto: #212121. Bordes: #BDBDBD |
| Nombre y URL API externa | Frankfurter: https://api.frankfurter.dev/v1/latest |
| Tipografía principal | Montserrat. H1: 32px, H2: 24px, H3: 18px |
| Tipografía secundaria | Open Sans. Párrafos: 16px |
| Repositorio GitHub | https://github.com/msaznar/travelhack |
| Despliegue Vercel | https://travelhack-tawny.vercel.app |

## Bocetos

| Móvil | Escritorio |
|---|---|
| ![Boceto para móvil](assets/boceto-mobile.jpg) | ![Boceto para escritorio](assets/boceto-desktop.jpg) |

## Cómo funciona la web

### Inicio
La portada imita una tarjeta de embarque y lleva a los lifehacks.

![Portada de TravelHack](assets/captura-inicio.png)

### Conversor de moneda
Pide el cambio del día a la API de Frankfurter. Mientras espera, muestra "Cargando...".

![Conversor con el resultado](assets/captura-conversor.png)

Si falla la conexión, avisa al usuario con un mensaje.

![Mensaje de error del conversor](assets/captura-error.png)

### Buscador y filtros
El buscador filtra las tarjetas con cada letra que se escribe.

![Búsqueda de la palabra hostal](assets/captura-buscador.png)

Los botones filtran por categoría y se pueden combinar con el buscador.

![Filtro de alojamiento](assets/captura-filtro.png)

### Precios por país
Tabla con precios orientativos de seis países. Fuente: Numbeo, diciembre de 2026.

![Tabla de precios](assets/captura-precios.png)

### Formulario
El navegador comprueba los campos. Al enviarlo sale un mensaje. Es una demo y no guarda los datos.

![Formulario enviado](assets/captura-formulario.png)

### Modo oscuro
La web recuerda la opción elegida gracias a `localStorage`.

![Modo oscuro](assets/captura-oscuro.png)

### Versión móvil
El diseño es Mobile-First. En el móvil, el menú se abre y se cierra con un botón.

![Menú abierto en el móvil](assets/captura-movil.png)

### Idioma
El botón EN/ES cambia entre la página en español y la página en inglés.

![Página en inglés](assets/captura-ingles.png)

## Cómo funciona el JavaScript

Todo el código está en `js/main.js`, separado por bloques. Las dos páginas usan el mismo archivo.

- **Idioma:** la función `traducir()` recibe un texto en español y otro en inglés. Mira el botón de idioma para saber en qué página está y devuelve el que toca.
- **Menú:** al pulsar el botón, se cambia la clase del menú para abrirlo o cerrarlo. Al elegir un enlace, se marca como activo y el menú se cierra.
- **Modo oscuro:** la función `ponerTema()` cambia la clase del `body`, y el CSS cambia los colores. La opción se guarda en `localStorage` para la próxima visita.
- **Conversor:** la función `convertir()` pide el cambio a la API con `fetch` y `async/await`, y lo multiplica por la cantidad. Si algo falla, el `catch` muestra un mensaje de error.
- **Buscador y filtros:** la función `filtrar()` recorre las tarjetas y deja a la vista las que coinciden con el texto y con la categoría. También actualiza el contador.
- **Formulario:** al enviarlo, `preventDefault()` evita que la página se recargue. Después sale el mensaje de gracias y se vacían los campos.

## Comprobaciones

### Validador W3C
El HTML y el CSS no tienen errores.

![Validación de index.html](assets/w3c-index.png)

![Validación de en.html](assets/w3c-en.png)

![Validación del CSS](assets/w3c-css.png)

### Navegadores
He probado la web en Chrome, Edge y Firefox.

![La web en Chrome](assets/navegador-chrome.png)

![La web en Edge](assets/navegador-edge.png)

![La web en Firefox](assets/navegador-firefox.png)

## Estructura del proyecto

```
travelhack/
├── index.html
├── en.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
```

## Lo que he aprendido

Lo que más me ha costado ha sido la parte de los bocetos porque soy bastante malo dibujando y me costó imaginarme cómo podría ser la visión general de la web, para ayudarme a hacerme a la idea de cómo lo podía hacer, estuve mirando webs y navegando un poco en webs de todo tipo para coger ideas. Lo que más tiempo me ha llevado sin duda ha sido redactar el HTML.

He aprendido a publicar una web y a utilizar el CSS. También he usado algunas cosas que no salen en los apuntes, porque hacían falta para el proyecto:

| Lenguaje | Qué he usado | Para qué |
|---|---|---|
| HTML | `required`, `min` y `type="email"` | Que el navegador compruebe los formularios |
| CSS | `:valid` e `:invalid` | Marcar en verde o en rojo los campos |
| CSS | `overflow-x` | Poder deslizar la tabla en el móvil |
| CSS | `scroll-margin-top` | Que la cabecera fija no tape los títulos |
| JavaScript | `className` y `style.display` | Abrir el menú, activar el modo oscuro y esconder tarjetas |
| JavaScript | `includes` y `toLowerCase` | Comparar textos en el buscador |
| JavaScript | `getItem` | Recordar el modo oscuro al volver a entrar |
| JavaScript | `toFixed` | Mostrar el dinero con dos decimales |

## Declaración de IA

He usado estas herramientas:

**Claude**
- Entender el enunciado y planificar los pasos.
- Dar ideas de temática, nombre, API y distribución de la página.
- Proponer el código HTML, CSS y JavaScript por bloques, con explicaciones.
- Revisar mi código, encontrar errores y probar la web.
- Guiarme con Git, GitHub y Vercel en el caso de que hubiera algo que no supiera hacer.
- Buscar los precios de la tabla.
- Traducir la web al inglés
- Redibujar el logo en SVG.
- Corregir las faltas ortográficas de este Readme.

**Nano Banana (Google)**
- Crear la imagen original del logo.