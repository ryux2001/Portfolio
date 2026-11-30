export const categorias = [
  ['web', 'Aplicación web'],
  ['movil', 'Aplicación móvil'],
  ['ia', 'Inteligencia artificial'],
  ['automatizacion', 'Automatización'],
  ['otro', 'Otro'],
  ['sin-definir', 'Todavía no lo tengo claro'],
]

export const presupuestos = [
  ['menos-500', 'Menos de 500 €'],
  ['500-1000', 'Entre 500 y 1.000 €'],
  ['1000-3000', 'Entre 1.000 y 3.000 €'],
  ['3000-5000', 'Entre 3.000 y 5.000 €'],
  ['mas-5000', 'Más de 5.000 €'],
  ['sin-definir', 'Todavía no lo sé'],
]

export const campos = {
  nombre: { label: 'Nombre', required: true, maxLength: 100, autoComplete: 'name' },
  email: { label: 'Correo electrónico', required: true, maxLength: 254, type: 'email', autoComplete: 'email' },
  empresa: { label: 'Empresa', maxLength: 140, autoComplete: 'organization' },
  tipo: { label: 'Tipo de proyecto', required: true, options: categorias },
  presupuesto: { label: 'Presupuesto aproximado', required: true, options: presupuestos },
  plazo: { label: 'Plazo estimado', maxLength: 120 },
  descripcion: { label: 'Descripción del proyecto', required: true, maxLength: 3000, multiline: true },
}

export function validarSolicitud(entrada) {
  const datos = {}
  const errores = {}

  for (const [id, campo] of Object.entries(campos)) {
    const original = entrada?.[id]
    const valor = typeof original === 'string' ? original.trim() : ''
    if (!valor && campo.required) {
      errores[id] = campo.options ? 'Selecciona una opción.' : 'Completa este campo.'
    } else if (valor.length > campo.maxLength) {
      errores[id] = `Usa como máximo ${campo.maxLength} caracteres.`
    } else if (valor && campo.options && !campo.options.some(([opcion]) => opcion === valor)) {
      errores[id] = 'Selecciona una opción válida.'
    } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(valor)) {
      errores[id] = 'Introduce un correo electrónico válido.'
    }
    datos[id] = valor
  }

  if (entrada?.privacidad !== 'leida') errores.privacidad = 'Confirma que has leído la política de privacidad.'
  return { datos, errores }
}
