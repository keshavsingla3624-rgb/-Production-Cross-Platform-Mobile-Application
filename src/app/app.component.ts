
import { Component } from '@angular/core';

import {
  IonApp,
  IonRouterOutlet,
  IonIcon
} from '@ionic/angular/standalone';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  listOutline,
  calendarOutline,
  personOutline,
  settingsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,

  template: `
    <ion-app>

      <div class="app-content">
        <ion-router-outlet></ion-router-outlet>
      </div>

      <nav class="bottom-nav">

        <a routerLink="/home"
           routerLinkActive="active"
           [routerLinkActiveOptions]="{ exact: true }">

          <ion-icon name="home-outline"></ion-icon>
          <span>Home</span>

        </a>

        <a routerLink="/tasks"
           routerLinkActive="active">

          <ion-icon name="list-outline"></ion-icon>
          <span>Tasks</span>

        </a>

        <a routerLink="/calendar"
           routerLinkActive="active">

          <ion-icon name="calendar-outline"></ion-icon>
          <span>Calendar</span>

        </a>

        <a routerLink="/profile"
           routerLinkActive="active">

          <ion-icon name="person-outline"></ion-icon>
          <span>Profile</span>

        </a>

        <a routerLink="/settings"
           routerLinkActive="active">

          <ion-icon name="settings-outline"></ion-icon>
          <span>Settings</span>

        </a>

      </nav>

    </ion-app>
  `,

  styleUrls: ['./app.component.scss'],

  imports: [
    IonApp,
    IonRouterOutlet,
    IonIcon,
    RouterLink,
    RouterLinkActive
  ]
})
export class AppComponent {

  constructor() {
    addIcons({
      homeOutline,
      listOutline,
      calendarOutline,
      personOutline,
      settingsOutline
    });
  }

}
