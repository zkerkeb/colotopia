import { describe, expect, it } from 'vitest';
import { restoreFrenchAccents as restore } from '../src/lib/french-accents';

describe('restoreFrenchAccents', () => {
  it.each([
    ['Coloriage Sapin de Noel decore a imprimer gratuitement', 'Coloriage Sapin de Noël décoré à imprimer gratuitement'],
    ['Telecharge et imprime gratuitement ce coloriage de famille de champignons en foret. Parfait pour les enfants de 3 a 8 ans. Format A4, haute qualite.',
      'Télécharge et imprime gratuitement ce coloriage de famille de champignons en forêt. Parfait pour les enfants de 3 à 8 ans. Format A4, haute qualité.'],
    ['Village d hiver enneige', "Village d'hiver enneigé"],
    ['Tortue mosai que', 'Tortue mosaïque'],
    ['Cote bretonne', 'Côte bretonne'],
    ["Grenouille a l'etang", "Grenouille à l'étang"],
    ['Carte des Etats-Unis', 'Carte des États-Unis'],
    ['Parasaurolophus a crete', 'Parasaurolophus à crête'],
    ['Super-heros telepate', 'Super-héros télépathe'],
  ])('%s', (stored, published) => {
    expect(restore(stored)).toBe(published);
    expect(restore(published)).toBe(published);
  });

  it.each([
    'Fée peignant les ailes d\'un cerf-volant', 'Fée réparant une aile de papillon', 'La lettre A', 'La lettre D', 'La lettre L',
    'Côté jardin, un enfant colore une carte', 'Couronne de fleurs', 'Glace simple', 'Masque de carnaval', 'Il y a trois chats',
  ])('leaves correct text unchanged: %s', value => expect(restore(value)).toBe(value));
});
