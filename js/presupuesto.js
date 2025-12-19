const form = document.forms.presupuesto;
const total = form.elements.total;

function calcular() {
    const prod = +form.querySelector('[name="producto"]:checked')?.value || 0;
    const plazo = +form.plazo.value || 1;
    const extras = [...form.querySelectorAll('[name="extras"]:checked')]
        .reduce((s, c) => s + +c.value, 0);
    const dto = plazo >= 6 ? 0.1 : 0;
    total.value = ((prod + extras) * (1 - dto)).toFixed(2) + ' €';
}

form.addEventListener('input', calcular);
form.addEventListener('submit', e => {
    if (!form.checkValidity() || !form.condiciones.checked) {
        e.preventDefault();
        alert('Completa todos los campos y acepta las condiciones.');
    }
});