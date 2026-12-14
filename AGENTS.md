AGENTS.md — Reglas del proyecto agentum-labs-web

Este archivo lo leen Codex, Claude Code y cualquier otro agente que trabaje en este repo. Estas reglas están por encima de cualquier preferencia de estilo del agente.

1. Qué es este proyecto
Web comercial de Agentum Labs (agentumlabs.com), hecha en Next.js.
Dos marcas en el mismo repo:
agentumlabs.com → marca principal, sobria y profesional. Público: mypes, empresas, organizaciones. Servicios: webs para negocios, plataformas a medida, automatización con IA.
educa.agentumlabs.com → línea educativa (nidos y colegios). Más colorida y cálida, pero ordenada y profesional.
Se despliega en Dokploy con autodeploy: cada push a main publica la web en producción.
2. REGLA PRINCIPAL: el diseño de la web principal NO se cambia

El diseño actual de agentumlabs.com es propio y es intencional. Está prohibido "mejorarlo" o reinterpretarlo.

No cambiar paleta de colores, tipografías, tamaños de texto, espaciados, bordes, sombras, radios, animaciones, fondos, iconografía ni layout general.
No cambiar header, footer ni el estilo de botones y tarjetas existentes.
No agregar fuentes nuevas, librerías de UI nuevas (shadcn, MUI, etc.), librerías de animación nuevas ni nuevos colores.
Toda sección nueva se construye reutilizando los componentes y clases que ya existen (components/, estilos globales, configuración de Tailwind/CSS). Antes de crear algo, busca una sección parecida y copia su patrón.
Si un cambio pedido obliga a tocar el diseño, detente y pregunta en lugar de decidir por tu cuenta.
Evitar el "look genérico de IA": nada de degradados morados nuevos, emojis decorativos, glassmorphism añadido, ni textos de relleno tipo "Transforma tu negocio con soluciones innovadoras".

Cambios permitidos en la web principal: textos, orden de secciones, secciones nuevas hechas con el estilo existente, datos (planes, contacto) y correcciones de bugs.

3. Línea educativa (educa.agentumlabs.com)
Vive en su propia sección del proyecto (ruta /educa con su propio layout) y se sirve en el subdominio educa.agentumlabs.com mediante el middleware/proxy de Next.js que corresponda a la versión instalada.
Su paleta colorida y sus estilos deben quedar aislados en ese layout: no pueden afectar a la web principal.
Mantener la misma calidad, estructura limpia y legibilidad que la web principal. Alegre, no infantil: también debe servir para colegios.
Debe enlazar de vuelta a agentumlabs.com ("Un servicio de Agentum Labs").
4. Contenido: reglas fijas
Nunca mencionar "Brandon", "Residencial Brandon" ni enlazar a brandon.agentumlabs.com, ni como caso, captura, ejemplo o texto.
No usar datos reales de terceros. Los ejemplos de plataformas a medida son demos con datos inventados y deben decir claramente "Demo".
No mencionar "Jardín de la Amistad" ni ningún cliente real sin autorización expresa. Los trabajos se muestran como demos.
Idioma: español de Perú, tono cercano y profesional, tuteo. Precios en soles (S/).
Teléfono y WhatsApp: usar siempre lib/contact.ts. Nunca escribir el número a mano.
Precios y planes: centralizarlos en un solo archivo (p. ej. lib/plans.ts) para cambiarlos en un lugar.
Cumplimiento en Perú: si hay formularios, enlazar a una política de privacidad; contemplar un enlace a Libro de Reclamaciones.
5. Cómo trabajar
Antes de editar, revisa la estructura (app/, components/, lib/) y los estilos existentes.
Cambios pequeños y por pasos. Al terminar, lista los archivos modificados.
No tocar Dockerfile, next.config.ts (usa output: "standalone" para el despliegue) ni dependencias sin preguntar.
Antes de dar por terminado un cambio, ejecutar npm run build y confirmar que pasa sin errores.
No hacer commit ni push sin que el dueño lo pida: un push publica en producción.