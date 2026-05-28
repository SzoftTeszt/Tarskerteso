import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SearchService {
  private _keresoSignal=signal("")
  keresoSignal= this._keresoSignal.asReadonly()

  setKereso(k:string){
    this._keresoSignal.set(k)
  }
}
