import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild([
      { path: '', component: TaskListComponent },
      { path: ':id', component: TaskDetailComponent }
    ]),
  ],
  declarations: [TaskListComponent, TaskDetailComponent],
})
export class TasksModule {}

