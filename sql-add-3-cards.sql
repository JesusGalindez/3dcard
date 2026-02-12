-- Agregar 3 nuevas cartas
INSERT INTO cards (name, image_url, color1, color2, card_type, hp, description)
VALUES (
  'Neurona V (ES)',
  'https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/neurona-espanol.jpeg',
  '#00d4ff',
  '#ffd700',
  'standard',
  190,
  'Neurona V - Tipo Rayo. Potencial de Acción y Plasticidad Sináptica.'
);

INSERT INTO cards (name, image_url, color1, color2, color3, color4, color5, card_type, hp, description)
VALUES (
  'Neuron V (EN)',
  'https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/neurona-ingles.jpeg',
  '#00bcd4',
  '#ffeb3b',
  '#e91e63',
  '#00d4ff',
  '#ffd700',
  'rainbow',
  190,
  'Neuron V - Lightning type. Action Potential and Synaptic Plasticity.'
);

INSERT INTO cards (name, image_url, color1, color2, color3, color4, color5, card_type, hp, description)
VALUES (
  'Human Vitality',
  'https://jidkpgtwlccbidzxyouz.supabase.co/storage/v1/object/public/cards/vital.jpeg',
  '#ffd700',
  '#4b0082',
  '#ff1493',
  '#00ced1',
  '#9400d3',
  'rainbow',
  200,
  'Human Vitality - Energía vital con cristales y órganos luminosos.'
);
