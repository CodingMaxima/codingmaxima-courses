import { Component, OnInit } from '@angular/core';
import { MediaDsAlgoMapData } from '../../meida-map-data';

@Component({
  selector: 'app-parenthesismacher',
  templateUrl: './parenthesismacher.component.html', 
  styleUrls: ['./parenthesismacher.component.scss'] 
})
export class ParenthesismacherComponent implements OnInit {
  elementId:string;
  elementId2:string;
  animationResource : any[] = [];
  constructor(mediaData: MediaDsAlgoMapData) 
  { 
    this.elementId = "one"; 
    this.elementId2="apprach1";
    this.animationResource = mediaData.DsAnimations.Stacks.Parenthesis_Checker.resources;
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
