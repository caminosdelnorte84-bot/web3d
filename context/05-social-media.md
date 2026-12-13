# context/05-social-media.md - Redes Sociales y Parámetros UTM

## Propósito

Definir los parámetros UTM y convenios de nombres para todas las campañas de marketing y enlaces en la web. Este archivo es la fuente única de verdad para parámetros UTM, según Regla 3 de CLAUDE.md: "Todo enlace de campaña en marketing/ debe llevar parámetros UTM definidos en context/05-social-media.md, y Frontend debe incluir etiquetas Open Graph (og:title, og:description, og:image) y ganchos de tracking/píxeles."

## Parámetros UTM definidos

Los siguientes parámetros UTM deben ser incluidos en todos los enlaces de campaña:

| Parámetro | Valor Padrón | Descripción |
|-----------|--------------|-------------|
| `utm_source` | `cstore3d` | Origen del tráfico (identifica la tienda Cstore.3d) |
| `utm_medium` | `whatsapp` | Medio de comunicación (WhatsApp, email, web) |
| `utm_campaign` | Ver convenios a continuación | Nombre de la campaña activa |
| `utm_content` | `variation-a` | Variante para A/B testing (opcional) |
| `utm_term` | `redirect` | Término de búsqueda (opcional) |

## Convenios de nombre de campaña

| Tema / Campaña | Nombre de campaña |
|----------------|-------------------|
| Neurodivergentes medallas/trofeos | `neurodivergentes-lanzamiento` |
| Portahumerios | `portahumerios-lanzamiento` |
| Tools artesano/baker | `tools-artesano-lanzamiento` |
| Sublimación tazas | `sublimacion-tazas` |
| Impresión 3D PLA/PETG | `impresion3d-lanzamiento` |

## Ejemplos de enlaces con UTM

### WhatsApp links (usados en componentes):

```tsx
<a
  href={`https://wa.me/541138226627?text=${encodeURIComponent(
    `Hola! Consultando productos neurodivergentes.utm_source=cstore3d&utm_medium=whatsapp&utm_campaign=neurodivergentes-lanzamiento`
  )}`} 
  target="_blank"
  rel="noopener noreferrer"
>
  Consultar producto
</a>
```

### Parámetros por defecto para todos los enlaces:

- **Source**: Siempre `cstore3d`
- **Medium**: `whatsapp` para mensajes, `email` para correos, `web` para enlaces web
- **Campaign**: Definido por la campaña actual según el convenio arriba
- **Content**: Variante específica si aplica (para A/B testing)

## Trackeo de píxeles y ganchos

Todos los enlaces de campaña deben incluir los siguientes ganchos de tracking:

1. **Facebook/Instagram Pixel**: Evento `lead` o `contact` al enviar formulario
2. **Google Analytics**: `page_path` con parámetros UTM para atribución
3. **WhatsApp Business API**: Tracking de mensaje iniciado