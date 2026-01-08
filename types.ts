export interface User {
  id: string;
  name: string;
  avatar: string;
}

export enum AppView {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  ADMIN = 'ADMIN'
}

export interface ApkConfig {
  version: string;
  url: string;
  releaseNotes: string;
  lastUpdated: string;
}