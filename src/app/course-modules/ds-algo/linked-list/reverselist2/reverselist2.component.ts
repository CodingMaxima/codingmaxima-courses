import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-reverselist2',
  templateUrl: './reverselist2.component.html',
  styleUrls: ['./reverselist2.component.scss']
})
export class Reverselist2Component implements OnInit{
  elementId:string;
  constructor() { this.elementId = "one"; }
  tabChange(event:Event){
    this.elementId = (event.target as Element).id;
  }

  ngOnInit(): void {
  }

  setVideoSpeed(speed: number){
    var video = <HTMLMediaElement>document.getElementById('play');
    video.playbackRate = speed;
  }
}
 