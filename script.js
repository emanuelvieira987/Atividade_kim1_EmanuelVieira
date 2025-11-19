
function q1() {
    let m = Number(document.getElementById("q1_metros").value);
    let cm = m * 100;
    document.getElementById("q1_result").innerText = `${m} m equivalem a ${cm} cm.`;
}


function q2() {
    let lado = Number(document.getElementById("q2_lado").value);
    let area = lado * lado;
    document.getElementById("q2_result").innerText = `Área: ${area} m²`;
}


function q3() {
    let vHora = Number(document.getElementById("q3_valorHora").value);
    let horas = Number(document.getElementById("q3_horas").value);
    let salario = vHora * horas;
    document.getElementById("q3_result").innerText = `Salário do mês: R$ ${salario.toFixed(2)}`;
}


function q4() {
    let f = Number(document.getElementById("q4_f").value);
    let c = (f - 32) * 5/9;
    document.getElementById("q4_result").innerText = `${f}°F equivalem a ${c.toFixed(2)}°C`;
}


function q5() {
    let n1 = Number(document.getElementById("q5_n1").value);
    let n2 = Number(document.getElementById("q5_n2").value);
    let real = Number(document.getElementById("q5_real").value);

    let resultado = `
a) O produto do dobro do primeiro com metade do segundo: ${(2*n1) * (n2/2)}
b) A soma do triplo do primeiro com o terceiro: ${(3*n1) + real}
c) O terceiro elevado ao cubo: ${real**3}
    `;

    document.getElementById("q5_result").innerText = resultado;
}


function q6() {
    let altura = Number(document.getElementById("q6_altura").value) / 100;
    let pesoIdeal = 22 * (altura * altura);
    document.getElementById("q6_result").innerText = `Peso ideal aproximado: ${pesoIdeal.toFixed(1)} kg`;
}


function q7() {
    let c = Number(document.getElementById("q7_c").value);
    let f = (c * 9/5) + 32;
    document.getElementById("q7_result").innerText = `${c}°C equivalem a ${f.toFixed(2)}°F`;
}


function q8() {
    let raio = Number(document.getElementById("q8_raio").value);
    let area = Math.PI * raio * raio;
    document.getElementById("q8_result").innerText = `Área: ${area.toFixed(2)} unidades²`;
}


function q9() {
    let n1 = Number(document.getElementById("q9_n1").value);
    let n2 = Number(document.getElementById("q9_n2").value);
    let n3 = Number(document.getElementById("q9_n3").value);
    let n4 = Number(document.getElementById("q9_n4").value);

    let media = (n1 + n2 + n3 + n4) / 4;
    document.getElementById("q9_result").innerText = `Média final: ${media.toFixed(2)}`;
}


function q10() {
    let a = Number(document.getElementById("q10_a").value);
    let b = Number(document.getElementById("q10_b").value);
    let soma = a + b;
    document.getElementById("q10_result").innerText = `Resultado: ${soma}`;
}
