// Routes
import { Routes, provideRouter } from '@angular/router';

// Authentication
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';

// Dashboard & it's contents
import { Dashboard } from './components/header/dashboard/dashboard';

// Equipment
import { EquipmentList } from './components/equipment/equipment-list/equipment-list';
import { EquipmentForm } from './components/equipment/equipment-form/equipment-form';

// User
import { UserList } from './components/user/user-list/user-list';
import { UserForm } from './components/user/user-form/user-form';

// Notification
import { Notification } from './components/notification/notification';

// Request
import { RequestList } from './components/request/request-list/request-list';
import { RequestForm } from './components/request/request-form/request-form';
import { RequestDetail } from './components/request/request-detail/request-detail';

// Role
import { RoleForm } from './components/role/role-form/role-form';
import { RoleList } from './components/role/role-list/role-list';

// Authguard
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    // Authentication
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },
  {
    path: 'auth/login',
    component: Login,
  },
  {
    path: 'auth/register',
    component: Register,
  },
  {
    // Dashboard route
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      // Equipment route
      {
        path: '',
        redirectTo: 'equipment',
        pathMatch: 'full',
      },
      {
        path: 'equipment',
        component: EquipmentList,
      },
      {
        path: 'equipment/add',
        component: EquipmentForm,
      },
      {
        path: 'equipment/edit/:id',
        component: EquipmentForm,
      },
      // Notification route
      {
        path: 'notification',
        component: Notification,
      },
      // User route
      {
        path: 'user',
        component: UserList,
      },
      {
        path: 'user/add',
        component: UserForm,
      },
      {
        path: 'user/edit',
        component: UserForm,
      },
      // Request routes
      {
        path: 'request',
        component: RequestList,
      },
      {
        path: 'request/add',
        component: RequestForm,
      },
      {
        path: 'request/:id',
        component: RequestDetail,
      },
      // Role routes
      {
        path: 'roles',
        component: RoleList,
      },
      {
        path: 'roles/add',
        component: RoleForm,
      },
      {
        path: 'roles/edit/:id',
        component: RoleForm,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];

export const appRouting = provideRouter(routes);
