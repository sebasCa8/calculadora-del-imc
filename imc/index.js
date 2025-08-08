document.getElementById('imcForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);

    const imc = peso / (altura * altura);
    const imcRedondeado = imc.toFixed(2);
    let clasificacion = '';
    let recomendacion = '';

    if (imc < 18.5) {
        clasificacion = 'Peso bajo';
        recomendacion = 'vaya al medico para consultar que le dice.';
    } else if (imc >= 18.5 && imc < 24.9) {
        clasificacion = 'Peso normal';
        recomendacion = 'mantengase saludable, coma bien.';
    } else {
        clasificacion = 'Sobrepeso';
        recomendacion = 'no coma en exceso, haga ejercicio y vaya al medico.';
    }

    document.getElementById('imcValue').textContent = `IMC: ${imcRedondeado}`;
    document.getElementById('clasificacion').textContent = `Clasificacion: ${clasificacion}`;
    document.getElementById('recomendacion').textContent = recomendacion;
})