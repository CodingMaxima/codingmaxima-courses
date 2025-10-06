import { Component, OnInit } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-py-pattern-twelve',
  templateUrl: './py-pattern-twelve.component.html',
  styleUrls: ['./py-pattern-twelve.component.scss']
})
export class PyPatternTwelveComponent implements OnInit {

  elementId:string;
  animationResource : any[] = [];
  
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.Patterns.Pattern12.resources;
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
