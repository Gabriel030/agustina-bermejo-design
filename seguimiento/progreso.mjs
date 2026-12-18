import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const REPO = 'Gabriel030/agustina-bermejo-app'
const args = new Set(process.argv.slice(2))
const leer = (f) => JSON.parse(readFileSync(join(aqui, f), 'utf8'))

function gh(argumentos) {
  return execFileSync('gh', argumentos, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] })
}

function ghJson(argumentos) {
  return JSON.parse(gh(argumentos))
}

function archivoExiste(ruta) {
  try {
    gh(['api', `repos/${REPO}/contents/${ruta}?ref=develop`, '--silent'])
    return true
  } catch {
    return false
  }
}

const tareasDef = leer('tareas.json')
const decisionesDef = leer('decisiones.json')
const base = leer('matriz-base.json')
const brecha = leer('componentes-brecha.json')
const PESO = tareasDef.pesos

const issues = ghJson(['issue', 'list', '-R', REPO, '-l', 'ui-alignment', '-s', 'all', '-L', '200', '--json', 'number,state,title,closedAt'])
const estadoIssue = new Map(issues.map((i) => [i.number, i]))
const prs = ghJson(['pr', 'list', '-R', REPO, '-s', 'all', '-L', '300', '--json', 'number,title,state,mergedAt,url,body,closingIssuesReferences'])

