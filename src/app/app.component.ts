import { Component, OnInit } from '@angular/core';
import { inject } from '@angular/core';
import { SpinnerService } from './service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  isspinner:boolean=false
  title = 'Blog-Task-2';

private _spinnerservice = inject(SpinnerService)

ngOnInit(): void {
   setTimeout(()=>{
    this._spinnerservice.spinnerobservable$
    .subscribe({
      next:res=>{
        this.isspinner=res
      }
    })
   },5000);
  }

}
