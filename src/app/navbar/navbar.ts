import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../search-service';

@Component({
  selector: 'app-navbar',
  imports: [FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  searchService= inject(SearchService)
  keresoSzo=""
  

  setKereses(){
    console.log(this.keresoSzo)
    this.searchService.setKereso(this.keresoSzo)
  }
}
