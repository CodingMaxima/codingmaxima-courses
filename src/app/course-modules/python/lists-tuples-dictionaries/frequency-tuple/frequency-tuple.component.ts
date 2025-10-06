import { Component } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-frequency-tuple',
  templateUrl: './frequency-tuple.component.html',
  styleUrls: ['./frequency-tuple.component.scss']
})
export class FrequencyTupleComponent {

  elementId:string;
  audioData:any;
  videoData:any;
  animationResource : any[] = [];
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.List_Tuple_Set_Dictionary.Number_Frequency.resources;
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
