import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-stackimplementation',
  templateUrl: './stackimplementation.component.html', 
  styleUrls: ['./stackimplementation.component.scss'] 
})
export class StackimplementationComponent implements OnInit {
  elementId:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.animationResource = mediaData.DsAnimations.Stacks.Implement_Stack_using_Array.resources;
  }
  tabChange(event:Event){
    this.elementId = (event.target as Element).id;
  }

  selectedLanguage: string = 'java'; // Default to Java
  
  selectLanguage(language: string) {
    this.selectedLanguage = language;
  }
  ngOnInit(): void {
  }

  setVideoSpeed(speed: number){
    var video = <HTMLMediaElement>document.getElementById('play');
    video.playbackRate = speed;
  }
}
