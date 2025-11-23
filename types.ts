import React from 'react';

export enum ViewState {
  HOME = 'HOME',
  LAWS = 'LAWS',
  VACCINE_LIST = 'VACCINE_LIST',
  VACCINE_DETAIL = 'VACCINE_DETAIL',
  SCHEDULE = 'SCHEDULE',
  RISKS = 'RISKS',
  CHAT = 'CHAT'
}

export interface VaccineDetail {
  name: string;
  prevents: string;
  ingredients: string;
  schedule: string;
  sideEffects: string[];
  exposure: string;
  effectiveness: string;
}

export interface TimelineItem {
  age: string;
  vaccines: string[];
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface SectionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  colorClass: string;
}