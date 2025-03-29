import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-iplmatch2',
  templateUrl: './iplmatch2.component.html', 
  styleUrls: ['./iplmatch2.component.scss'] 
})
export class Iplmatch2Component implements OnInit {
  elementId:string;
  elementId2:string;
  animationResource : any[] = [];

  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one";
    this.elementId2="approach1";
    this.animationResource = mediaData.DsAnimations.Queue.IPL_2021_Match_Day_2.resources;
  }

  
 mainTab(event:Event){
  this.elementId=(event.target as Element).id;
  this.elementId2="approach1";
}

tabChange(event:Event){
  this.elementId2 = (event.target as Element).id;
}

selectedApproach: string = 'approach1'; // Default to Approach 1
selectedLanguage: string = 'java'; // Default to Java

selectApproach(approach: string) {
  this.selectedApproach = approach;
  this.selectedLanguage = 'java'; // Reset to default language tab
}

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
