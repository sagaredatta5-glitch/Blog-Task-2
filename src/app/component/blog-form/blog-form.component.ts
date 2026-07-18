import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iblog } from 'src/app/model/blog';
import { BlogService } from 'src/app/service/blog.service';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {

blogform!:FormGroup
isineditmode:boolean=false
blogId!:string

  constructor(
    private _blogserv:BlogService,
    private _router:Router,
    private _routs:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createblogform()
    this.patchblogdata()
  }


patchblogdata(){
this.blogId = this._routs.snapshot.paramMap.get('id')!
console.log(this.blogId);

if(this.blogId){
this._blogserv.getblogById(this.blogId)
.subscribe({
  next:res=>{
    this.blogform.patchValue(res)
    this.isineditmode=true

  }
})
}
}


  createblogform(){
    this.blogform = new FormGroup({
      userName:new FormControl(null,[Validators.required]),
      image:new FormControl(null,[Validators.required]),
      content:new FormControl(null,[Validators.required]),
      userId:new FormControl(null,[Validators.required])
    })
  }

  onsubmit(){
    if(this.blogform.invalid){
      this.blogform.markAllAsTouched()
    }else{
      let newblog:Iblog ={
        ...this.blogform.value
      }
      this._blogserv.addblogs(newblog)
      .subscribe({
        next:res=>{
          console.log(res);
          this.blogform.reset()
          this._router.navigate(['/blog'])
          
        }
      })
    }
  }

  onupdateblog(){
    if(this.blogform.invalid){
      this.blogform.markAllAsTouched()
    }else{
      let updatedobj:Iblog={
         ...this.blogform.value,
         userId:this.blogId
      }
      this._blogserv.updateblog(updatedobj)
      .subscribe({
        next:res=>{
          console.log(res);
          this.isineditmode=false
          this.blogform.reset()
          this._router.navigate(['blog'])
          
        }
      })
    }
  }

}
