import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder,FormGroup,ReactiveFormsModule,Validators} from '@angular/forms';
import {Router,ActivatedRoute} from '@angular/router';
import { Auth } from '../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
   templateUrl: './login.html',
   styleUrl: './login.css',
})
export class Login{

  loginForm: FormGroup;

  error = '';

  returnUrl = '/home';

  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.loginForm = this.fb.group({

      username: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(4)
        ]
      ]

    });

    this.returnUrl =
      this.route.snapshot.queryParams['returnUrl']
      || '/home';
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  login(): void {

    this.error = '';

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    const username =
      this.loginForm.value.username;

    const password =
      this.loginForm.value.password;

    const loginCorrecto =
      this.auth.login(
        username,
        password
      );

    if (loginCorrecto) {

      this.router.navigateByUrl(
        this.returnUrl
      );

    } else {

      this.error =
        'Usuario o contraseña incorrectos.';

    }
  }
}
