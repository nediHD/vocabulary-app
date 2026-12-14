import { supabase } from './supabase'

// Podcast-Folgen (rein französisch). Die Audiodateien liegen im öffentlichen
// Supabase-Bucket „podcast-audio" unter podcast/<datei>.
// `words` = die NEUEN Wörter dieser Folge (genau so, wie sie in `cards.french` stehen).
// `formId` = Zeitform aus lib/grammar.js, die nach der Wörter-Übung geübt wird.
// Neue Folge hinzufügen: Audio in den Bucket legen und hier einen Eintrag ergänzen.
export const PODCAST_EPISODES = [
  {
    id: 1,
    title: 'Le passé composé (A) – Une journée à la mairie',
    tense: 'Passé composé',
    formId: 'passe-compose',
    audio: 'podcast/folge_01.mp3',
    words: [
      "s'inscrire", 'se débrouiller', 'se fâcher', 'franchir', 'chuchoter', 'bavarder', 'essuyer',
      'la mairie', 'la serrure', 'la veille', 'le goûter', 'la cachette', 'le défi', 'la pelouse', 'la poussette',
      'agacé', 'mouillé', 'étourdi', 'rassasié', 'solitaire',
      'se rendre compte', 'avoir honte', "d'un bond", 'faire les cent pas', 'dès que', 'désormais',
    ],
  },
  {
    id: 2,
    title: 'Le passé composé (B) – Le grenier de Mamie Odile',
    tense: 'Passé composé',
    formId: 'passe-compose',
    audio: 'podcast/folge_02_v2.mp3',
    words: [
      'repérer', "s'entrechoquer", "s'étirer", 'crocheter', 'somnoler', 'vomir', 'se redresser',
      'le chancre', "l'accès de colère", 'le don', 'le tablier', 'le recoin', 'le deuil', 'le tarin',
      'translucide', 'railleur', 'plié', 'mal ourlé', 'tassé contre',
      "ne pas avoir l'air dans son assiette", 'tenir la route', 'être à côté de la plaque', 'au fil de',
    ],
  },
  {
    id: 3,
    title: 'Le passé composé (C) – La valise de Tonton Félix',
    tense: 'Passé composé',
    formId: 'passe-compose',
    audio: 'podcast/folge_03.mp3',
    words: [
      "s'emporter", 'enserrer', 'chanceler', 'contourner', 'grogner', 'râler contre', 'se déchaîner', 'talonner',
      'la peine', 'la trousse de toilette', 'la prise de vue', 'le fer forgé', 'le toutou', "l'accoudoir", 'le gâchis',
      'interminable', 'verni', 'morne', 'ridé', 'accusateur',
      'défaire sa valise', 'avec préméditation', 'ne pas faire long feu',
    ],
  },
  {
    id: 4,
    title: "L'imparfait (A) – Les dimanches chez Mamie Odile",
    tense: 'Imparfait',
    formId: 'imparfait',
    audio: 'podcast/folge_04.mp3',
    words: [
      'dégénérer', 'décéder', 'retentir', 'débrancher', 'bégayer', 'bafouiller', 'intervenir',
      'la grenouillère', 'le col roulé', 'la cruauté', "l'escroc", 'le bout', 'la fraternité', "l'asile",
      'efflanqué', 'resplendissant', 'impassible', 'décapité', 'repoussant',
      'faire mine de', 'Ça me dépasse', 'faire des histoires à',
    ],
  },
  {
    id: 5,
    title: "L'imparfait (B) – Le dimanche du figuier et du berceau",
    tense: 'Imparfait',
    formId: 'imparfait',
    audio: 'podcast/folge_05.mp3',
    words: [
      'frétiller', 'ronfler', "s'agiter", 'se tortiller', 'tapoter', "s'accroupir", 'rétorquer',
      'le berceau', 'le jouet', 'le buisson', 'le figuier', 'le grillage', 'la clairière', 'la gorgée',
      'lugubre', 'rancunier', 'apaisant', 'indigné', 'frêle',
      'en pleine forme', 'ne pas se laisser abattre', 'on aurait dit',
    ],
  },
  {
    id: 6,
    title: "Le plus-que-parfait (A) – Le magasin d'occasions de Tonton Émile",
    tense: 'Plus-que-parfait',
    formId: 'plus-que-parfait',
    audio: 'podcast/folge_06.mp3',
    words: [
      'empiler', 'coudre', 'enfiler', 'ramper', 'bourdonner', "s'épuiser", 'se moucher',
      "le magasin d'occasions", 'le gobelet', 'le flacon', 'la planche', 'la poutre', 'le chignon', "l'évier", 'les sanglots',
      'bondé', 'étroit', 'somptueux', 'ébloui',
      'de son plein gré', 'laisser paraître', 'ça ne colle pas avec',
    ],
  },
  {
    id: 7,
    title: "Le plus-que-parfait (B) – La nuit à l'animalerie de Madame Rosa",
    tense: 'Plus-que-parfait',
    formId: 'plus-que-parfait',
    audio: 'podcast/folge_07.mp3',
    words: [
      "l'animalerie", 'le gardien', 'le gérant', 'les croquettes', 'le sédatif', 'les cernes', 'les frais', 'la dette', 'le tort', 'le fossé', 'la crasse',
      'sale', 'affamé', 'dégoûté', 'roulé en boule',
      'lécher', 'traîner', 'toquer à', 'gronder', 'insister', 'se mêler de', 'virer',
    ],
  },
]

export function episodeById(id) {
  return PODCAST_EPISODES.find(e => e.id === id) || null
}

export function audioUrl(ep) {
  return supabase.storage.from('podcast-audio').getPublicUrl(ep.audio).data.publicUrl
}

// Lädt die Karten der Folge (nur Status „review") aus der DB – in der Reihenfolge der Folge.
export async function fetchEpisodeCards(ep) {
  const { data, error } = await supabase
    .from('cards')
    .select('*')
    .eq('status', 'review')
    .in('french', ep.words)
  if (error) throw error
  const byFrench = new Map((data || []).map(c => [c.french, c]))
  return ep.words.map(w => byFrench.get(w)).filter(Boolean)
}
