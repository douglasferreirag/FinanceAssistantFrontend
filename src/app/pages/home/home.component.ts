import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../services/NavigationService.js';
import { Footer } from "../../layouts/footer/footer.js";
import { HomeComponentHeader } from '../../layouts/headers/home-component-header/home-component-header.js';
import { HomeComponentMain } from '../../layouts/mains/home-component-main/home-component-main.js';

;



@Component({
  selector: 'app-home',
  standalone: true, // ✅ standalone component
  imports: [FormsModule, Footer, HomeComponentMain, HomeComponentHeader], // ✅ habilita ngIf, ngFor e ngModel
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {


          constructor(public navigation: NavigationService) {}


          onNavigate(route: string) {
             this.navigation.goTo(route);
          }






}
