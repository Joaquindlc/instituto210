//1. configuracion de dimensiones del grafico SVG
const width = 600;
const height = 600;

const margin = { top: 40, right: 40, bottom: 40, left: 40 };

//2. Crear el elemento SVG dentro del contenedor HTML
const svg = d3.select("#canvas-container")
	.append("svg")
	.attr("width", width)
	.attr("height", height)
	.attr("class", "w-full h-auto max-w-[600px] bg-slate-50 rounded-xl shadow-inner border border-slate-100");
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
	.attr("class","text-slate-200 stroke-[0.5px]")
	.attr("transform", `translate(0, ${yScale(0)})`)
	.call(d3.axisBottom(xScale).tickSize(-height).tickFormat(""));

svg.append("g")
	.attr("class","text-slate-200 stroke-[0.5px]")
	.attr("transform", `translate(0, ${yScale(0)})`)
	.call(d3.axisBottom(xScale).tickSize(height).tickFormat(""));

svg.append("g")
	.attr("class", "text-slate-200 stroke-[0.5px]")
	.attr("transform", `translate(${xScale(0)}, 0)`)
	.call(d3.axisLeft(yScale).tickSize(-width).tickFormat(""));

svg.append("g")
	.attr("class", "text-slate-200 stroke-[0.5px]")
	.attr("transform", `translate(${xScale(0)}, 0)`)
	.call(d3.axisLeft(yScale).tickSize(width).tickFormat(""));


//5. Dibujar los ejes principales (X e Y que se cruzan en el 0,0 real)
svg.append("g")
	.attr("class", "text-slate-700 font-medium text-xs")
    .attr("transform", `translate(0, ${yScale(0)})`)
    .call(
        d3.axisBottom(xScale)
          .ticks(20)
          .tickFormat(d => d === 0 ? "" : d) // Si el valor es 0, retorna un string vacío
    );

svg.append("g")
	.attr("class", "axis")
	.attr("transform", `translate(${xScale(0)}, 0)`)
	.call(
		d3.axisLeft(yScale)
			.ticks(20)
			.tickFormat(d => d === 0 ? "" : d)		
		);

// 6. Ahora vamos a obtener dinamicamente los valores de m y b
const inputM = d3.select("#input-m");
const inputB = d3.select("#input-b");
const btnGraficar = d3.select("#btn-graficar");

// 7. PATH GENERATOR D3
const lineGenerator = d3.line()
		.x(d => xScale(d.x))
		.y(d => yScale(d.y))

// 8. Hook
function graficarFuncion(m, b, color = "#2563eb", limpiarPrevia = true) {
    // Si la opción está activa, borramos la recta dinámica anterior para que no se superpongan
    if (limpiarPrevia) {
        d3.selectAll(".linea-dinamica").remove();
    }

	const puntos = [];
	//Recorremos el eje x de -10 a 10 calculando cada punto donde (y = m.x + b)
	for (let x = -10; x <= 10; x += 0.5){
		puntos.push({ x: x, y: (m * x) + b});
	}

	//Inyectamos la nueva linea en el vector
	svg.append('path')
		.datum(puntos)
		.attr("class", "linea-funcion linea-dinamica")
		.attr("stroke", color)
		.attr("fill", "none")
		.attr("stroke-width", 3)
		.attr("d", lineGenerator);

}

// 9. EventListener: Captura de datos del formulario

btnGraficar.on("click", function(){
	const m = parseFloat(inputM.property("value"));
	const b = parseFloat(inputB.property("value"));

	//Validacion: si el usuario deja campos vacios o mete texto invalido
	if(isNaN(m) || isNaN(b)){
		alert("Por favor, ingresa numeros validos para la pendiente (m) y la ordenada (b).");
		return;
	}

	//Llamamos a la funcion con los parametros de la UI
	//Usamos un color llamativo para diferenciarla
	graficarFuncion(m ,b, "#4f46e5", true);

});

// 10. Inicializacion (Opcional): Cargar rectas iniciales 
// Hardcodeadas
const funcionesIniciales = [
    { m: 2,  b: 2, color: "#e63946" }, // y1
    { m: 1,  b: 2, color: "#457b9d" }, // y2
    { m: 0,  b: 2, color: "#2a9d8f" }, // y3 (Constante)
    { m: -2, b: 2, color: "#f4a261" }, // y4
    { m: -1, b: 2, color: "#9b5de5" }  // y5
];

// Las dibujamos pasando 'false' en el último parámetro para que se acumulen al inicio
funcionesIniciales.forEach(f => graficarFuncion(f.m, f.b, f.color, false));


