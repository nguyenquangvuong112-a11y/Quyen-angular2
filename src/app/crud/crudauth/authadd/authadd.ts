import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; 
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormItemComponent, NzFormModule } from "ng-zorro-antd/form";
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzMessageService } from 'ng-zorro-antd/message';
import { IUser } from '../../../interface/all';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-authadd',
  imports: [
    ReactiveFormsModule,
    NzFormItemComponent,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzButtonModule,
    FormsModule
  ],
  templateUrl: './authadd.html',
  styleUrl: './authadd.css',
})
export class Authadd {
  useform = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    role: new FormControl('user')
  })
  message = inject(NzMessageService)
  http = inject(HttpClient)
  router = inject(Router)
  users: IUser[] = []

  onSubmit() {
    if (!this.useform.valid){
      this.useform.markAllAsTouched()
      this.message.error("Vui long dien day du thong tin")
      return;
    }
    const userdata = this.useform.value
    this.http.post(`http://localhost:3000/users`, userdata).subscribe({
      next: () => {
        this.message.success("Them thanh cong")
        this.router.navigate(['/admin/auth'])
      },
      error: (err) => {
        console.log(err)
        this.message.error("Them that bai")
      }
    })
  }
}
