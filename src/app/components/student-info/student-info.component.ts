import { Component, input, output} from '@angular/core';

@Component({
  selector: 'app-student-info',
  imports: [],
  templateUrl: './student-info.component.html',
  styleUrl: './student-info.component.css'
})
export class StudentInfoComponent {

  name = input('')
  surname = input('')
  age = input(0)
  grade = 0

  addGrade = output<number>()

  grading() {
    this.addGrade.emit(this.grade)
  }
}
