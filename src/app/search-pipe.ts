import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(tomb:any[], keresendo:string, gender:string): any {
    if (!tomb || tomb.length==0) return []
    if (!keresendo && !gender) return tomb
    // keresendo=keresendo.toLocaleLowerCase
    keresendo=keresendo.toLowerCase()
    const t2=tomb.filter(
      (elem)=> {
        return (elem.name+elem.introductions).toLowerCase().includes(keresendo)
      })
      return t2.filter((elem)=> {return elem.gender==gender})
  
  }

}
