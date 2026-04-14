import { Component } from '@angular/core';
import { Header } from "../../nav/header/header";
import { Footer } from "../../nav/footer/footer";
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-user-layout',
   standalone: true,
  imports: [Header,Footer,RouterOutlet, RouterModule, ],
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.css',
})
export class UserLayout {}
