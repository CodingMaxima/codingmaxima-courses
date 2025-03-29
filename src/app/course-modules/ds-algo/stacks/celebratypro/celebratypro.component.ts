import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-celebratypro',
  templateUrl: './celebratypro.component.html', 
  styleUrls: ['./celebratypro.component.scss'] 
})
export class CelebratyproComponent implements OnInit {
  elementId:string;
  elementId2:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.elementId2="approach1";
    this.animationResource = mediaData.DsAnimations.Stacks.The_Celebrity_Problem.resources;
  }
  tabChange(event:Event){
    this.elementId2 = (event.target as Element).id;
  }

  mainTab(event:Event){
    this.elementId=(event.target as Element).id;
    this.elementId2="approach1";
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