const numerosUi = new Set(tareasDef.tareas.map((t) => t.issue))
const prsUi = []
for (const pr of prs) {
  const cierra = (pr.closingIssuesReferences || []).map((r) => r.number)
  const mencionados = [...(pr.body || '').matchAll(/\b(?:Closes|Fixes|Resolves|Refs)\s+#(\d{4})/gi)].map((m) => Number(m[1]))
  const ids = [...pr.title.matchAll(/alineaci[oó]n\s+([A-Za-z0-9-]+(?:\s*[,+/]\s*[A-Za-z0-9-]+)*)/gi)].flatMap((m) => m[1].split(/\s*[,+/]\s*/))
  const toca = ids.length > 0 || cierra.some((n) => numerosUi.has(n)) || mencionados.some((n) => numerosUi.has(n))
  if (toca && (pr.state === 'OPEN' || pr.state === 'MERGED')) prsUi.push({ numero: pr.number, titulo: pr.title, estado: pr.state, url: pr.url, ids, cierra })
}

const pctPaquete = new Map()
const prsPaquete = new Map()
function marcar(id, pct, pr) {
  pctPaquete.set(id, Math.max(pctPaquete.get(id) || 0, pct))
  if (!prsPaquete.has(id)) prsPaquete.set(id, [])
  prsPaquete.get(id).push({ numero: pr.numero, estado: pr.estado, url: pr.url })
}
for (const pr of prsUi) {
  const pct = pr.estado === 'MERGED' ? 100 : 50
  if (pr.ids.length) {
    for (const id of pr.ids) marcar(id, pct, pr)
  } else {
    for (const n of pr.cierra) {
      const t = tareasDef.tareas.find((x) => x.issue === n)
      if (t && t.paquetes.length === 1) marcar(t.paquetes[0].id, pct, pr)
    }
  }
}

const decisiones = decisionesDef.decisiones
const decisionPendiente = (id) => decisiones.some((d) => d.id === id && d.estado !== 'decidida')

const tareaPorId = new Map(tareasDef.tareas.map((t) => [t.id, t]))
function cerrada(t) {
  const i = estadoIssue.get(t.issue)
  return Boolean(i && i.state === 'CLOSED')
}

function pesoPaquete(p) {
  return p.peso !== undefined ? p.peso : PESO[p.tam]
}


const paquetes = []
for (const t of tareasDef.tareas) {
  for (const p of t.paquetes) {
    const parcial = (t.decisionesParciales || {})[p.id] || []
    const decs = [...(t.decisiones || []), ...parcial].filter(decisionPendiente)
    const pct = cerrada(t) ? 100 : pctPaquete.get(p.id) || 0
    const depsPaquete = (p.deps || []).filter((d) => (pctPaquete.get(d) || 0) < 100)
    const depsTarea = (t.deps || []).filter((d) => !cerrada(tareaPorId.get(d)))
    const estado = pct === 100 ? 'hecho' : pct > 0 ? 'en_pr' : decs.length ? 'bloqueado_decision' : depsPaquete.length || depsTarea.length ? 'esperando_dependencia' : 'lista'
    paquetes.push({ id: p.id, tarea: t.id, issue: t.issue, ola: p.ola, tam: p.tam, peso: pesoPaquete(p), pct, estado, decisiones: decs, deps: [...depsPaquete, ...depsTarea], prs: prsPaquete.get(p.id) || [] })
  }
}

const tareas = tareasDef.tareas.map((t) => {
  const peso = t.paquetes.reduce((s, p) => s + pesoPaquete(p), 0)
  const hecha = cerrada(t)
  const pct = hecha
    ? 100
    : peso === 0
      ? 0
      : Math.round(t.paquetes.reduce((s, p) => s + pesoPaquete(p) * (pctPaquete.get(p.id) || 0), 0) / peso)
  const decPend = (t.decisiones || []).filter(decisionPendiente)
  const iniciada = pct > 0
  const bloqueadaDecision = !hecha && !iniciada && decPend.length > 0
  const depsPend = (t.deps || []).filter((d) => !cerrada(tareaPorId.get(d)))
  const susPaquetes = paquetes.filter((p) => p.tarea === t.id)
  const todosEsperan = susPaquetes.length > 0 && susPaquetes.every((p) => p.deps.length > 0 && p.estado !== 'hecho')
  const estado = hecha ? 'cerrada' : pct > 0 ? 'en_curso' : bloqueadaDecision ? 'bloqueada_decision' : (depsPend.length || todosEsperan) ? 'esperando_dependencia' : 'lista'
  return { id: t.id, issue: t.issue, titulo: t.titulo, peso, pct, estado, decisionesPendientes: decPend, depsPendientes: [...depsPend, ...susPaquetes.flatMap((p) => p.deps)].filter((x, i, arr) => arr.indexOf(x) === i), maven: Boolean(t.maven), tamFuente: t.tamFuente, nota: t.nota || null }
})
const tareaEstado = new Map(tareas.map((t) => [t.id, t]))
const vistos = new Set()
const paquetesUnicos = paquetes.filter((p) => {
  const clave = `${p.tarea}|${p.id}`
  if (vistos.has(clave)) return false
  vistos.add(clave)
  return true
})

const sumaPeso = (xs) => xs.reduce((s, x) => s + x.peso, 0)
const sumaAvance = (xs) => xs.reduce((s, x) => s + x.peso * x.pct, 0)
const pctDe = (xs) => (sumaPeso(xs) ? Math.round((sumaAvance(xs) / sumaPeso(xs)) * 10) / 10 : 0)

const bloqueadas = tareas.filter((t) => t.estado === 'bloqueada_decision')
const desbloqueadas = tareas.filter((t) => t.estado !== 'bloqueada_decision')
const avanceTareas = {
  global_pct: pctDe(tareas),
  desbloqueadas_pct: pctDe(desbloqueadas),
  peso_total: sumaPeso(tareas),
  peso_bloqueado_por_decision: sumaPeso(bloqueadas),
  tareas_total: tareas.length,
  cerradas: tareas.filter((t) => t.estado === 'cerrada').length,
  en_curso: tareas.filter((t) => t.estado === 'en_curso').length,
  bloqueadas_decision: bloqueadas.length,
  esperando_dependencia: tareas.filter((t) => t.estado === 'esperando_dependencia').length,
  listas: tareas.filter((t) => t.estado === 'lista').length
}

const olas = [1, 2, 3, 4].map((n) => {
  const ps = paquetesUnicos.filter((p) => p.ola === n)
  const unicos = (estado) => new Set(ps.filter((p) => !estado || p.estado === estado).map((p) => p.id)).size
  return { ola: n, paquetes: unicos(), pct: pctDe(ps), hechos: unicos('hecho'), en_pr: unicos('en_pr'), bloqueados: unicos('bloqueado_decision'), esperando: unicos('esperando_dependencia'), listos: unicos('lista') }
})

function referenciaCumplida(r) {
  if (r.startsWith('SIN-TAREA')) return false
  const [tareaId, pkg] = r.split('#')
  const t = tareaPorId.get(tareaId)
  if (!t) return false
  if (cerrada(t)) return true
  return Boolean(pkg && (pctPaquete.get(pkg) || 0) === 100)
}

const pantallas = base.pantallas.map((p) => {
  const celdas = {}
  for (const c of base.criterios) {
    const b = p.celdas[c.id]
    let estado = b.estado
    if (estado === 'divergente' && b.tareas.length && b.tareas.every(referenciaCumplida)) estado = 'conforme'
    celdas[c.id] = { estado, tareas: b.tareas, hallazgos: b.hallazgos, evidencia: b.evidencia, pendientes: b.tareas.filter((r) => !referenciaCumplida(r)) }
  }
  return { rol: p.rol, ruta: p.ruta, slug: p.slug, nombre: p.nombre, en_menu: p.en_menu, celdas }
})

function contar(celdasLista) {
  const c = { conforme: 0, divergente: 0, no_aplica: 0, no_verificado: 0 }
  for (const x of celdasLista) c[x.estado]++
  const aplicables = c.conforme + c.divergente + c.no_verificado
  const verificadas = c.conforme + c.divergente
  return { ...c, total: celdasLista.length, aplicables, verificadas, conformes_pct: aplicables ? Math.round((c.conforme / aplicables) * 1000) / 10 : 0, cobertura_pct: aplicables ? Math.round((verificadas / aplicables) * 1000) / 10 : 0, conformes_de_verificadas_pct: verificadas ? Math.round((c.conforme / verificadas) * 1000) / 10 : 0 }
}

const todasCeldas = pantallas.flatMap((p) => base.criterios.map((c) => p.celdas[c.id]))
const resumenCeldas = contar(todasCeldas)
const porRol = [...new Set(pantallas.map((p) => p.rol))].map((rol) => {
  const ps = pantallas.filter((p) => p.rol === rol)
  const cs = ps.flatMap((p) => base.criterios.map((c) => p.celdas[c.id]))
  return { rol, pantallas: ps.length, ...contar(cs), sin_divergencias_conocidas: ps.filter((p) => base.criterios.every((c) => p.celdas[c.id].estado !== 'divergente')).length, totalmente_conformes: ps.filter((p) => base.criterios.every((c) => ['conforme', 'no_aplica'].includes(p.celdas[c.id].estado))).length }
})
const porCriterio = base.criterios.map((c) => ({ id: c.id, nombre: c.nombre, seccion: c.seccion, ...contar(pantallas.map((p) => p.celdas[c.id])) }))
const resumenPantallas = {
  total: pantallas.length,
  sin_divergencias_conocidas: pantallas.filter((p) => base.criterios.every((c) => p.celdas[c.id].estado !== 'divergente')).length,
  totalmente_conformes: pantallas.filter((p) => base.criterios.every((c) => ['conforme', 'no_aplica'].includes(p.celdas[c.id].estado))).length,
  con_alguna_divergencia: pantallas.filter((p) => base.criterios.some((c) => p.celdas[c.id].estado === 'divergente')).length,
  celdas_sin_tarea: todasCeldas.filter((c) => c.estado === 'divergente' && c.tareas.some((t) => t.startsWith('SIN-TAREA'))).length
}

const nuevos = brecha.nuevos.map((n) => {
  let creado = n.estado === 'creado'
  if (n.detecta.archivo) creado = archivoExiste(n.detecta.archivo)
  if (n.detecta.paquete) creado = (pctPaquete.get(n.detecta.paquete) || 0) === 100
  if (n.detecta.tarea_cerrada) creado = cerrada(tareaPorId.get(n.detecta.tarea_cerrada))
  return { id: n.id, nombre: n.nombre, tarea: n.tarea, estado: n.detecta.excluido ? 'excluido' : creado ? 'creado' : 'pendiente', nota: n.nota || null }
})
const existentes = brecha.existentes_con_desvios.map((e) => ({ componente: e.componente, desvios_documentados: e.desvios_documentados, estado: e.estado, resuelto_por: e.resuelto_por }))
const componentes = {
  nuevos_total: nuevos.filter((n) => n.estado !== 'excluido').length,
  nuevos_creados: nuevos.filter((n) => n.estado === 'creado').length,
  excluidos: nuevos.filter((n) => n.estado === 'excluido').length,
  existentes_total: brecha.existentes_total,
  existentes_con_desvios: existentes.length,
  desvios_resueltos: existentes.filter((e) => e.estado === 'resuelto').length,
  nuevos,
  existentes
}

const paquetesDeTarea = (id) => tareaPorId.get(id).paquetes.map((p) => p.id)
function cierreDesbloqueo(directas) {
  const idsPaquete = new Set()
  const tareasAfectadas = new Set()
  for (const t of directas) {
    tareasAfectadas.add(t.tarea)
    for (const id of t.paquetes) idsPaquete.add(id)
  }
  let cambio = true
  while (cambio) {
    cambio = false
    for (const t of tareasDef.tareas) {
      for (const p of t.paquetes) {
        const depende = (p.deps || []).some((d) => idsPaquete.has(d)) || (t.deps || []).some((d) => tareasAfectadas.has(d))
        if (depende && !idsPaquete.has(p.id)) {
          idsPaquete.add(p.id)
          tareasAfectadas.add(t.id)
          cambio = true
        } else if (depende && !tareasAfectadas.has(t.id)) {
          tareasAfectadas.add(t.id)
          cambio = true
        }
      }
    }
  }
  return tareasAfectadas
}
const decisionesSalida = decisiones.map((d) => {
  const bloqueos = []
  for (const t of tareasDef.tareas) {
    if ((t.decisiones || []).includes(d.id)) bloqueos.push({ tarea: t.id, paquetes: paquetesDeTarea(t.id) })
    for (const [pkg, ds] of Object.entries(t.decisionesParciales || {})) if (ds.includes(d.id)) bloqueos.push({ tarea: t.id, paquetes: [pkg] })
  }
  const directas = [...new Set(bloqueos.map((b) => b.tarea))]
  const todas = cierreDesbloqueo(bloqueos)
  return { id: d.id, issue: d.issue, estado: d.estado, origen: d.origen, pregunta: d.pregunta, opciones: d.opciones, recomendacion: d.recomendacion, desbloquea_directo: directas, desbloquea_total: todas.size, desbloquea_lista: [...todas], celdas_que_toca: todasCeldas.filter((c) => c.estado === 'divergente' && c.tareas.some((r) => todas.has(r.split('#')[0]))).length }
}).sort((a, b) => b.desbloquea_total - a.desbloquea_total || b.celdas_que_toca - a.celdas_que_toca || a.id.localeCompare(b.id))
const pendientes = decisionesSalida.filter((d) => d.estado !== 'decidida')

let agentes = []
const rutaAgentes = join(homedir(), '.claude', 'orquestacion', 'agentes.json')
if (existsSync(rutaAgentes)) {
  try {
    agentes = JSON.parse(readFileSync(rutaAgentes, 'utf8')).filter((a) => a.estado === 'corriendo' && /\bUI\b|alineaci/i.test(a.paquete || '')).map((a) => ({ id: a.id, paquete: a.paquete, tokens: a.tokens, branch: a.branch }))
  } catch {
    agentes = []
  }
}

const fecha = new Date().toLocaleDateString('sv')
const historialPath = join(aqui, 'historial.jsonl')
const punto = { fecha, tareas_global_pct: avanceTareas.global_pct, tareas_desbloqueadas_pct: avanceTareas.desbloqueadas_pct, celdas_conformes_pct: resumenCeldas.conformes_pct, cobertura_pct: resumenCeldas.cobertura_pct, divergentes: resumenCeldas.divergente, tareas_cerradas: avanceTareas.cerradas, decisiones_pendientes: pendientes.length, componentes_creados: componentes.nuevos_creados, desvios_resueltos: componentes.desvios_resueltos }
let historial = existsSync(historialPath) ? readFileSync(historialPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []
historial = [...historial.filter((h) => h.fecha !== fecha), punto].sort((a, b) => a.fecha.localeCompare(b.fecha))
if (!args.has('--dry')) writeFileSync(historialPath, historial.map((h) => JSON.stringify(h)).join('\n') + '\n')

const salida = { generado: new Date().toISOString(), fecha, repo: REPO, tareas_resumen: avanceTareas, tareas, paquetes: paquetesUnicos, olas, prs: prsUi, celdas: resumenCeldas, por_rol: porRol, por_criterio: porCriterio, pantallas_resumen: resumenPantallas, componentes, decisiones: decisionesSalida, decisiones_pendientes: pendientes.length, agentes, historial }

const csvEscape = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
const textoCelda = (c) => (c.estado === 'divergente' ? `divergente (${c.pendientes.length ? c.pendientes.join(', ') : c.tareas.join(', ')})` : c.estado === 'no_verificado' ? 'no verificado' : c.estado === 'no_aplica' ? 'no aplica' : 'conforme')
const csv = [['rol', 'ruta', 'nombre', 'en_menu', ...base.criterios.map((c) => c.id)].join(',')]
for (const p of pantallas) csv.push([p.rol, p.ruta, p.nombre, p.en_menu ? 'si' : 'no', ...base.criterios.map((c) => textoCelda(p.celdas[c.id]))].map(csvEscape).join(','))

const lineaTabla = (cols) => `| ${cols.join(' | ')} |`
const md = []
md.push('# Seguimiento de la alineación de UI', '', `Generado: ${salida.generado} (fecha ${fecha}). Fuente: GitHub ${REPO} (tracker #2130, etiqueta ui-alignment) y los archivos de esta carpeta. Regenerar: node seguimiento/progreso.mjs`, '')
md.push('## 1. Avance de tareas (ponderado S=1, M=3, L=5)', '')
md.push(lineaTabla(['Métrica', 'Valor']), lineaTabla(['---', '---']))
md.push(lineaTabla(['Avance global de tareas', `${avanceTareas.global_pct} %`]))
md.push(lineaTabla(['Avance de las tareas no bloqueadas por decisión', `${avanceTareas.desbloqueadas_pct} %`]))
md.push(lineaTabla(['Tareas (cerradas / en curso / listas / esperando dependencia / bloqueadas por decisión)', `${avanceTareas.tareas_total} (${avanceTareas.cerradas} / ${avanceTareas.en_curso} / ${avanceTareas.listas} / ${avanceTareas.esperando_dependencia} / ${avanceTareas.bloqueadas_decision})`]))
md.push(lineaTabla(['Peso total / peso bloqueado por decisión', `${avanceTareas.peso_total} / ${avanceTareas.peso_bloqueado_por_decision}`]), '')
md.push('Regla: tarea sin iniciar 0 %, con PR abierto 50 %, mergeada o issue cerrado 100 %; el avance de una tarea con varios PR es el promedio ponderado de sus paquetes. Las bloqueadas por decisión se cuentan aparte (segunda fila).', '')
md.push('### Por ola', '', lineaTabla(['Ola', 'Paquetes', 'Avance', 'Hechos', 'En PR', 'Listos', 'Esperando dependencia', 'Bloqueados por decisión']), lineaTabla(['---', '---', '---', '---', '---', '---', '---', '---']))
for (const o of olas) md.push(lineaTabla([String(o.ola), String(o.paquetes), `${o.pct} %`, String(o.hechos), String(o.en_pr), String(o.listos), String(o.esperando), String(o.bloqueados)]))
md.push('', '### Por tarea', '', lineaTabla(['Tarea', 'Issue', 'Peso', 'Avance', 'Estado', 'Pendiente']), lineaTabla(['---', '---', '---', '---', '---', '---']))
for (const t of tareas) md.push(lineaTabla([`${t.id} ${t.titulo}`, `#${t.issue}`, `${t.peso}${t.tamFuente === 'provisional' ? ' (provisorio)' : ''}`, `${t.pct} %`, t.estado, [...t.decisionesPendientes, ...t.depsPendientes].join(', ') || '-']))
md.push('', '## 2. Pantallas conformes (matriz pantalla × criterio)', '')
md.push(lineaTabla(['Métrica', 'Valor']), lineaTabla(['---', '---']))
md.push(lineaTabla(['Pantallas relevadas', String(resumenPantallas.total)]))
md.push(lineaTabla(['Celdas: conforme / divergente / no verificado / no aplica', `${resumenCeldas.conforme} / ${resumenCeldas.divergente} / ${resumenCeldas.no_verificado} / ${resumenCeldas.no_aplica} (total ${resumenCeldas.total})`]))
md.push(lineaTabla(['Celdas conformes sobre aplicables', `${resumenCeldas.conformes_pct} %`]))
md.push(lineaTabla(['Cobertura de la línea base (verificadas sobre aplicables)', `${resumenCeldas.cobertura_pct} % (${resumenCeldas.verificadas} de ${resumenCeldas.aplicables})`]))
md.push(lineaTabla(['Conformes sobre verificadas', `${resumenCeldas.conformes_de_verificadas_pct} %`]))
md.push(lineaTabla(['Pantallas sin divergencias conocidas', `${resumenPantallas.sin_divergencias_conocidas} de ${resumenPantallas.total}`]))
md.push(lineaTabla(['Pantallas totalmente conformes (todo verificado)', `${resumenPantallas.totalmente_conformes} de ${resumenPantallas.total}`]))
md.push(lineaTabla(['Celdas divergentes sin tarea en el plan', String(resumenPantallas.celdas_sin_tarea)]), '')
md.push('### Por rol', '', lineaTabla(['Rol', 'Pantallas', 'Conformes %', 'Cobertura %', 'Divergentes', 'Sin divergencias conocidas']), lineaTabla(['---', '---', '---', '---', '---', '---']))
for (const r of porRol) md.push(lineaTabla([r.rol, String(r.pantallas), `${r.conformes_pct}`, `${r.cobertura_pct}`, String(r.divergente), String(r.sin_divergencias_conocidas)]))
md.push('', '### Por criterio', '', lineaTabla(['Criterio', 'Sección', 'Conformes', 'Divergentes', 'No verificado', 'No aplica', 'Cobertura %']), lineaTabla(['---', '---', '---', '---', '---', '---', '---']))
for (const c of porCriterio) md.push(lineaTabla([c.nombre, c.seccion, String(c.conforme), String(c.divergente), String(c.no_verificado), String(c.no_aplica), `${c.cobertura_pct}`]))
md.push('', '## 3. Brecha de componentes', '')
md.push(lineaTabla(['Métrica', 'Valor']), lineaTabla(['---', '---']))
md.push(lineaTabla(['Componentes que no existen (sin contar el panel de demo)', `${componentes.nuevos_creados} creados de ${componentes.nuevos_total}`]))
md.push(lineaTabla(['Existentes con desvíos de medidas resueltos', `${componentes.desvios_resueltos} de ${componentes.existentes_con_desvios} con desvío documentado (de ${componentes.existentes_total} existentes)`]), '')
md.push('## 4. Decisiones pendientes de Gabriel', '', `Pendientes: ${pendientes.length}. Ordenadas por cuántas tareas desbloquean (directas y por dependencia).`, '', lineaTabla(['Decisión', 'Issue', 'Tareas que desbloquea', 'Celdas divergentes que toca', 'Tareas directas']), lineaTabla(['---', '---', '---', '---', '---']))
for (const d of pendientes) md.push(lineaTabla([d.id, `#${d.issue}`, String(d.desbloquea_total), String(d.celdas_que_toca), d.desbloquea_directo.join(', ') || '-']))
md.push('', '## 5. PR del plan y agentes', '')
if (prsUi.length) for (const p of prsUi) md.push(`- PR #${p.numero} (${p.estado}) ${p.titulo} ${p.url}`)
else md.push('- Sin PR abiertos ni mergeados del plan.')
md.push('', agentes.length ? `Agentes de alineación corriendo: ${agentes.map((a) => a.paquete).join('; ')}` : 'Agentes de alineación corriendo según agentes.json: 0.', '')
md.push('## 6. Tendencia', '', lineaTabla(['Fecha', 'Tareas %', 'Desbloqueadas %', 'Celdas conformes %', 'Cobertura %', 'Divergentes', 'Decisiones pendientes']), lineaTabla(['---', '---', '---', '---', '---', '---', '---']))
for (const h of historial.slice(-14)) md.push(lineaTabla([h.fecha, String(h.tareas_global_pct), String(h.tareas_desbloqueadas_pct), String(h.celdas_conformes_pct), String(h.cobertura_pct), String(h.divergentes), String(h.decisiones_pendientes)]))

if (!args.has('--dry')) {
  writeFileSync(join(aqui, 'progreso.json'), JSON.stringify(salida, null, 1))
  writeFileSync(join(aqui, 'progreso.md'), md.join('\n') + '\n')
  writeFileSync(join(aqui, 'matriz-pantallas.csv'), csv.join('\n') + '\n')
  writeFileSync(join(aqui, 'matriz-pantallas.json'), JSON.stringify({ generado: salida.generado, criterios: base.criterios, pantallas }, null, 1))
  const plantilla = join(aqui, 'dashboard.template.html')
  if (existsSync(plantilla)) {
    const letra = { conforme: 'c', divergente: 'd', no_verificado: 'v', no_aplica: 'n' }
    const liviano = { ...salida, pantallas: undefined, paquetes: undefined, tareas: salida.tareas.map((t) => ({ id: t.id, issue: t.issue, titulo: t.titulo, peso: t.peso, pct: t.pct, estado: t.estado, decisionesPendientes: t.decisionesPendientes, depsPendientes: t.depsPendientes, tamFuente: t.tamFuente })), componentes: { nuevos_total: componentes.nuevos_total, nuevos_creados: componentes.nuevos_creados, existentes_con_desvios: componentes.existentes_con_desvios, desvios_resueltos: componentes.desvios_resueltos }, prs: salida.prs.map((p) => ({ numero: p.numero, estado: p.estado, titulo: p.titulo, url: p.url })), decisiones: salida.decisiones.map((d) => ({ id: d.id, issue: d.issue, estado: d.estado, origen: d.origen, pregunta: d.pregunta, recomendacion: d.recomendacion, desbloquea_total: d.desbloquea_total, celdas_que_toca: d.celdas_que_toca })), criterios: base.criterios.map((c) => c.id), matriz: pantallas.map((p) => [p.rol, p.nombre, p.ruta, base.criterios.map((c) => letra[p.celdas[c.id].estado]).join('')]) }
    const datos = JSON.stringify(liviano).replace(/</g, '\\u003c')
    writeFileSync(join(aqui, 'dashboard.html'), readFileSync(plantilla, 'utf8').replace('__DATOS__', () => datos))
  }
}
console.log(JSON.stringify({ tareas: avanceTareas, celdas: resumenCeldas, pantallas: resumenPantallas, componentes: { nuevos: `${componentes.nuevos_creados}/${componentes.nuevos_total}`, desvios: `${componentes.desvios_resueltos}/${componentes.existentes_con_desvios}` }, decisiones_pendientes: pendientes.length, prs: prsUi.map((p) => `#${p.numero} ${p.estado}`), olas: olas.map((o) => `${o.ola}:${o.pct}`) }, null, 1))
