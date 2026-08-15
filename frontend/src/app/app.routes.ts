// import { Routes } from '@angular/router';

// export const routes: Routes = [];

import { Routes } from '@angular/router';
import { Chatbot } from './chatbot/chatbot';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'chatbot',
    pathMatch: 'full'
  },
  {
    path: 'chatbot',
    component: Chatbot
  },
  {
    path: '**',
    redirectTo: 'chatbot'
  }
];
