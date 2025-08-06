/* -------------- registros.js -------------- */
import { supabase } from './supabase.js';

/* ELEMENTOS DEL DOM ----------------------------------------------------- */
const tbody           = document.querySelector('#tabla-registros tbody');
const selectActividad = document.querySelector('select[name="actividad"]');
const form            = document.getElementById('form-nuevo');

/* 1 · CARGAR OPCIONES DEL SELECT ---------------------------------------- */
async function cargarOpcionesActividad() {
  const { data, error } = await supabase
    .from('actividades')
    .select('id, nombre')
    .order('nombre', { ascending: true });

  if (error) {
    console.error('Error cargando actividades:', error);
    return;
  }

  selectActividad.innerHTML =
    `<option value="" disabled selected>Selecciona…</option>` +
    data.map(a => `<option value="${a.id}">${a.nombre}</option>`).join('');
}
await cargarOpcionesActividad();

/* 2 · LEER REGISTROS ----------------------------------------------------- */
async function cargarRegistros() {
  const { data, error } = await supabase
    .from('registros_diarios')
    .select(`
      id,
      fecha,
      duracion_min,
      descripcion,
      actividades (
        nombre,
        categorias_actividad ( nombre )
      )
    `)
    .order('fecha', { ascending: false });

  if (error) {
    console.error('Error leyendo registros:', error);
    return;
  }

  tbody.innerHTML = data.map(r => `
    <tr>
      <td>${r.fecha}</td>
      <td>${r.actividades.nombre}</td>
      <td>${r.actividades.categorias_actividad.nombre}</td>
      <td>${r.duracion_min}</td>
      <td>${r.descripcion ?? ''}</td>
      <td>
        <button data-id="${r.id}" class="edit">✏️</button>
        <button data-id="${r.id}" class="delete">🗑️</button>
      </td>
    </tr>`).join('');
}
await cargarRegistros();

/* 3 · CREAR REGISTRO ----------------------------------------------------- */
form.addEventListener('submit', async e => {
  e.preventDefault();

  const { error } = await supabase.from('registros_diarios').insert({
    actividad_id : form.actividad.value,
    fecha        : form.fecha.value,
    duracion_min : form.duracion.value,
    descripcion  : form.descripcion.value
  });

  if (error) {
    alert(error.message);
    return;
  }

  form.reset();
  await cargarRegistros();
});

/* 4 · ACTUALIZAR REGISTRO ----------------------------------------------- */
tbody.addEventListener('click', async e => {
  if (!e.target.classList.contains('edit')) return;

  const id       = e.target.dataset.id;
  const duracion = prompt('Nueva duración (min):');
  if (!duracion) return;

  const { error } = await supabase
    .from('registros_diarios')
    .update({ duracion_min: duracion })
    .eq('id', id);

  if (error) alert(error.message);
  await cargarRegistros();
});

/* 5 · ELIMINAR REGISTRO -------------------------------------------------- */
tbody.addEventListener('click', async e => {
  if (!e.target.classList.contains('delete')) return;
  if (!confirm('¿Eliminar registro?')) return;

  const id = e.target.dataset.id;
  const { error } = await supabase
    .from('registros_diarios')
    .delete()
    .eq('id', id);

  if (error) alert(error.message);
  await cargarRegistros();
});
