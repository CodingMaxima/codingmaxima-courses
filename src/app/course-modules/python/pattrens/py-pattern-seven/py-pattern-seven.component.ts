import { Component, OnInit } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-py-pattern-seven',
  templateUrl: './py-pattern-seven.component.html',
  styleUrls: ['./py-pattern-seven.component.scss']
})
export class PyPatternSevenComponent implements OnInit {

  elementId:string;
  animationResource : any[] = [];

  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.Patterns.Pattern7.resources;
    }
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
