import { Component, Input, OnInit } from '@angular/core';
import { log } from 'node:console';
import { Iblog } from 'src/app/model/blog';

@Component({
  selector: 'app-blog-card',
  templateUrl: './blog-card.component.html',
  styleUrls: ['./blog-card.component.scss']
})
export class BlogCardComponent implements OnInit {

  @Input() blogobj!:Iblog
  constructor() { }

  ngOnInit(): void {
    console.log(this.blogobj);
    
  }

}
