import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Iblog } from 'src/app/model/blog';
import { BlogService } from 'src/app/service/blog.service';

@Component({
  selector: 'app-blog-details',
  templateUrl: './blog-details.component.html',
  styleUrls: ['./blog-details.component.scss']
})
export class BlogDetailsComponent implements OnInit {

  blogId!:string
  blogobj!:Iblog

  constructor(
    private _blogservice:BlogService,
    private _routs:ActivatedRoute,
    private _router:Router
  ) { }

  ngOnInit(): void {
    this.getblogdetails()
  }

  getblogdetails(){
 this.blogId = this._routs.snapshot.paramMap.get('id')!
if(this.blogId){
  this._blogservice.getblogById(this.blogId)
  .subscribe(res => {
    this.blogobj=res
  })
}

// this.blogId=this._routs.snapshot.params['id']
// if(this.blogId){
//   this._blogservice.getblogById(this.blogId)
//   .subscribe(res => {
//     this.blogobj=res
//   })
// }


  }

  onremove(){
    this._blogservice.onremove(this.blogId)
    .subscribe({
      next:res=>{
        console.log(res);
        this._router.navigate(['blog'])
        
      }
    })
  }

}
