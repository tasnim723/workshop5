import { Routes } from '@angular/router';
import { StudentsListComponent } from './components/students-list/students-list';
import { StudentFormComponent } from './components/student-form/student-form';

export const routes: Routes = [
  { path: '', component: StudentsListComponent },
  { path: 'add', component: StudentFormComponent },
  { path: 'edit/:id', component: StudentFormComponent },
];

