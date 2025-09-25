

// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';
// import { MatTableModule } from '@angular/material/table';

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [ReactiveFormsModule, CommonModule, MatTableModule, ],
//   templateUrl: './home.html'
// })
// export class HomeComponent {
//   userForm: FormGroup;
//   submittedData: any = null;

//   users: any[] = []; // Store all submissions for the table
//   displayedColumns: string[] = ['username', 'password', 'email', 'age'];

//   constructor(private fb: FormBuilder) {
//     this.userForm = this.fb.group({
//       username:['',],
//       password: [''],
//       email: [''],
//       age: ['']
//     });
//   }

//    onSubmit() {
//     this.submittedData = this.userForm.value; // Save form data
//     console.log(" Submitted Data:", this.submittedData); // Log to console


//   if(this.userForm.valid){
//     this.users=[...this.users,this.userForm.value];
//     this.userForm.reset();
//   }
//    }
// }


// ===================2============
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MatTableModule],
  templateUrl: './home.html'
})
export class HomeComponent {
  userForm: FormGroup;
  users: any[] = [];
  displayedColumns: string[] = ['username', 'password', 'email', 'age'];

 submittedData: any = null;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(100)]]
    });
  }

  onSubmit() {

     this.submittedData = this.userForm.value; // Save form data
  console.log(" Submitted Data:", this.submittedData); // Log to console


    if (this.userForm.invalid) {
      alert("wrong credentials")
      console.log("Form Invalid");
      this.userForm.markAllAsTouched(); // show validation messages
      return;
    }

    console.log("✅ Submitted Data:", this.userForm.value);
    this.users = [...this.users, this.userForm.value];
    this.userForm.reset();
  }

  // Helper getter for easy access in template
  get f() {
    return this.userForm.controls;
  }
}

