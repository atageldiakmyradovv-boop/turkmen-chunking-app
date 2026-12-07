import type { Lesson } from '../types';

// Demo clips use Google's public sample-video bucket and are intended for playback testing.
const demoVideo = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/';

export const lessons: Lesson[] = [
  {
    id: 'everyday-01', category: 'everyday', title: 'Ir ýatmak', subtitle: 'Günüň soňunda tebigy sözleýiş',
    exerciseType: 'builder', hint: '“Hit the sack” resmi däl gepleşikde ýatmaga gitmek diýmekdir.',
    chunks: [
      { en: "I'm gonna", tk: 'Men ...-jak', note: '“Gonna” gündelik gepleşikde “going to” sözüniň gysgaldylan görnüşidir.' },
      { en: 'hit the sack', tk: 'ýatmaga gitmek', note: 'Göçme manyda “halta urmak” däl; ýatmaga gitmegi aňladýar.' },
      { en: 'early tonight', tk: 'şu gije ir', note: 'Şu gün agşam adaty wagtdan ir ýatjakdygyňy aýdýar.' }
    ]
  },
  {
    id: 'everyday-02', category: 'everyday', title: 'Bir salym garaş', subtitle: 'Söhbetde säginmek üçin',
    exerciseType: 'matching', hint: 'Bu gysga söz düzümi söhbetdeşden az wagt garaşmagyny haýyş edýär.',
    chunks: [
      { en: 'Hang on', tk: 'Bir salym garaş', note: 'Telefonda ýa-da ýüzbe-ýüz gepleşikde säginmegi haýyş etmek üçin ulanylýar.' },
      { en: 'I’ll be right back', tk: 'Häzir dolanyp geljek', note: 'Gysga wagtlyk gidip, tiz dolanjakdygyňy bildirýär.' }
    ]
  },
  {
    id: 'everyday-03', category: 'everyday', title: 'Gowy görünýär', subtitle: 'Bir zada razy bolmak',
    exerciseType: 'fill', hint: '“Sounds good” teklibi eşideniňde onuň saňa ýaraýandygyny görkezýär.',
    chunks: [
      { en: 'That sounds good', tk: 'Bu gowy ýaly', note: 'Teklibi makullamak ýa-da oňa razy bolmak üçin aýdylýar.' },
      { en: 'Let’s do it', tk: 'Geliň, şeýle edeliň', note: 'Karara gelip, işe başlamaga taýýar bolanyňy görkezýär.' }
    ]
  },
  {
    id: 'everyday-04', category: 'everyday', title: 'Alada etme', subtitle: 'Köşeşdirmek we ynandyrmak',
    exerciseType: 'builder', hint: '“No worries” minnetdarlyga jogap ýa-da köşeşdiriji söz hökmünde gelýär.',
    chunks: [
      { en: 'No worries', tk: 'Alada etme', note: '“Mesele ýok” ýa-da “alada etme” diýen rahat, resmi däl jogap.' },
      { en: 'I’ve got you', tk: 'Men saňa kömek ederin', note: 'Goldaw berjekdigiňi we ýeke goýmajakdygyňy aňladýar.' }
    ]
  },
  {
    id: 'everyday-05', category: 'everyday', title: 'Men bar', subtitle: 'Dostlaryň bilen meýilnama düz',
    exerciseType: 'matching', hint: '“I’m in” bir teklibe goşulýandygyňy gysga we tebigy aýdýar.',
    chunks: [
      { en: 'I’m in', tk: 'Men hem gatnaşýaryn', note: 'Çärä ýa-da meýilnama razy bolup, goşulýandygyňy bildirýär.' },
      { en: 'Count me in', tk: 'Meni hem goş', note: 'Şol meýilnamada seniň hem bolmagyňy isleýändigiňi aýdýar.' }
    ]
  },
  {
    id: 'movie-01', category: 'movie', title: 'Güýç seniň bilen bolsun', subtitle: 'Kosmos başdan geçirmelerinden nusgawy replika',
    exerciseType: 'fill', hint: '“May the Force be with you” hoşlaşykda ýa-da üstünlik arzuw edilende ulanylýar.',
    videoUrl: `${demoVideo}ForBiggerJoyrides.mp4`, videoAttribution: 'Google public sample video — synag klibi',
    chunks: [
      { en: 'May the Force', tk: 'Güýç ... bolsun', note: 'Bu ýerde “Force” adatdan daşary güýç düşünjesidir.' },
      { en: 'be with you', tk: 'seniň bilen', note: 'Biriniň ýanynda bolmagy ýa-da oňa ýoldaşlyk etmegi aňladýar.' }
    ]
  },
  {
    id: 'movie-02', category: 'movie', title: 'Ýene duşuşarys', subtitle: 'Gahrymançylykly hoşlaşyk',
    exerciseType: 'builder', hint: '“I’ll be back” geljekde gaýdyp geljekdigiňi ynamly aýdýar.',
    videoUrl: `${demoVideo}ForBiggerEscapes.mp4`, videoAttribution: 'Google public sample video — synag klipi',
    chunks: [
      { en: 'I’ll be back', tk: 'Men ýene dolanyp gelerin', note: 'Gysga, ynamly wada: häzir gidýärin, ýöne gaýdyp gelerin.' }
    ]
  },
  {
    id: 'movie-03', category: 'movie', title: 'Durmuşyň gutusy', subtitle: 'Durmuş baradaky meşhur deňeşdirme',
    exerciseType: 'matching', hint: '“A box of chocolates” öňünden nämäniň çykjagyny bilmezligiň metaforasydyr.',
    videoUrl: `${demoVideo}ForBiggerFun.mp4`, videoAttribution: 'Google public sample video — synag klipi',
    chunks: [
      { en: 'Life is like', tk: 'Durmuş ... meňzeýär', note: 'Bir düşünjäni başga bir zat bilen deňeşdirip başlaýar.' },
      { en: 'a box of chocolates', tk: 'bir guty şokolada', note: 'Bu meňzetmede netijäniň öňünden belli däldigini aňladýar.' },
      { en: 'you never know what you’re gonna get', tk: 'näme aljagyňy hiç wagt bilmersiň', note: 'Geljekde näme boljagyny öňünden anyk bilip bolmaýandygyny aýdýar.' }
    ]
  },
  {
    id: 'movie-04', category: 'movie', title: 'Seniň bilen gürleşýärin', subtitle: 'Güýçli, gönümel ýüzlenme',
    exerciseType: 'fill', hint: 'Bu replika gahrymanyň hut özüne ýüzlenilýändigini nygtaýar.',
    videoUrl: `${demoVideo}ForBiggerMeltdowns.mp4`, videoAttribution: 'Google public sample video — synag klipi',
    chunks: [
      { en: 'You talking to me?', tk: 'Sen meniň bilen gürleşýärsiňmi?', note: 'Geň galmak ýa-da garşydaşyna gönümel ýüzlenmek üçin ulanylýar.' }
    ]
  },
  {
    id: 'movie-05', category: 'movie', title: 'Özüňi gowy duý, Luk', subtitle: 'Ataly-ogul arasyndaky dramatik pursat',
    exerciseType: 'builder', hint: 'Bu gysga replika birine öz şahsyýetini açyp görkezýän möhüm hakykaty aýdýar.',
    videoUrl: `${demoVideo}ForBiggerJoyrides.mp4`, videoAttribution: 'Google public sample video — synag klipi',
    chunks: [
      { en: 'Luke', tk: 'Luk', note: 'Ýüzlenilýän gahrymanyň ady.' },
      { en: 'I am your father', tk: 'Men seniň kakaň', note: '“Your” eýelik bildirýär; “father” bolsa kaka diýmekdir.' }
    ]
  }
];
