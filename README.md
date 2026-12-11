# BS-A1 · Web de un club deportivo

Web informativa del club ficticio «CD Ontinyent» con actividades, horario semanal, equipo de monitores, preguntas frecuentes y datos de contacto.

Ejercicio de nivel fácil de Diseño de Interfaces Web hecho con **Angular** y **Bootstrap 5**.

## Instalación y ejecución

Requisitos: Node.js LTS y npm (y Angular CLI: `npm install -g @angular/cli`).

```bash
npm install
ng serve
```

Abre http://localhost:4200 en el navegador.

Para generar la versión de producción: `npm run build`.

## Estructura de componentes

```
src/app/
├── app.ts / app.html        (componente raíz)
├── data/club.ts             (interfaces y arrays de datos)
└── components/              (todos standalone, creados con ng generate component)
    ├── navbar/              (menú con dropdown de actividades)
    ├── cabecera/            (imagen de fondo y botones de acción)
    ├── actividades/         (rejilla de actividades con @for)
    ├── actividad-card/      (tarjeta, recibe la actividad con input())
    ├── horario/             (tabla semanal)
    ├── equipo/              (rejilla de monitores)
    ├── monitor-card/        (tarjeta de monitor con input())
    ├── preguntas/           (accordion de preguntas frecuentes)
    └── pie/                 (contacto)
```

| Componente | Recibe | Qué hace |
|---|---|---|
| `Navbar` | — | Dropdown de actividades generado con @for. |
| `Cabecera` | — | Imagen de fondo con capa oscura y botones de llamada a la acción. |
| `Actividades` | — | Array de actividades en el componente y rejilla col-12 col-sm-6 col-lg-4 con @for. |
| `ActividadCard` | actividad (input.required) | Muestra cuota con el pipe currency, nombre con uppercase y plazas con @if / @else. |
| `Horario` | — | Tabla con @for anidados y @if para las horas sin clase. |
| `Equipo / MonitorCard` | monitor (input.required) | Foto, nombre y especialidad de cada monitor. |
| `Preguntas` | — | Accordion de Bootstrap generado con @for. |
| `Pie` | — | Datos de contacto y año actual. |

## Requisitos cubiertos

- Navbar con menú desplegable (dropdown) de actividades.
- Cabecera con imagen de fondo y botón de llamada a la acción.
- Actividades en cards generadas con @for desde un array del componente.
- Tabla de horarios semanales.
- Equipo de monitores con foto, nombre y especialidad.
- Pie con datos de contacto.
- 9 componentes standalone creados con ng generate component (mínimo pedido: 5).
- Uso de @for, @if e input().
- Ampliaciones: acordeón de preguntas frecuentes y pipes uppercase y currency.

## Recursos

- Documentación oficial de Bootstrap (getbootstrap.com/docs) y de Angular (angular.dev).
- Las imágenes son ilustraciones SVG propias guardadas en `public/img`.

## Origen del código

- El código de este proyecto lo he hecho yo con ayuda de IA y de la documentación oficial de bootstrap y de Angular
- Los datos que hay en `data/club.ts` son datos ficticios generados por IA
- La IA la he usado también para que me genere los svg que uso de imagenes en la web
