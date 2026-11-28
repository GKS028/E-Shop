import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../Services/auth.service';
import { ResponseDto } from '../Models/response';
import { LoginResData } from '../Models/Auth';
import { NotificationService } from '../notification/notification.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router,private toastify:NotificationService) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    })
  }

  Login() {
    if (this.loginForm.valid) {
      this.authService.Login({
        email: this.loginForm.get('email')?.value,
        password: this.loginForm.get('password')?.value
      })
      .subscribe(
        {
          next: (res: ResponseDto<LoginResData>) => {
            if (res.isSuccessed == true) {

              this.router.navigateByUrl("");
            }
            else {
              this.toastify.Error(res.message);
              // toast integration
              //alert(res.message)
            }
          }
        }
      )
    }
  }
}