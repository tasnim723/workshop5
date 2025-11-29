import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students-list.html',
  styleUrl: './students-list.css',
})
export class StudentsListComponent implements OnInit {
  students: Student[] = [];

  constructor(private service: StudentService, private router: Router) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.service.getAll().subscribe((data) => (this.students = data));
  }

  editStudent(id: number): void {
    this.router.navigate(['/edit', id]);
  }

  deleteStudent(id: number): void {
    if (confirm('Delete this student?')) {
      this.service.delete(id).subscribe(() => this.loadStudents());
    }
  }

  addStudent(): void {
    this.router.navigate(['/add']);
  }
}

