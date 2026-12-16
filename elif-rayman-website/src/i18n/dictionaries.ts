import type { Dict, DictLocale } from './config';
import deUi from './phrases/de.ui.json';
import deContent from './phrases/de.content.json';
import frUi from './phrases/fr.ui.json';
import frContent from './phrases/fr.content.json';
import esUi from './phrases/es.ui.json';
import esContent from './phrases/es.content.json';
import itUi from './phrases/it.ui.json';
import itContent from './phrases/it.content.json';
import nlUi from './phrases/nl.ui.json';
import nlContent from './phrases/nl.content.json';
import plUi from './phrases/pl.ui.json';
import plContent from './phrases/pl.content.json';
import roUi from './phrases/ro.ui.json';
import roContent from './phrases/ro.content.json';
import ruUi from './phrases/ru.ui.json';
import ruContent from './phrases/ru.content.json';
import ukUi from './phrases/uk.ui.json';
import ukContent from './phrases/uk.content.json';
import arUi from './phrases/ar.ui.json';
import arContent from './phrases/ar.content.json';
import faUi from './phrases/fa.ui.json';
import faContent from './phrases/fa.content.json';

export const ui: Record<DictLocale, Dict> = {
  de: deUi,
  fr: frUi,
  es: esUi,
  it: itUi,
  nl: nlUi,
  pl: plUi,
  ro: roUi,
  ru: ruUi,
  uk: ukUi,
  ar: arUi,
  fa: faUi,
};
export const content: Record<DictLocale, Dict> = {
  de: deContent,
  fr: frContent,
  es: esContent,
  it: itContent,
  nl: nlContent,
  pl: plContent,
  ro: roContent,
  ru: ruContent,
  uk: ukContent,
  ar: arContent,
  fa: faContent,
};
