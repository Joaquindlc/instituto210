//1. configuracion de dimensiones del grafico SVG
const width = 600;
const height = 600;

const margin = { top: 40, right: 40, bottom: 40, left: 40 };

//2. Crear el elemento SVG dentro del contenedor HTML
const svg = d3.select("#canvas-container")
	.append("svg")
	.attr("width", width)
	.attr("height", height);
//3. Definimos las escalas (Mapeo matematico -10 a 10 hacia niveles de pantalla)
// El dominio es el rango matematico tradicional. EL rangoson los pixeles en pantalla
const xScale = d3.scaleLinear()
	.domain([-10, 10])
	.range([margin.left, width - margin.left]);

const yScale = d3.scaleLinear()
	.domain([-10, 10])
	.range([height - margin.bottom, margin.top]); //Invertido para que Y crezca hacia

//4. DIbujar la cuadricula de fondo (GRID)
svg.append("g")
	.attr("class", "grid")
	.attr("transform", `translate(0, ${yScale(0)})`)
	.call(d3.axisBottom(xScale).tickSize(-height).tickFormat(""));

svg.append("g")
	.attr("class", "grid")
	.attr("transform", `translate(${xScale(0)}, 0)`)
	.call(d3.axisLeft(yScale).tickSize(-width).tickFormat(""));

//5. Dibujar los ejes principales (X e Y que se cruzan en el 0,0 real)
svg.append("g")
	.attr("class", "axis")
	.attr("transform", `translate(0, ${yScale(0)})`)
	.call(d3.axisBottom(xScale).ticks(20));

svg.append("g")
	.attr("class", "axis")
	.attr("transform", `translate(${xScale(0)}, 0)`)
	.call(d3.axisLeft(yScale).ticks(20));


//6. Definir las funciones del pizarron y sus colores
const funciones = [
    { id: "y1", color: "#e63946", ecuacion: (x) => 2 * x + 2 },
    { id: "y2", color: "#457b9d", ecuacion: (x) => x + 2 },
    { id: "y3", color: "#2a9d8f", ecuacion: (x) => 2 }, // Constante
    { id: "y4", color: "#f4a261", ecuacion: (x) => -2 * x + 2 },
    { id: "y5", color: "#9b5de5", ecuacion: (x) => -x + 2 }
];

//7. Generador de caminos(PATH GENERATOR) de D3
const lineGenerator = d3.line()
	.x(d => xScale(d.x))
	.y(d => yScale(d.y));

//8. Generar los puntos y dibujar cada recta en el SVG
funciones.forEach(funcion => {
	const puntos = [];
	//Recorremos el eje x de -10 a 10 calcualndo cada punto
	for (let x = -10; x <= 10; x += 0.5) {
		puntos.push({ x: x, y: funcion.ecuacion(x)});
	}

	// Inyectamos la linea del SVG
	svg.append('path')
		.datum(puntos)
		.attr("class", "linea-funcion")
		.attr("stroke", funcion.color)
		.attr("d", lineGenerator);
});
