import { Component, OnInit, input, signal } from '@angular/core';
import { HeaderComponent } from "../components/header/header.component";
import { FooterComponent } from "../components/footer/footer.component";
import { StudentInfoComponent } from '../components/student-info/student-info.component';

@Component({
  selector: 'app-body',
  imports: [HeaderComponent, FooterComponent, StudentInfoComponent],
  templateUrl: './body.component.html',
  styleUrl: './body.component.css'
})

export class BodyComponent implements OnInit {

  value = ''
  count = signal(0)
  name = input('')
  surname = input('')
  isStudent = input(null)

  ngOnInit(): void {
    this.random()
  }

  incrementDefault() {
    this.count.update( (value ) => value + 1)
  }

  incrementGiorgiWay() {
    this.count.set(this.count() + 1)

  }

  graded(value:number) {
    console.log(value)
  }


  random() {
    console.log('This is Body Component')
  }

  getName() {
    // return this.name.toLocaleUpperCase
  }

}
