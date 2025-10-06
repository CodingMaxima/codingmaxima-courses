import { Component } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-count-pairs',
  templateUrl: './count-pairs.component.html',
  styleUrls: ['./count-pairs.component.scss']
})
export class CountPairsComponent {

  elementId:string;
  animationResource : any[] = [];

  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.List_Tuple_Set_Dictionary.Count_Pair.resources;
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
