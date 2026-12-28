# Schema / Structured Data: 74/100

**Funciona:** HomeAndConstructionBusiness y WebSite válidos en todas las páginas; Datos centralizados en src/business.ts.

#### [Info] Dirección sin calle en los datos estructurados
PostalAddress solo lleva Dénia, Alicante y España, sin calle ni código postal. La dirección legal sí se publica en el aviso legal.

- **Arreglo:** Dejarlo así: el propietario confirma que no hay local abierto al público y prefiere no mostrar la calle. Ocultarla también en la ficha de Google.
- **Comprobar:** Validar en validator.schema.org y en Rich Results Test
- **Dónde y esfuerzo:** Codebase/CMS, Low

#### [Low] Servicios y perfiles sin marcar
No hay marcado Service para los tres servicios, ni alternateName 'Flipper Pool', ni Facebook en sameAs.

- **Arreglo:** Aplicar fixes/01 y fixes/02 tras confirmar los datos. No garantiza resultados enriquecidos; ayuda a identificar la empresa.
- **Comprobar:** Los nodos aparecen en validator.schema.org
- **Dónde y esfuerzo:** Codebase/CMS, Low

