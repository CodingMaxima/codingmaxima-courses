import { Component, OnInit } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-py-pattern-nine',
  templateUrl: './py-pattern-nine.component.html',
  styleUrls: ['./py-pattern-nine.component.scss']
})
export class PyPatternNineComponent implements OnInit {

  elementId:string;
  animationResource : any[] = [];
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.Patterns.Pattern9.resources;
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
