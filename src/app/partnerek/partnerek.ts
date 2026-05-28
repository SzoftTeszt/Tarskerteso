import { Component, inject } from '@angular/core';
import { Base } from '../base';
import { JsonPipe } from '@angular/common';
import { SearchPipe } from '../search-pipe';
import { SearchService } from '../search-service';

@Component({
  selector: 'app-partnerek',
  imports: [JsonPipe, SearchPipe],
  templateUrl: './partnerek.html',
  styleUrl: './partnerek.css',
})
export class Partnerek {

  baseService = inject(Base)
  searchService =inject(SearchService)
  partnerek:any=[]
  searchSignal =this.searchService.keresoSignal

  constructor(){
    this.baseService.getAll().subscribe(
      (res)=>this.partnerek=res
    )
  }

}
