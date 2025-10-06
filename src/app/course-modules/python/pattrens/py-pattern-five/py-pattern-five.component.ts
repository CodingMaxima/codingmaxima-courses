import { Component, OnInit } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-py-pattern-five',
  templateUrl: './py-pattern-five.component.html',
  styleUrls: ['./py-pattern-five.component.scss']
})
export class PyPatternFiveComponent implements OnInit {

  elementId:string;
  animationResource : any[] = [];

  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.Patterns.Pattern5.resources;
     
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
