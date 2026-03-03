import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { TasksComponent } from './pages/tasks/tasks';
import { CalendarComponent } from './pages/calendar/calendar';
import { TeamComponent } from './pages/team/team';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: Dashboard },
      { path: 'tasks', component: TasksComponent },    // Enable tasks page
      { path: 'calendar', component: CalendarComponent },
      { path: 'team', component: TeamComponent },
      // { path: 'calendar', component: CalendarComponent },
    ]
  }
];