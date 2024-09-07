import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-targetinbst',
  templateUrl: './targetinbst.component.html',
  styleUrls: ['./targetinbst.component.scss']
})
export class TargetinbstComponent implements OnInit{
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
