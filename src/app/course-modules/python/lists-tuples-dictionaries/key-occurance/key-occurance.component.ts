import { Component } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-key-occurance',
  templateUrl: './key-occurance.component.html',
  styleUrls: ['./key-occurance.component.scss']
})
export class KeyOccuranceComponent {

  elementId:string;
  animationResource : any[] = [];
  
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.List_Tuple_Set_Dictionary.Key_count.resources;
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
