import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iblog, Ires } from '../model/blog';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BlogService {

  blogbase_url:string = environment.blog_url

  BLOG_URL = `${this.blogbase_url}/blogs.json`

  constructor(
    private _http:HttpClient
  ) { }

fetchblogdata():Observable<Iblog[]>{
  return this._http.get<Ires>(this.BLOG_URL)
  .pipe(
    map((obj:Ires)=>{
      let blogarry:Array<Iblog> = []
      for(const key in obj){
        blogarry.unshift({...obj[key],userId:key})
      }
      return blogarry
    })
  )
}


getblogById(id:string):Observable<Iblog>{
  let singleurl = `${this.blogbase_url}/blogs/${id}.json`
  return this._http.get<Iblog>(singleurl)
}

addblogs(nblog:Iblog):Observable<any>{
let newblogurl = `${this.blogbase_url}/blogs.json`
return this._http.post<any>(newblogurl,nblog)
}

updateblog(ublog:Iblog):Observable<any>{
let updatedobj = `${this.blogbase_url}/blogs/${ublog.userId}.json`
return this._http.patch<any>(updatedobj,ublog)
}

onremove(rid:string):Observable<any>{
  let removeurl = `${this.blogbase_url}/blogs/${rid}.json`
  return this._http.delete<any>(removeurl)
}


}
