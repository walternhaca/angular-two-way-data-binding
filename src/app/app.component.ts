import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Simple Form';
  firstName: string = '';
  lastName: string = '';
  street: string = '';

  handleInputValue(event: string){
    this.firstName = event;
  }

  handleInputChange(event: string){
    console.log(event);
    //....
  }
}
