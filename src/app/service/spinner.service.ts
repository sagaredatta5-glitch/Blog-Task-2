import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

private spinnerbehaver:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
spinnerobservable$ = this.spinnerbehaver.asObservable()

spinneremiter(flag:boolean){
this.spinnerbehaver.next(flag)
}

  constructor() { }
}
