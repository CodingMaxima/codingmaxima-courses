import { Component } from '@angular/core';
import { MediaPythonMapData } from '../../media-map-data';

@Component({
  selector: 'app-vowels-count',
  templateUrl: './vowels-count.component.html',
  styleUrls: ['./vowels-count.component.scss']
})
export class VowelsCountComponent {

  elementId:string;
  animationResource : any[] = [];
  
  constructor(mediamap:MediaPythonMapData) {
     this.elementId = "one"; 
     this.animationResource = mediamap.pythonAnimations.List_Tuple_Set_Dictionary.Vowel_Count.resources;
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
