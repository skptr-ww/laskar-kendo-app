import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {MyAppService} from '../my-app.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-my-login-app',
  standalone: false,
  templateUrl: './my-login-app.html',
  styleUrl: './my-login-app.css',
})
export class MyLoginApp implements OnInit{
  frmUser: FormGroup = new FormGroup({});

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public myAppService: MyAppService,
    private router: Router
  ) {
    this.frmUser = this.fb.group({
      username: [null, Validators.required],
      password: [null, Validators.required]
    })
  }

  ngOnInit(): void {

  }

  ClickSubmit() {
    this.myAppService.isLoading = true;
    this.http.post('/myApp/find-by-query', {
      collectionName: 'users',
      query: this.frmUser.value
    }, {}).subscribe({
      next: (value: any) => {
        if (value) {
          delete value.password;
          this.myAppService.myUsers = value;
          this.myAppService.isLoading = false;
          this.myAppService.toastMsg.SetValue('success', ['Success', 'have a nice day'], 2000, true);
          setTimeout(() => {
            this.myAppService.toastMsg.show = false;
          }, 1000)
          this.router.navigate(['/dashboard']);
        } else {
          this.myAppService.isLoading = false;
          this.myAppService.toastMsg.SetValue('error', ['Invalid user or password', 'please try again'], 1000, true)
        }
      },
      error: error => {
        console.log(error);
      },
      complete: () => {
      }
    });
  }
}
