import { Routes } from '@angular/router';
import { StandardHtmlPlayer } from './standard-html-player/standard-html-player';
import { Videogular } from './videogular/videogular';
import { Home } from './home/home';

export const appRoutes: Routes = [
  {path: 'standard', component: StandardHtmlPlayer},
  {path: 'videogular', component: Videogular},
  {path: '', component: Home},
];
