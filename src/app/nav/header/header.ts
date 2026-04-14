import { Component, inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from "@angular/router";
import { NgFor, NgIf } from "@angular/common";
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-header',
  imports: [RouterLink, NgFor, NgIf,CommonModule,RouterModule,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  router = inject(Router)
  keyword = ''
  platformId = inject(PLATFORM_ID)
  search(){
    console.log('keyword:', this.keyword)
    if(this.keyword.trim()){
      this.router.navigate(['/search'], {queryParams: {q: this.keyword}})
    }
  }

  get user(){
    if(!isPlatformBrowser(this.platformId)) return null
    const u = sessionStorage.getItem('user')
    return u ? JSON.parse(u) : null
  }
  logout(){
    sessionStorage.removeItem('user')
  }
}
