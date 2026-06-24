# Guía de Identidad Tipográfica

Esta guía define el uso tipográfico de la aplicación. Se ha seleccionado una estética técnica y minimalista basada en fuentes monoespaciadas para reforzar la naturaleza del producto (gestión de datos sensibles y contraseñas).

## Familia Tipográfica Principal: JetBrains Mono

Toda la interfaz, incluyendo menús, botones, párrafos y datos, utiliza **JetBrains Mono**.

## Jerarquía de Pesos y Tamaños

| Elemento | Peso (Weight) | Uso |
| :--- | :--- | :--- |
| **Títulos (H1-H3)** | Bold (700) | Títulos de sección, encabezados de página. |
| **Subtítulos** | Medium (500) | Etiquetas de tarjetas, estados de formularios. |
| **Cuerpo de texto** | Regular (400) | Párrafos, listas, descripciones. |
| **Datos sensibles** | SemiBold (600) | Valores de las contraseñas, claves API, hashes. |

## Normas de Aplicación

1.  **Legibilidad Técnica:** Al ser una tipografía monoespaciada, asegúrate de mantener un `line-height` (interlineado) amplio, preferiblemente entre `1.5` y `1.6`, para evitar que el texto se vea apelmazado en bloques densos.
2.  **Contraste de Pesos:** Utiliza el peso *Bold* para los títulos para romper la uniformidad de la fuente monoespaciada. Esto ayuda a guiar el ojo del usuario rápidamente.
3.  **Monospaced Styling:** Aprovecha la naturaleza de JetBrains Mono para alinear datos en tablas o listas (ej. listas de contraseñas donde todos los iconos o estados deben quedar perfectamente alineados verticalmente).
4.  **Enfasis en Seguridad:** Los campos que contengan las contraseñas reales deben usar el peso *SemiBold* para destacar sobre la información de contexto (como el nombre del sitio web o la fecha de creación).

## Enlaces de Referencia
- [JetBrains Mono Font](https://www.jetbrains.com/lp/mono/)