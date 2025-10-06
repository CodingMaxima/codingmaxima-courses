import { Component, OnInit } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-armstrong-number',
  templateUrl: './armstrong-number.component.html',
  styleUrls: ['./armstrong-number.component.scss']
})
export class ArmstrongNumberComponent implements OnInit {

  elementId:string;
  animationResource : any[] = [];
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.Basic_Problems.Armstrong_Number.resources;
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
