/**
 * ====================================================================
 * BIBI LACOSTE ART — CATÁLOGO CENTRAL DE OBRAS ORIGINALES
 * Actualizado automáticamente desde el Panel de Curaduría
 * ====================================================================
 */

const artworks = [
  {
    "id": "art-1",
    "title": "Solapado",
    "technique": "Acrílico, acuarelas",
    "dimensions": "70 × 50 cm",
    "year": "2025",
    "image": "assets/artworks/solapado_1.webp",
    "available": true,
    "category": "acrilico",
    "price": 100
  },
  {
    "id": "art-2",
    "title": "Maracuyá",
    "technique": "Acrílico",
    "dimensions": "70 × 50 cm",
    "year": "2025",
    "image": "assets/artworks/maracuy__2.webp",
    "available": true,
    "category": "acrilico",
    "price": 100
  },
  {
    "id": "art-3",
    "title": "Cancelando",
    "technique": "Acrílico, papeles,  paspartú",
    "dimensions": "70 × 50 cm",
    "year": "2025",
    "image": "assets/artworks/cancelado_3.webp",
    "available": true,
    "category": "mixta",
    "price": 200
  },
  {
    "id": "art-4",
    "title": "Verano",
    "technique": "Acrílico",
    "dimensions": "50 × 35 cm",
    "year": "2025",
    "image": "assets/artworks/verano_4.webp",
    "available": true,
    "category": "acrilico",
    "price": 50
  },
  {
    "id": "art-5",
    "title": "Otoño",
    "technique": "Acrílico, papeles sobre paspartú",
    "dimensions": "50 × 35 cm",
    "year": "2025",
    "image": "assets/artworks/oto_o_5.webp",
    "available": true,
    "category": "acrilico",
    "price": 50
  },
  {
    "id": "art-6",
    "title": "Chocolat d'Or",
    "technique": "Acrilico, acuarela, papeles, paspartú",
    "dimensions": "40 × 30 cm",
    "year": "2025",
    "image": "assets/artworks/chocolat_d_or_6.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-7",
    "title": "El Inicio",
    "technique": "Acrílico, papeles sobre paspartú",
    "dimensions": "70 × 50 cm",
    "year": "2024",
    "image": "assets/artworks/el_inicio_7.webp",
    "available": false,
    "category": "mixta",
    "price": 0
  },
  {
    "id": "art-8",
    "title": "Araucaria",
    "technique": "Acrílico, papeles, paspartú",
    "dimensions": "70 × 50 cm",
    "year": "2024",
    "image": "assets/artworks/araucaria_8.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-9",
    "title": "Sobriedad",
    "technique": "Acrílico,papeles, paspartú",
    "dimensions": "50 × 35 cm",
    "year": "2024",
    "image": "assets/artworks/sobriedad_9.webp",
    "available": false,
    "category": "acrilico",
    "price": 0
  },
  {
    "id": "art-11",
    "title": "Aquiles",
    "technique": "Acrílico, papeles, paspartú",
    "dimensions": "50x35 cm",
    "year": "2025",
    "image": "assets/artworks/aquiles_11.webp",
    "available": false,
    "category": "mixta",
    "price": 0
  },
  {
    "id": "art-12",
    "title": "Disgregado",
    "technique": "Acriílico, papeles, paspartú",
    "dimensions": "70 × 50 cm",
    "year": "2025",
    "image": "assets/artworks/disgregado_12.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-13",
    "title": "San Colombano",
    "technique": "Acrílico,papeles,paspartú",
    "dimensions": "50 x 35 cm",
    "year": "2024",
    "image": "assets/artworks/san_colombano_13.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-14",
    "title": "Sueños",
    "technique": "Acrílico, papeles sobre paspartú",
    "dimensions": "50 × 35 cm",
    "year": "2025",
    "image": "assets/artworks/sue_os_14.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-15",
    "title": "Virapitá",
    "technique": "Acrílico, tinta, papeles sobre paspartú",
    "dimensions": "50 x 35 cm",
    "year": "2025",
    "image": "assets/artworks/virapit__15.webp",
    "available": false,
    "category": "mixta",
    "price": 0
  },
  {
    "id": "art-16",
    "title": "1883",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50x35 cm",
    "year": "",
    "image": "assets/artworks/1883.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-17",
    "title": "Ancellotta",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/ancellotta.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-18",
    "title": "Arroceras",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/arroceras.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-19",
    "title": "Caminos y Vidas",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/caminos_y_vidas.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-20",
    "title": "Cepas",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/cepas.webp",
    "available": true,
    "category": "mixta",
    "price": 80
  },
  {
    "id": "art-21",
    "title": "Comienzos",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/comienzos.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-22",
    "title": "Cítricos",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/citricos.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-23",
    "title": "Dos Continentes",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/dos_continentes.webp",
    "available": true,
    "category": "mixta",
    "price": 50
  },
  {
    "id": "art-24",
    "title": "Escobajo y Rosas",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/escobajo_y_rosas.webp",
    "available": true,
    "category": "mixta",
    "price": 60
  },
  {
    "id": "art-25",
    "title": "Frutos del Delta",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/frutos_del_delta.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-26",
    "title": "Luna de Siembra",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/luna_de_siembra.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-27",
    "title": "Mandatos",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/mandatos.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-28",
    "title": "Olivares",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/olivares.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-29",
    "title": "Puro",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/puro.webp",
    "available": true,
    "category": "mixta",
    "price": 80
  },
  {
    "id": "art-30",
    "title": "Semillas 1/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_1_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-31",
    "title": "Semillas 2/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_2_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-32",
    "title": "Semillas 3/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_3_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-33",
    "title": "Semillas 4/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_4_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-34",
    "title": "Semillas 5/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_5_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-35",
    "title": "Semillas 6/6",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/semillas_6_6.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  },
  {
    "id": "art-36",
    "title": "Taipas",
    "technique": "Acrílico, papeles sobre papel 350 g",
    "dimensions": "50 x 35 cm",
    "year": "",
    "image": "assets/artworks/taipas.webp",
    "available": true,
    "category": "mixta",
    "price": 70
  }
];

// Compatibilidad con entornos modulares / Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { artworks };
}
