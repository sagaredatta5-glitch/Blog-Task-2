import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from './spinner.service';

@Injectable({
  providedIn: 'root'
})
export class IntercepterService implements HttpInterceptor {

  private _spinner=inject(SpinnerService)
 intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this._spinner.spinneremiter(true)
    let regclone = req.clone({
      setHeaders:{
        'content-type' : 'Application/json'
      }
    })
    return next.handle(regclone)
    .pipe(
      finalize(()=>{
        this._spinner.spinneremiter(false)
      })
    )
  }

  
}
