import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
import { HeroSection } from './components/hero-section/hero-section';

@Component({
  imports: [ HeroSection],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
