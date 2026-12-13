/// <reference types="node" />
import { defineConfig, type TinaField } from 'tinacms';
import { days } from '../src/lib/hours';

function text(name: string, label: string): TinaField {
  return { type: 'string', name, label, required: true };
}

function multiline(name: string, label: string, required = true): TinaField {
  return { type: 'string', name, label, required, ui: { component: 'textarea' } };
}

function optional(name: string, label: string): TinaField {
  return { type: 'string', name, label };
}

function image(name: string, label: string): TinaField {
  return { type: 'image', name, label, required: true };
}

const itemFields: TinaField[] = [
  text('id', 'Identificador del plato'),
  text('name', 'Nombre'),
  multiline('description', 'Descripción'),
  { type: 'number', name: 'price', label: 'Precio en euros', required: true },
  image('image', 'Fotografía'),
  { type: 'string', name: 'allergens', label: 'Alérgenos', list: true },
];

const fixedDocuments = { allowedActions: { create: false, delete: false } };

export default defineConfig({
  branch: process.env.TINA_BRANCH || 'main',
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  client: { skip: true },
  build: { publicFolder: 'public', outputFolder: 'admin' },
  media: { tina: { publicFolder: 'public', mediaRoot: 'assets' } },
  schema: {
    collections: [
      {
        name: 'landing',
        label: 'Página principal por idioma',
        path: 'content/landing',
        format: 'json',
        ui: fixedDocuments,
        fields: [
          text('heroTop', 'Portada · Primera línea'),
          text('heroLead', 'Portada · Inicio de la segunda línea'),
          text('heroAccent', 'Portada · Texto destacado'),
          text('heroAlt', 'Portada · Texto alternativo'),
          multiline('heroText', 'Portada · Introducción'),
          text('promoTop', 'Especial · Primera línea'),
          text('promoBottom', 'Especial · Segunda línea'),
          optional('promoName', 'Especial · Nombre del plato'),
          multiline('promoText', 'Especial · Descripción'),
          text('promoAlt', 'Especial · Texto alternativo'),
          text('stampTop', 'Sello · Primera línea'),
          text('stampBottom', 'Sello · Segunda línea'),
          text('offersTitle', 'Promociones · Título'),
          optional('offerName', 'Promoción · Nombre'),
          multiline('offerText', 'Promoción · Descripción', false),
          text('featuredTitle', 'Platos destacados · Título'),
          text('aboutTop', 'Sobre el local · Título'),
          multiline('aboutText', 'Sobre el local · Descripción'),
          { type: 'string', name: 'values', label: 'Valores', list: true, required: true },
          text('locationTitle', 'Ubicación · Título'),
          text('mapTitle', 'Mapa · Título'),
          text('mapText', 'Mapa · Descripción'),
          text('closing', 'Pedidos · Título'),
        ],
      },
      {
        name: 'menu',
        label: 'Carta por idioma',
        path: 'content/menu',
        format: 'json',
        ui: fixedDocuments,
        fields: [
          text('menuLead', 'Título · Inicio'),
          text('menuAccent', 'Título · Texto destacado'),
          multiline('menuIntro', 'Introducción'),
          text('demoMenu', 'Aviso · Título'),
          multiline('demoMenuInfo', 'Aviso · Descripción'),
          {
            type: 'object', name: 'categories', label: 'Categorías', list: true, required: true,
            ui: { itemProps: category => ({ label: category?.title || 'Categoría' }) },
            fields: [
              text('id', 'Identificador de la categoría'),
              text('title', 'Título'),
              {
                type: 'object', name: 'items', label: 'Platos', list: true, required: true,
                ui: { itemProps: item => ({ label: item?.name || 'Plato' }) },
                fields: itemFields,
              },
            ],
          },
        ],
      },
      {
        name: 'legal',
        label: 'Aviso legal',
        path: 'content/legal',
        format: 'json',
        ui: fixedDocuments,
        fields: [
          text('commercialName', 'Nombre comercial'),
          { type: 'datetime', name: 'updated', label: 'Fecha de actualización', required: true, ui: { dateFormat: 'DD/MM/YYYY' } },
          optional('holder', 'Titular o denominación social'),
          optional('taxId', 'NIF'),
          optional('email', 'Correo electrónico'),
          optional('registeredAddress', 'Domicilio o dirección completa del establecimiento'),
          optional('registry', 'Datos registrales, si procede'),
          optional('authorization', 'Autorización previa y órgano supervisor, si procede'),
          optional('conductCodeUrl', 'Enlace al código de conducta, si procede'),
          { type: 'string', name: 'priceTaxes', label: 'Impuestos en el precio de la carta', options: [
            { value: 'included', label: 'Incluidos' },
            { value: 'excluded', label: 'Excluidos' },
          ] },
          optional('deliveryCharges', 'Gastos de reparto, si procede'),
        ],
      },
      {
        name: 'business',
        label: 'Datos compartidos del negocio',
        path: 'content/business',
        format: 'json',
        ui: fixedDocuments,
        fields: [
          image('logo', 'Logo'),
          image('heroImage', 'Fotografía de portada'),
          image('promoImage', 'Fotografía del especial'),
          optional('phoneLabel', 'Teléfono visible'),
          optional('phoneNumber', 'Número para llamadas'),
          text('placeholder', 'Teléfono de muestra'),
          { type: 'string', name: 'featuredIds', label: 'Identificadores de platos destacados', list: true, required: true },
          optional('instagram', 'Enlace de Instagram'),
          text('address', 'Dirección'),
          { type: 'number', name: 'latitude', label: 'Latitud' },
          { type: 'number', name: 'longitude', label: 'Longitud' },
          optional('mapsUrl', 'Enlace del mapa'),
          optional('googleReviewsUrl', 'Enlace oficial de las reseñas de Google'),
          { type: 'number', name: 'googleRating', label: 'Valoración verificada de Google (de 1 a 5)' },
          {
            type: 'object', name: 'openingHours', label: 'Horario semanal',
            fields: days.map((name, index) => ({
              type: 'object', name,
              label: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'][index],
              fields: [optional('first', 'Primer turno'), optional('second', 'Segundo turno')],
            })),
          },
          { type: 'boolean', name: 'showOffers', label: 'Mostrar promociones' },
          { type: 'boolean', name: 'menuIsDemo', label: 'Mostrar el aviso de carta de demostración' },
        ],
      },
    ],
  },
});
