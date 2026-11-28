import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ResponseDto } from '../Models/response';
import { AuthService } from '../Services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  RegistrationForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.RegistrationForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      address: [''],
    }, { validators: this.validatePwAndConfirmPw() })
  }

  Register() {
    if (this.RegistrationForm.valid) {
      this.authService.RegisterUser({
        userName: this.RegistrationForm.get('userName')?.value,
        email: this.RegistrationForm.get('email')?.value,
        password: this.RegistrationForm.get('password')?.value,
        address: this.RegistrationForm.get('address')?.value
      })
      .subscribe({
        next: (res: ResponseDto<null>) => {
          if (res.isSuccessed) {
            this.router.navigateByUrl('/login');
          }
          else {
            alert(res.message)
          }
        }
      })
    }
  }

  private validatePwAndConfirmPw(): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
      var pw = formGroup.get('password')?.value;
      var confirmPw = formGroup.get('confirmPassword')?.value;
      const confirmPassword = formGroup.get('confirmPassword');
      if (pw !== confirmPw) {
        confirmPassword?.setErrors({ ...(confirmPassword.errors || {}), passWordMismatch: true });
        return { passWordMismatch: true };
      }
      else {
        if (confirmPassword?.hasError('passWordMismatch')) {
          const errors = { ...confirmPassword.errors };
          delete errors['passWordMismatch'];
          confirmPassword.setErrors(Object.keys(errors).length ? errors : null);
        }
        return null;
      }
    }
  }
}